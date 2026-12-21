import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const DEFAULT_RECIPIENT = 'contact@rutstoreal.com';

function normalizeSupabaseUrl(raw: string | undefined): string {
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

const serverSupabaseUrl = normalizeSupabaseUrl(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
);
const serverSupabaseAnonKey = (
  process.env.SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  ''
).trim();
const serverSupabaseServiceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

const supabasePublic: SupabaseClient | null =
  serverSupabaseUrl && serverSupabaseAnonKey
    ? createClient(serverSupabaseUrl, serverSupabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

const supabaseAdmin: SupabaseClient | null =
  serverSupabaseUrl && serverSupabaseServiceKey
    ? createClient(serverSupabaseUrl, serverSupabaseServiceKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

const ARTICLE_SELECT_COLUMNS =
  'id, title, subtitle, slug, category, featured_image, published_at, excerpt, content, takeaway, coaching_invitation, related_slugs, status, is_featured, is_owner_draft_copy';

interface SupabaseArticleDbRow {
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
}

interface SupabaseInquiryDbRow {
  id: string;
  full_name: string;
  email: string;
  inquiry_type: string;
  message: string;
  privacy_accepted: boolean;
  status: 'new' | 'reviewed' | 'responded';
  created_at: string;
}

function mapRowToServerArticle(row: SupabaseArticleDbRow): ServerArticle {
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

function mapServerArticleToRow(article: ServerArticle) {
  return {
    id: article.id,
    title: article.title,
    subtitle: article.subtitle,
    slug: article.slug,
    category: article.category,
    featured_image: article.featuredImage,
    published_at: article.publishedAt,
    excerpt: article.excerpt,
    content: article.content,
    takeaway: article.takeaway,
    coaching_invitation: article.coachingInvitation,
    related_slugs: article.relatedSlugs,
    status: article.status,
    is_featured: article.isFeatured,
    is_owner_draft_copy: article.isOwnerDraftCopy,
    author_uid: 'admin',
  };
}

function formatInquiryDateLabel(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Recent';
  return parsed.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  inquiryType?: unknown;
  message?: unknown;
  privacyAccepted?: unknown;
  inquiryId?: unknown;
}

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const CONTACT_RATE_WINDOW_MS = 15 * 60 * 1000;
const CONTACT_RATE_MAX_REQUESTS = 10;
const contactRateLog = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const recent = (contactRateLog.get(clientKey) ?? []).filter(
    (timestamp) => now - timestamp < CONTACT_RATE_WINDOW_MS
  );
  if (recent.length >= CONTACT_RATE_MAX_REQUESTS) {
    contactRateLog.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  contactRateLog.set(clientKey, recent);
  if (contactRateLog.size > 500) {
    for (const [key, timestamps] of contactRateLog.entries()) {
      const valid = timestamps.filter((t) => now - t < CONTACT_RATE_WINDOW_MS);
      if (valid.length === 0) contactRateLog.delete(key);
      else contactRateLog.set(key, valid);
    }
  }
  return false;
}

const ADMIN_SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const ADMIN_AUTH_RATE_WINDOW_MS = 15 * 60 * 1000;
const ADMIN_AUTH_RATE_MAX_ATTEMPTS = 20;

interface StoredPasscodeHash {
  saltHex: string;
  hashHex: string;
}

let claimedAdminHash: StoredPasscodeHash | null = null;
const adminAuthRateLog = new Map<string, number[]>();

function isAdminAuthRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const recent = (adminAuthRateLog.get(clientKey) ?? []).filter(
    (timestamp) => now - timestamp < ADMIN_AUTH_RATE_WINDOW_MS
  );
  if (recent.length >= ADMIN_AUTH_RATE_MAX_ATTEMPTS) {
    adminAuthRateLog.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  adminAuthRateLog.set(clientKey, recent);
  return false;
}

const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32).toString('hex');

function stripSurroundingQuotes(raw: string): string {
  if (
    raw.length >= 2 &&
    ((raw.startsWith('"') && raw.endsWith('"')) ||
      (raw.startsWith("'") && raw.endsWith("'")))
  ) {
    return raw.slice(1, -1).trim();
  }
  return raw;
}

function getEnvAdminPasscode(): string {
  return stripSurroundingQuotes((process.env.ADMIN_PASSCODE || '').trim());
}

function getAdminSessionSecret(): string {
  const envSecret = stripSurroundingQuotes((process.env.ADMIN_SESSION_SECRET || '').trim());
  if (envSecret) {
    return envSecret;
  }
  const passcode = getEnvAdminPasscode();
  if (passcode) {
    return crypto.createHash('sha256').update(`rtr-session-key-${passcode}`).digest('hex');
  }
  return EPHEMERAL_SESSION_SECRET;
}

function hashPasscode(password: string, existingSaltHex?: string): StoredPasscodeHash {
  const saltHex = existingSaltHex || crypto.randomBytes(16).toString('hex');
  const hashHex = crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64).toString('hex');
  return { saltHex, hashHex };
}

function verifyPasscodeAgainstHash(candidate: string, expected: StoredPasscodeHash): boolean {
  const derived = crypto.scryptSync(candidate, Buffer.from(expected.saltHex, 'hex'), 64);
  const expectedBuf = Buffer.from(expected.hashHex, 'hex');
  if (derived.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(derived, expectedBuf);
}

function verifyPlaintextPasscode(candidate: string, expectedPlaintext: string): boolean {
  const ephemeralSalt = crypto.randomBytes(16).toString('hex');
  const expectedHash = hashPasscode(expectedPlaintext, ephemeralSalt);
  return verifyPasscodeAgainstHash(candidate, expectedHash);
}

function isAdminPasscodeConfigured(): boolean {
  return Boolean(getEnvAdminPasscode() || claimedAdminHash);
}

function verifyAdminPasscode(candidate: string): boolean {
  const envPass = getEnvAdminPasscode();
  if (envPass) {
    // When ADMIN_PASSCODE is configured via server environment variables, it is the sole source of truth.
    return verifyPlaintextPasscode(candidate, envPass);
  }
  if (claimedAdminHash) {
    return verifyPasscodeAgainstHash(candidate, claimedAdminHash);
  }
  return false;
}

function isHttpsRequest(req: Request): boolean {
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto = Array.isArray(protoHeader) ? protoHeader[0] : protoHeader;
  return Boolean(req.secure || proto?.split(',')[0]?.trim().toLowerCase() === 'https');
}

function buildAdminCookieHeader(req: Request, value: string, maxAgeSec: number): string {
  const sameSiteAndSecurity = isHttpsRequest(req)
    ? 'SameSite=None; Secure; Partitioned'
    : 'SameSite=Lax';
  return `rtr_admin_token=${value}; Path=/; HttpOnly; ${sameSiteAndSecurity}; Max-Age=${maxAgeSec}`;
}

function isSameOriginCookieRequest(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin) {
    return Boolean(req.headers['x-requested-with']);
  }
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const forwardedHostHeader = req.headers['x-forwarded-host'];
    const forwardedHost = Array.isArray(forwardedHostHeader)
      ? forwardedHostHeader[0]
      : forwardedHostHeader;
    const hostHeader = (forwardedHost || req.headers.host || '').split(',')[0]?.trim().toLowerCase();
    return Boolean(hostHeader && originHost === hostHeader);
  } catch {
    return false;
  }
}

function issueAdminToken(): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + ADMIN_SESSION_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({ role: 'admin', exp: expiresAt, jti: crypto.randomBytes(12).toString('hex') })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAdminSessionSecret())
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function extractAuthToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    const match = cookieHeader.match(/(?:^|;\s*)rtr_admin_token=([^;]+)/);
    if (match && match[1]) {
      return decodeURIComponent(match[1].trim());
    }
  }
  return null;
}

