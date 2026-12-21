import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import {
  ARTICLE_CATEGORIES,
  DEFAULT_FEATURED_ARTICLES,
  type ArticleCategory,
  type ReflectionArticle,
} from '../content/defaultArticles';
import { db } from '../lib/firebase';
import {
  isSupabaseConfigured,
  supabase,
  supabaseRowToArticlePayload,
  type SupabaseArticleRow,
} from '../lib/supabase';

const COLLECTION = 'articles';

function normalizeCategory(value: unknown): ArticleCategory {
  if (
    typeof value === 'string' &&
    (ARTICLE_CATEGORIES as readonly string[]).includes(value)
  ) {
    return value as ArticleCategory;
  }
  return 'Personal Growth & Mindset';
}

function docToArticle(id: string, data: Record<string, unknown>): ReflectionArticle {
  return {
    id,
    title: typeof data.title === 'string' ? data.title : 'Untitled Reflection',
    subtitle: typeof data.subtitle === 'string' ? data.subtitle : '',
    slug: typeof data.slug === 'string' ? data.slug : id,
    category: normalizeCategory(data.category),
    featuredImage: typeof data.featuredImage === 'string' ? data.featuredImage : '',
    publishedAt:
      typeof data.publishedAt === 'string'
        ? data.publishedAt
        : new Date().toISOString().slice(0, 10),
    excerpt: typeof data.excerpt === 'string' ? data.excerpt : '',
    content: typeof data.content === 'string' ? data.content : '',
    takeaway: typeof data.takeaway === 'string' ? data.takeaway : '',
    coachingInvitation:
      typeof data.coachingInvitation === 'string' ? data.coachingInvitation : '',
    relatedSlugs: Array.isArray(data.relatedSlugs)
      ? data.relatedSlugs.filter((s): s is string => typeof s === 'string').slice(0, 5)
      : [],
    status: data.status === 'draft' ? 'draft' : 'published',
    isFeatured: Boolean(data.isFeatured),
    isOwnerDraftCopy: Boolean(data.isOwnerDraftCopy),
  };
}

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

export async function fetchPublishedArticles(): Promise<ReflectionArticle[]> {
  const bySlug = new Map<string, ReflectionArticle>();
  const hiddenIds = new Set<string>();

  for (const def of DEFAULT_FEATURED_ARTICLES) {
    bySlug.set(def.slug, def);
  }

  try {
    const res = await fetch('/api/articles');
    if (res.ok) {
      const data = (await res.json()) as {
        articles?: Record<string, unknown>[];
        hiddenIds?: string[];
      };
      if (Array.isArray(data.hiddenIds)) {
        for (const id of data.hiddenIds) {
          if (typeof id === 'string') hiddenIds.add(id);
        }
      }
      if (Array.isArray(data.articles)) {
        for (const item of data.articles) {
          const parsed = docToArticle(
            typeof item.id === 'string' ? item.id : String(item.slug || ''),
            item
          );
          if (parsed.status === 'published') {
            bySlug.set(parsed.slug, parsed);
          }
        }
      }
    }
  } catch (error) {
    console.warn('Unable to load server articles, checking fallback defaults:', error);
  }

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select(
          'id, title, subtitle, slug, category, featured_image, published_at, excerpt, content, takeaway, coaching_invitation, related_slugs, status, is_featured, is_owner_draft_copy'
        )
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(50);
      if (!error && Array.isArray(data)) {
        for (const row of data as SupabaseArticleRow[]) {
          const parsed = docToArticle(row.id, supabaseRowToArticlePayload(row));
          if (
            parsed.status === 'published' &&
            !hiddenIds.has(parsed.id) &&
            !hiddenIds.has(parsed.slug)
          ) {
            bySlug.set(parsed.slug, parsed);
          }
        }
      }
    } catch {
      // Graceful fallback when Supabase isn't reachable or table grants are pending
    }
  }

  if (!isSupabaseConfigured) {
    try {
      const q = query(
        collection(db, COLLECTION),
        where('status', '==', 'published'),
        limit(50)
      );
      const snap = await getDocs(q);
      for (const d of snap.docs) {
        const item = docToArticle(d.id, d.data() as Record<string, unknown>);
        if (!bySlug.has(item.slug) && !hiddenIds.has(item.id) && !hiddenIds.has(item.slug)) {
          bySlug.set(item.slug, item);
        }
      }
    } catch {
      // Graceful fallback when Firestore isn't reachable
    }
  }

  return Array.from(bySlug.values())
    .filter((a) => !hiddenIds.has(a.id) && !hiddenIds.has(a.slug))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function fetchAllArticlesForAdmin(
  sessionToken: string
): Promise<ReflectionArticle[]> {
  const res = await fetch('/api/admin/articles', {
    headers: { Authorization: `Bearer ${sessionToken}` },
  });
  const data = (await res.json()) as {
    ok?: boolean;
    articles?: Record<string, unknown>[];
    error?: string;
  };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Unable to load articles.');
  }
  return (data.articles ?? [])
    .map((item) => docToArticle(typeof item.id === 'string' ? item.id : '', item))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function saveArticle(
  article: Omit<ReflectionArticle, 'id'> & { id?: string },
  sessionToken: string
): Promise<void> {
  const cleanSlug = sanitizeSlug(article.slug || article.title);
  if (cleanSlug.length < 2) {
    throw new Error('Please provide a valid URL slug (at least 2 lowercase characters).');
  }

  const res = await fetch('/api/admin/articles', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${sessionToken}`,
    },
    body: JSON.stringify({
      ...article,
      slug: cleanSlug,
      category: normalizeCategory(article.category),
    }),
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Unable to save article.');
  }
}

export async function deleteArticleById(
  articleId: string,
  sessionToken: string
): Promise<void> {
  const res = await fetch(`/api/admin/articles/${encodeURIComponent(articleId)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${sessionToken}` },
  });
  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Unable to delete article.');
  }
}

export async function seedStarterArticlesToStore(sessionToken: string): Promise<number> {
  const res = await fetch('/api/admin/articles/seed', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${sessionToken}`,
    },
    body: JSON.stringify({ articles: DEFAULT_FEATURED_ARTICLES }),
  });
  const data = (await res.json()) as { ok?: boolean; count?: number; error?: string };
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'Unable to import starter reflections.');
  }
  return typeof data.count === 'number' ? data.count : DEFAULT_FEATURED_ARTICLES.length;
}

