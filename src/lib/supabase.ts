import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Strips any trailing "/rest/v1/" path or trailing slashes so both project URLs
 * and PostgREST endpoint URLs resolve cleanly to the Supabase base origin.
 */
export function normalizeSupabaseUrl(raw: string | undefined): string {
  if (!raw) return '';
  const cleaned = raw
    .trim()
    .replace(/\/rest\/v1\/?$/i, '')
    .replace(/\/+$/, '');
  if (!cleaned) return '';
  try {
    const parsed = new URL(cleaned);
    if (
      parsed.protocol === 'https:' ||
      (parsed.protocol === 'http:' &&
        (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1'))
    ) {
      return parsed.origin;
    }
    return '';
  } catch {
    return '';
  }
}

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const rawSupabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabaseUrl = normalizeSupabaseUrl(rawSupabaseUrl);
const supabaseAnonKey = typeof rawSupabaseAnonKey === 'string' ? rawSupabaseAnonKey.trim() : '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

export interface SupabaseArticleRow {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  featured_image: string;
  published_at: string;
  excerpt: string;
  content: string;
  takeaway: string;
  coaching_invitation: string;
  related_slugs: string[] | null;
  status: 'published' | 'draft';
  is_featured: boolean;
  is_owner_draft_copy: boolean;
  author_uid?: string;
  created_at?: string;
  updated_at?: string;
}

export function supabaseRowToArticlePayload(row: SupabaseArticleRow): Record<string, unknown> {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle ?? '',
    slug: row.slug,
    category: row.category,
    featuredImage: row.featured_image ?? '',
    publishedAt: row.published_at,
    excerpt: row.excerpt,
    content: row.content,
    takeaway: row.takeaway ?? '',
    coachingInvitation: row.coaching_invitation ?? '',
    relatedSlugs: Array.isArray(row.related_slugs) ? row.related_slugs : [],
    status: row.status === 'draft' ? 'draft' : 'published',
    isFeatured: Boolean(row.is_featured),
    isOwnerDraftCopy: Boolean(row.is_owner_draft_copy),
  };
}