function verifyAdminToken(token: string | null | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getAdminSessionSecret())
    .update(payload)
    .digest('base64url');
  const providedBuf = Buffer.from(providedSig);
  const expectedBuf = Buffer.from(expectedSig);
  if (providedBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return false;

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (data.role !== 'admin' || typeof data.exp !== 'number' || data.exp <= Date.now()) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const CONTENT_STORE_PATH = path.resolve(DATA_DIR, 'content-store.json');

const ALLOWED_ARTICLE_CATEGORIES = new Set([
  'Personal Growth & Mindset',
  'Marriage & Relationships',
  'Parenting & Family Life',
  'Boundaries & Self-Worth',
  'Life Transitions & Cultural Experiences',
]);

export interface ServerArticle {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  featuredImage: string;
  publishedAt: string;
  excerpt: string;
  content: string;
  takeaway: string;
  coachingInvitation: string;
  relatedSlugs: string[];
  status: 'published' | 'draft';
  isFeatured: boolean;
  isOwnerDraftCopy: boolean;
}

export interface ServerInquiry {
  id: string;
  fullName: string;
  email: string;
  inquiryType: string;
  message: string;
  privacyAccepted: boolean;
  status: 'new' | 'reviewed' | 'responded';
  createdAt: string;
  createdAtLabel: string;
}

interface ContentStore {
  articles: ServerArticle[];
  deletedStarterIds: string[];
  inquiries: ServerInquiry[];
}

function createEmptyStore(): ContentStore {
  return { articles: [], deletedStarterIds: [], inquiries: [] };
}

function loadContentStore(): ContentStore {
  try {
    if (!fs.existsSync(CONTENT_STORE_PATH)) return createEmptyStore();
    const raw = fs.readFileSync(CONTENT_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ContentStore>;
    return {
      articles: Array.isArray(parsed.articles) ? parsed.articles : [],
      deletedStarterIds: Array.isArray(parsed.deletedStarterIds)
        ? parsed.deletedStarterIds.filter((x): x is string => typeof x === 'string')
        : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch (err) {
    return createEmptyStore();
  }
}

function saveContentStore(store: ContentStore): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = path.resolve(DATA_DIR, 'content-store.tmp.json');
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpPath, CONTENT_STORE_PATH);
  } catch (err) {
    // Read-only serverless environments like Vercel Lambda ignore local filesystem writes
  }
}

function sanitizeSlugServer(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

function sanitizeImageRef(input: unknown): string {
  if (typeof input !== 'string') return '';
  const trimmed = input.trim().slice(0, 500);
  if (!trimmed) return '';
  if (trimmed.startsWith('editorial:') && /^editorial:[a-z0-9-]+$/.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/src/assets/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.toString();
  } catch {
    return '';
  }
  return '';
}

function normalizeArticleInput(raw: Record<string, unknown>, forceId?: string): ServerArticle | null {
  const title = typeof raw.title === 'string' ? raw.title.trim().slice(0, 180) : '';
  if (title.length < 3) return null;
  const slug = sanitizeSlugServer(typeof raw.slug === 'string' && raw.slug.trim() ? raw.slug : title);
  if (slug.length < 2) return null;
  const rawId = forceId || (typeof raw.id === 'string' ? raw.id.trim() : '');
  const id = rawId && /^[a-zA-Z0-9_-]{1,128}$/.test(rawId) ? rawId : slug;
  const category =
    typeof raw.category === 'string' && ALLOWED_ARTICLE_CATEGORIES.has(raw.category)
      ? raw.category
      : 'Personal Growth & Mindset';
  const publishedAt =
    typeof raw.publishedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.publishedAt)
      ? raw.publishedAt
      : new Date().toISOString().slice(0, 10);
  const excerpt = typeof raw.excerpt === 'string' ? raw.excerpt.trim().slice(0, 800) : '';
  const content = typeof raw.content === 'string' ? raw.content.trim().slice(0, 25000) : '';
  if (excerpt.length < 10 || content.length < 20) return null;

  return {
    id,
    title,
    subtitle: typeof raw.subtitle === 'string' ? raw.subtitle.trim().slice(0, 240) : '',
    slug,
    category,
    featuredImage: sanitizeImageRef(raw.featuredImage),
    publishedAt,
    excerpt,
    content,
    takeaway: typeof raw.takeaway === 'string' ? raw.takeaway.trim().slice(0, 2000) : '',
    coachingInvitation:
      typeof raw.coachingInvitation === 'string' ? raw.coachingInvitation.trim().slice(0, 1000) : '',
    relatedSlugs: Array.isArray(raw.relatedSlugs)
      ? raw.relatedSlugs.filter((s): s is string => typeof s === 'string').slice(0, 5)
      : [],
    status: raw.status === 'draft' ? 'draft' : 'published',
    isFeatured: Boolean(raw.isFeatured),
    isOwnerDraftCopy: Boolean(raw.isOwnerDraftCopy),
  };
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  const usedBearer = Boolean(authHeader && authHeader.startsWith('Bearer '));
  const token = extractAuthToken(req);
  if (!verifyAdminToken(token)) {
    res.status(401).json({ ok: false, error: 'Administrator sign-in required.' });
    return;
  }
  const isMutation =
    req.method === 'POST' ||
    req.method === 'PUT' ||
    req.method === 'PATCH' ||
    req.method === 'DELETE';
  if (!usedBearer && isMutation && !isSameOriginCookieRequest(req)) {
    res.status(403).json({ ok: false, error: 'Cross-site request rejected.' });
    return;
  }
  next();
}

const contentStore = loadContentStore();

export function createApiRouter(): express.Router {
  const router = express.Router();

  router.get('/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  router.get('/articles', async (_req: Request, res: Response) => {
    const bySlug = new Map<string, ServerArticle>();
    const hiddenIds = new Set<string>(contentStore.deletedStarterIds);

    for (const a of contentStore.articles) {
      if (a.status === 'published') {
        bySlug.set(a.slug, a);
      } else {
        hiddenIds.add(a.id);
      }
    }

    const reader = supabaseAdmin || supabasePublic;
    if (reader) {
      try {
        const { data, error } = await reader
          .from('articles')
          .select(ARTICLE_SELECT_COLUMNS)
          .eq('status', 'published')
          .order('published_at', { ascending: false })
          .limit(100);
        if (!error && Array.isArray(data)) {
          for (const row of data as SupabaseArticleDbRow[]) {
            bySlug.set(row.slug, mapRowToServerArticle(row));
          }
        }
        if (supabaseAdmin) {
          const [deletedRes, draftRes] = await Promise.all([
            supabaseAdmin.from('deleted_starter_articles').select('id').limit(200),
            supabaseAdmin.from('articles').select('id, slug').eq('status', 'draft').limit(200),
          ]);
          if (!deletedRes.error && Array.isArray(deletedRes.data)) {
            for (const row of deletedRes.data as { id: string }[]) {
              hiddenIds.add(row.id);
            }
          }
          if (!draftRes.error && Array.isArray(draftRes.data)) {
            for (const row of draftRes.data as { id: string; slug: string }[]) {
              hiddenIds.add(row.id);
              hiddenIds.add(row.slug);
            }
          }
        }
      } catch (err) {
        console.warn('Supabase public articles read failed:', err instanceof Error ? err.message : err);
      }
    }

    const published = Array.from(bySlug.values())
      .filter((a) => !hiddenIds.has(a.id) && !hiddenIds.has(a.slug))
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

    res.json({
      ok: true,
      articles: published,
      hiddenIds: Array.from(hiddenIds),
    });
  });

  router.get('/admin/status', (req: Request, res: Response) => {
    const token = extractAuthToken(req);
    const isAuthenticated = verifyAdminToken(token);
    const envSet = Boolean(getEnvAdminPasscode());
    const configured = isAdminPasscodeConfigured();
    res.json({
      ok: true,
      configured,
      needsSetup: !configured,
      source: envSet ? 'env' : claimedAdminHash ? 'claimed' : 'none',
      authenticated: isAuthenticated,
      token: isAuthenticated ? token : undefined,
    });
  });

  router.post('/admin/setup', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isAdminAuthRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many attempts. Please try again later.' });
      return;
    }
    if (isAdminPasscodeConfigured()) {
      res.status(409).json({
        ok: false,
        error: 'Administrator password is already configured.',
      });
      return;
    }
    const body = (req.body ?? {}) as { password?: unknown; confirmPassword?: unknown };
    const password = typeof body.password === 'string' ? body.password.trim() : '';
    const confirmPassword =
      typeof body.confirmPassword === 'string' ? body.confirmPassword.trim() : '';

    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        ok: false,
        error: 'Please choose an admin password between 8 and 128 characters.',
      });
      return;
    }
    if (password !== confirmPassword) {
      res.status(400).json({
        ok: false,
        error: 'The confirmation password does not match.',
      });
      return;
    }

    claimedAdminHash = hashPasscode(password);
    const { token, expiresAt } = issueAdminToken();
    const cookieMaxAgeSec = Math.floor(ADMIN_SESSION_TTL_MS / 1000);
    res.setHeader('Set-Cookie', buildAdminCookieHeader(req, token, cookieMaxAgeSec));
    res.json({ ok: true, token, expiresAt });
  });

  router.post('/admin/login', (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isAdminAuthRateLimited(clientIp)) {
      res.status(429).json({ ok: false, error: 'Too many login attempts. Please try again later.' });
      return;
    }

    if (!isAdminPasscodeConfigured()) {
      res.status(409).json({
        ok: false,
        needsSetup: true,
        error:
          'Administrator password is not configured on the server yet. Please set ADMIN_PASSCODE in your environment variables.',
      });
      return;
    }

    const body = (req.body ?? {}) as { password?: unknown };
    const candidate = typeof body.password === 'string' ? body.password.trim() : '';
    if (candidate.length === 0 || candidate.length > 128) {
      res.status(400).json({ ok: false, error: 'Please enter the admin password.' });
      return;
    }

    const isMatch = verifyAdminPasscode(candidate);
    if (!isMatch) {
      res.status(401).json({ ok: false, error: 'Incorrect admin password.' });
      return;
    }

    const { token, expiresAt } = issueAdminToken();
    const cookieMaxAgeSec = Math.floor(ADMIN_SESSION_TTL_MS / 1000);
    res.setHeader('Set-Cookie', buildAdminCookieHeader(req, token, cookieMaxAgeSec));
    res.json({ ok: true, token, expiresAt });
  });

  router.post('/admin/logout', (req: Request, res: Response) => {
    res.setHeader('Set-Cookie', buildAdminCookieHeader(req, '', 0));
    res.json({ ok: true });
  });

  router.get('/admin/articles', requireAdminAuth, async (_req: Request, res: Response) => {
    if (supabaseAdmin) {
      try {
        const { data, error } = await supabaseAdmin
          .from('articles')
          .select(ARTICLE_SELECT_COLUMNS)
          .order('published_at', { ascending: false })
          .limit(200);
        if (!error && Array.isArray(data)) {
          res.json({
            ok: true,
            articles: (data as SupabaseArticleDbRow[]).map(mapRowToServerArticle),
          });
          return;
        }
      } catch (err) {
        console.warn('Supabase admin articles list failed:', err instanceof Error ? err.message : err);
      }
    }
    const sorted = [...contentStore.articles].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
    res.json({ ok: true, articles: sorted });
  });

  router.post('/admin/articles', requireAdminAuth, async (req: Request, res: Response) => {
    const raw = (req.body ?? {}) as Record<string, unknown>;
    const normalized = normalizeArticleInput(raw);
    if (!normalized) {
      res.status(400).json({
        ok: false,
        error: 'Please provide a valid title, slug, excerpt (10+ chars), and body content (20+ chars).',
      });
      return;
    }

    if (supabaseAdmin) {
      try {
        const { error } = await supabaseAdmin
          .from('articles')
          .upsert(mapServerArticleToRow(normalized), { onConflict: 'id' });
        if (error) {
          res.status(502).json({ ok: false, error: 'Unable to save article to database.' });
          return;
        }
        await supabaseAdmin
          .from('deleted_starter_articles')
          .delete()
          .in('id', [normalized.id, normalized.slug]);
      } catch (err) {
        console.error('Supabase admin article save failed:', err instanceof Error ? err.message : err);
        res.status(502).json({ ok: false, error: 'Unable to save article to database.' });
        return;
      }
    }

    const idx = contentStore.articles.findIndex(
      (a) => a.id === normalized.id || a.slug === normalized.slug
    );
    if (idx >= 0) {
      contentStore.articles[idx] = normalized;
    } else {
      contentStore.articles.push(normalized);
    }
    contentStore.deletedStarterIds = contentStore.deletedStarterIds.filter(
      (id) => id !== normalized.id && id !== normalized.slug
    );
    saveContentStore(contentStore);
    res.json({ ok: true, article: normalized });
  });

  router.post('/admin/articles/seed', requireAdminAuth, async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as { articles?: unknown };
    const list = Array.isArray(body.articles) ? body.articles.slice(0, 20) : [];
    const normalizedList: ServerArticle[] = [];
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const normalized = normalizeArticleInput(item as Record<string, unknown>);
      if (!normalized) continue;
      normalizedList.push(normalized);
    }

    if (supabaseAdmin && normalizedList.length > 0) {
      try {
        const { error } = await supabaseAdmin
          .from('articles')
          .upsert(normalizedList.map(mapServerArticleToRow), { onConflict: 'id' });
        if (error) {
          res.status(502).json({ ok: false, error: 'Unable to import starter reflections to database.' });
          return;
        }
        const idsToUnmark = normalizedList.flatMap((a) => [a.id, a.slug]);
        await supabaseAdmin.from('deleted_starter_articles').delete().in('id', idsToUnmark);
      } catch (err) {
        console.error('Supabase admin seed failed:', err instanceof Error ? err.message : err);
        res.status(502).json({ ok: false, error: 'Unable to import starter reflections to database.' });
        return;
      }
    }

    for (const normalized of normalizedList) {
      const idx = contentStore.articles.findIndex((a) => a.id === normalized.id);
      if (idx >= 0) {
        contentStore.articles[idx] = normalized;
      } else {
        contentStore.articles.push(normalized);
      }
      contentStore.deletedStarterIds = contentStore.deletedStarterIds.filter(
        (id) => id !== normalized.id && id !== normalized.slug
      );
    }
    saveContentStore(contentStore);
    res.json({ ok: true, count: normalizedList.length });
  });

  router.delete('/admin/articles/:id', requireAdminAuth, async (req: Request, res: Response) => {
    const articleId = req.params.id;
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(articleId)) {
      res.status(400).json({ ok: false, error: 'Invalid article identifier.' });
      return;
    }
    const existing = contentStore.articles.find((a) => a.id === articleId);
    if (supabaseAdmin) {
      try {
        const { data: rowData } = await supabaseAdmin
          .from('articles')
          .select('slug')
          .eq('id', articleId)
          .maybeSingle();
        await supabaseAdmin.from('articles').delete().eq('id', articleId);
        const idsToHide = [articleId];
        if (rowData && typeof rowData.slug === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(rowData.slug)) {
          idsToHide.push(rowData.slug);
        }
        await supabaseAdmin
          .from('deleted_starter_articles')
          .upsert(
            idsToHide.map((id) => ({ id })),
            { onConflict: 'id' }
          );
      } catch (err) {
        console.error('Supabase admin delete failed:', err instanceof Error ? err.message : err);
        res.status(502).json({ ok: false, error: 'Unable to delete article from database.' });
        return;
      }
    }

    contentStore.articles = contentStore.articles.filter((a) => a.id !== articleId);
    if (!contentStore.deletedStarterIds.includes(articleId)) {
      contentStore.deletedStarterIds.push(articleId);
    }
    if (existing && !contentStore.deletedStarterIds.includes(existing.slug)) {
      contentStore.deletedStarterIds.push(existing.slug);
    }
    saveContentStore(contentStore);
    res.json({ ok: true });
  });

  router.get('/admin/inquiries', requireAdminAuth, async (_req: Request, res: Response) => {
    if (supabaseAdmin) {
      try {
        const { data, error } = await supabaseAdmin
          .from('inquiries')
          .select('id, full_name, email, inquiry_type, message, privacy_accepted, status, created_at')
          .order('created_at', { ascending: false })
          .limit(200);
        if (!error && Array.isArray(data)) {
          const mapped: ServerInquiry[] = (data as SupabaseInquiryDbRow[]).map((row) => ({
            id: row.id,
            fullName: row.full_name,
            email: row.email,
            inquiryType: row.inquiry_type,
            message: row.message,
            privacyAccepted: Boolean(row.privacy_accepted),
            status:
              row.status === 'reviewed' || row.status === 'responded' ? row.status : 'new',
            createdAt: row.created_at,
            createdAtLabel: formatInquiryDateLabel(row.created_at),
          }));
          res.json({ ok: true, inquiries: mapped });
          return;
        }
      } catch (err) {
        console.warn('Supabase admin inquiries list failed:', err instanceof Error ? err.message : err);
      }
    }
    const sorted = [...contentStore.inquiries].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
    res.json({ ok: true, inquiries: sorted });
  });

  router.patch('/admin/inquiries/:id', requireAdminAuth, async (req: Request, res: Response) => {
    const inquiryId = req.params.id;
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(inquiryId)) {
      res.status(400).json({ ok: false, error: 'Invalid inquiry identifier.' });
      return;
    }
    const body = (req.body ?? {}) as { status?: unknown };
    if (body.status !== 'new' && body.status !== 'reviewed' && body.status !== 'responded') {
      res.status(400).json({ ok: false, error: 'Invalid inquiry status.' });
      return;
    }

    if (supabaseAdmin) {
      try {
        const { data, error } = await supabaseAdmin
          .from('inquiries')
          .update({ status: body.status })
          .eq('id', inquiryId)
          .select('id, full_name, email, inquiry_type, message, privacy_accepted, status, created_at')
          .maybeSingle();
        if (!error && data) {
          const row = data as SupabaseInquiryDbRow;
          res.json({
            ok: true,
            inquiry: {
              id: row.id,
              fullName: row.full_name,
              email: row.email,
              inquiryType: row.inquiry_type,
              message: row.message,
              privacyAccepted: Boolean(row.privacy_accepted),
              status: row.status,
              createdAt: row.created_at,
              createdAtLabel: formatInquiryDateLabel(row.created_at),
            },
          });
          return;
        }
      } catch (err) {
        console.warn('Supabase admin inquiry update failed:', err instanceof Error ? err.message : err);
      }
    }

    const target = contentStore.inquiries.find((i) => i.id === inquiryId);
    if (!target) {
      res.status(404).json({ ok: false, error: 'Inquiry not found.' });
      return;
    }
    target.status = body.status;
    saveContentStore(contentStore);
    res.json({ ok: true, inquiry: target });
  });

  router.post('/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        emailDelivered: false,
        recipient: DEFAULT_RECIPIENT,
        error: 'Too many enquiries submitted recently. Please try again in a few minutes.',
      });
      return;
    }

    const body = (req.body ?? {}) as ContactPayload;

    const rawName = typeof body.fullName === 'string' ? stripHeaderNewlines(body.fullName) : '';
    const rawEmail = typeof body.email === 'string' ? stripHeaderNewlines(body.email) : '';
    const rawInquiryType =
      typeof body.inquiryType === 'string' ? stripHeaderNewlines(body.inquiryType) : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
    const rawInquiryId =
      typeof body.inquiryId === 'string' ? stripHeaderNewlines(body.inquiryId).slice(0, 80) : '';
    const privacyAccepted = body.privacyAccepted === true;

    if (rawName.length < 2 || rawName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please provide a valid full name (2-120 characters).' });
      return;
    }
    if (!isValidEmail(rawEmail)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (rawInquiryType.length < 2 || rawInquiryType.length > 120) {
      res.status(400).json({ ok: false, error: 'Please select a valid inquiry type.' });
      return;
    }
    if (rawMessage.length < 10 || rawMessage.length > 3000) {
      res.status(400).json({ ok: false, error: 'Please enter a message between 10 and 3000 characters.' });
      return;
    }
    if (!privacyAccepted) {
      res.status(400).json({ ok: false, error: 'Privacy Policy acknowledgement is required.' });
      return;
    }

    const inquiryRecordId =
      rawInquiryId && /^[a-zA-Z0-9_-]{1,80}$/.test(rawInquiryId)
        ? rawInquiryId
        : `inq_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const nowDate = new Date();
    if (supabaseAdmin) {
      try {
        await supabaseAdmin.from('inquiries').upsert(
          {
            id: inquiryRecordId,
            full_name: rawName,
            email: rawEmail,
            inquiry_type: rawInquiryType,
            message: rawMessage,
            privacy_accepted: true,
            status: 'new',
          },
          { onConflict: 'id', ignoreDuplicates: true }
        );
      } catch (sbErr) {
        console.warn('Supabase server inquiry save skipped:', sbErr instanceof Error ? sbErr.message : sbErr);
      }
    } else if (supabasePublic) {
      try {
        const { error } = await supabasePublic.from('inquiries').insert({
          id: inquiryRecordId,
          full_name: rawName,
          email: rawEmail,
          inquiry_type: rawInquiryType,
          message: rawMessage,
          privacy_accepted: true,
          status: 'new',
        });
        if (error && error.code !== '23505') {
          console.warn('Supabase anon inquiry insert skipped:', error.code);
        }
      } catch (sbErr) {
        console.warn('Supabase server inquiry save skipped:', sbErr instanceof Error ? sbErr.message : sbErr);
      }
    }

    if (!contentStore.inquiries.some((item) => item.id === inquiryRecordId)) {
      contentStore.inquiries.unshift({
        id: inquiryRecordId,
        fullName: rawName,
        email: rawEmail,
        inquiryType: rawInquiryType,
        message: rawMessage,
        privacyAccepted: true,
        status: 'new',
        createdAt: nowDate.toISOString(),
        createdAtLabel: nowDate.toLocaleDateString('en-CA', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
      });
      contentStore.inquiries = contentStore.inquiries.slice(0, 200);
      try {
        saveContentStore(contentStore);
      } catch (storeErr) {
        console.error('Failed to persist inquiry to content store:', storeErr instanceof Error ? storeErr.message : storeErr);
      }
    }

    const configuredRecipient = stripHeaderNewlines(process.env.CONTACT_RECIPIENT_EMAIL || '');
    const recipient = isValidEmail(configuredRecipient) ? configuredRecipient : DEFAULT_RECIPIENT;
    const subject = stripHeaderNewlines(
      `Ruts to Real Website Enquiry: ${rawInquiryType} — ${rawName}`
    );
    const textBody = [
      'New Contact Form Enquiry — Ruts to Real',
      '----------------------------------------',
      `Full Name: ${rawName}`,
      `Email: ${rawEmail}`,
      `Inquiry Type: ${rawInquiryType}`,
      ...(rawInquiryId ? [`Reference ID: ${rawInquiryId}`] : []),
      '',
      'Message:',
      rawMessage,
      '',
      'Privacy Policy acknowledged: Yes',
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Georgia, serif; color: #261C33; max-width: 640px; padding: 24px; border: 1px solid #49365F25; background: #F5F1E9;">
        <h2 style="margin: 0 0 16px; color: #49365F;">New Contact Form Enquiry</h2>
        <p style="margin: 4px 0;"><strong>Full Name:</strong> ${escapeHtml(rawName)}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(rawEmail)}</p>
        <p style="margin: 4px 0;"><strong>Type of Inquiry:</strong> ${escapeHtml(rawInquiryType)}</p>
        ${rawInquiryId ? `<p style="margin: 4px 0;"><strong>Reference ID:</strong> ${escapeHtml(rawInquiryId)}</p>` : ''}
        <hr style="border: none; border-top: 1px solid #49365F25; margin: 16px 0;" />
        <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
        <p style="white-space: pre-wrap; line-height: 1.6; margin: 0;">${escapeHtml(rawMessage)}</p>
      </div>
    `;

    // Option A: Resend HTTPS API (recommended when RESEND_API_KEY is configured)
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      try {
        const fromAddress = stripHeaderNewlines(
          process.env.RESEND_FROM?.trim() || 'Ruts to Real Website <onboarding@resend.dev>'
        );
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          signal: AbortSignal.timeout(10000),
          body: JSON.stringify({
            from: fromAddress,
            to: [recipient],
            reply_to: rawEmail,
            subject,
            text: textBody,
            html: htmlBody,
          }),
        });

        if (!response.ok) {
          console.error(`Resend API error: HTTP ${response.status}`);
          res.status(502).json({
            ok: false,
            emailDelivered: false,
            recipient,
            error: 'Email delivery failed via mail provider.',
          });
          return;
        }

        res.json({ ok: true, emailDelivered: true, recipient, provider: 'resend' });
        return;
      } catch (err) {
        console.error('Resend API request threw an error:', err instanceof Error ? err.message : err);
        res.status(502).json({
          ok: false,
          emailDelivered: false,
          recipient,
          error: 'Email delivery service is currently unreachable.',
        });
        return;
      }
    }

    // Option B: Nodemailer SMTP (when SMTP_HOST, SMTP_USER, SMTP_PASS are configured)
    const smtpHost = stripHeaderNewlines(process.env.SMTP_HOST?.trim() || '');
    const smtpUser = stripHeaderNewlines(process.env.SMTP_USER?.trim() || '');
    const smtpPass = process.env.SMTP_PASS?.trim();
    if (smtpHost && smtpUser && smtpPass) {
      try {
        const parsedPort = Number(process.env.SMTP_PORT || 587);
        const smtpPort = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535 ? parsedPort : 587;
        const secure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure,
          connectionTimeout: 10000,
          greetingTimeout: 10000,
          socketTimeout: 15000,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const fromAddress = stripHeaderNewlines(
          process.env.SMTP_FROM?.trim() || `"Ruts to Real Website" <${smtpUser}>`
        );
        await transporter.sendMail({
          from: fromAddress,
          to: recipient,
          replyTo: rawEmail,
          subject,
          text: textBody,
          html: htmlBody,
        });

        res.json({ ok: true, emailDelivered: true, recipient, provider: 'smtp' });
        return;
      } catch (err) {
        console.error('SMTP email dispatch failed:', err instanceof Error ? err.message : err);
        res.status(502).json({
          ok: false,
          emailDelivered: false,
          recipient,
          error: 'Email delivery failed via SMTP transport.',
        });
        return;
      }
    }

    // Option C: No mail credentials configured yet in environment
    res.json({
      ok: true,
      emailDelivered: false,
      recipient,
      reason: 'MAILER_NOT_CONFIGURED',
    });
  });

  return router;
}

