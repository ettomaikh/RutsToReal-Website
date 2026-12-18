import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ARTICLE_CATEGORIES,
  DEFAULT_FEATURED_ARTICLES,
  type ArticleCategory,
  type ReflectionArticle,
} from '../data/defaultArticles';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';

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
  try {
    const q = query(
      collection(db, COLLECTION),
      where('status', '==', 'published'),
      limit(50)
    );
    const snap = await getDocs(q);
    const dbArticles = snap.docs.map((d) =>
      docToArticle(d.id, d.data() as Record<string, unknown>)
    );

    // Merge DB articles with default featured reflections so initial reflections are always present
    // unless overridden by a Firestore document with the same slug.
    const bySlug = new Map<string, ReflectionArticle>();
    for (const def of DEFAULT_FEATURED_ARTICLES) {
      bySlug.set(def.slug, def);
    }
    for (const item of dbArticles) {
      bySlug.set(item.slug, item);
    }

    return Array.from(bySlug.values()).sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
  } catch (error) {
    // Graceful fallback if Firestore rules/network fail on public view while still logging
    console.warn('Unable to load Firestore articles, falling back to local defaults:', error);
    return DEFAULT_FEATURED_ARTICLES;
  }
}

export async function fetchAllArticlesForAdmin(): Promise<ReflectionArticle[]> {
  try {
    const q = query(collection(db, COLLECTION), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => docToArticle(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION);
  }
}

export async function saveArticle(
  article: Omit<ReflectionArticle, 'id'> & { id?: string }
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Administrator authentication is required.');

  const cleanSlug = sanitizeSlug(article.slug || article.title);
  if (cleanSlug.length < 2) {
    throw new Error('Please provide a valid URL slug (at least 2 lowercase characters).');
  }

  const docId = article.id && /^[a-zA-Z0-9_-]+$/.test(article.id) ? article.id : cleanSlug;
  const ref = doc(db, COLLECTION, docId);

  const boundedPayload = {
    title: article.title.trim().slice(0, 180),
    subtitle: article.subtitle.trim().slice(0, 240),
    slug: cleanSlug,
    category: normalizeCategory(article.category),
    featuredImage: article.featuredImage.trim().slice(0, 500),
    publishedAt: /^\d{4}-\d{2}-\d{2}$/.test(article.publishedAt)
      ? article.publishedAt
      : new Date().toISOString().slice(0, 10),
    excerpt: article.excerpt.trim().slice(0, 800),
    content: article.content.trim().slice(0, 25000),
    takeaway: article.takeaway.trim().slice(0, 2000),
    coachingInvitation: article.coachingInvitation.trim().slice(0, 1000),
    relatedSlugs: article.relatedSlugs.slice(0, 5),
    status: article.status === 'draft' ? 'draft' : 'published',
    isFeatured: Boolean(article.isFeatured),
    isOwnerDraftCopy: Boolean(article.isOwnerDraftCopy),
  };

  try {
    if (article.id) {
      await updateDoc(ref, {
        ...boundedPayload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ...boundedPayload,
        authorUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      article.id ? OperationType.UPDATE : OperationType.CREATE,
      `${COLLECTION}/${docId}`
    );
  }
}

export async function deleteArticleById(articleId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, COLLECTION, articleId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${COLLECTION}/${articleId}`);
  }
}

export async function seedStarterArticlesToFirestore(): Promise<number> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Administrator authentication is required.');

  let count = 0;
  for (const article of DEFAULT_FEATURED_ARTICLES) {
    const ref = doc(db, COLLECTION, article.id);
    try {
      await setDoc(
        ref,
        {
          title: article.title.slice(0, 180),
          subtitle: article.subtitle.slice(0, 240),
          slug: article.slug.slice(0, 120),
          category: article.category,
          featuredImage: article.featuredImage.slice(0, 500),
          publishedAt: article.publishedAt,
          excerpt: article.excerpt.slice(0, 800),
          content: article.content.slice(0, 25000),
          takeaway: article.takeaway.slice(0, 2000),
          coachingInvitation: article.coachingInvitation.slice(0, 1000),
          relatedSlugs: article.relatedSlugs.slice(0, 5),
          status: article.status,
          isFeatured: article.isFeatured,
          isOwnerDraftCopy: article.isOwnerDraftCopy,
          authorUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: false }
      );
      count++;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `${COLLECTION}/${article.id}`);
    }
  }
  return count;
}