export function createApiApp(): express.Express {
  const app = express();
  app.set('trust proxy', 1);
  // Vercel Node serverless functions may pre-parse JSON bodies before invoking the handler.
  app.use((req: Request, _res: Response, next: NextFunction) => {
    const desc = Object.getOwnPropertyDescriptor(req, 'body');
    if (desc && 'value' in desc && desc.value && typeof desc.value === 'object') {
      (req as Request & { _body?: boolean })._body = true;
    }
    next();
  });
  app.use(express.json({ limit: '64kb' }));

  const apiRouter = createApiRouter();
  // Mount on both /api and / so it works regardless of whether the hosting platform strips /api
  app.use('/api', apiRouter);
  app.use('/', apiRouter);

  return app;
}

export const apiApp: express.Express = createApiApp();

export function handleApiRequest(
  req: Request | import('node:http').IncomingMessage,
  res: Response | import('node:http').ServerResponse,
  fallbackPath: string,
  options?: { forceFallbackPath?: boolean }
): void {
  const rawUrl = req.url || '';
  const qIndex = rawUrl.indexOf('?');
  const pathname = qIndex >= 0 ? rawUrl.slice(0, qIndex) : rawUrl;
  const search = qIndex >= 0 ? rawUrl.slice(qIndex) : '';

  if (options?.forceFallbackPath) {
    if (!pathname.startsWith('/api/')) {
      req.url = fallbackPath + search;
    }
  } else if (!pathname || pathname === '/') {
    req.url = fallbackPath + search;
  } else if (!pathname.startsWith('/api')) {
    const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
    req.url = `/api${normalized}${search}`;
  }

  apiApp(req as Request, res as Response);
}

export default apiApp;
