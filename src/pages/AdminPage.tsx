import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Edit3,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  LogOut,
  Plus,
  Star,
  Trash2,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import {
  ARTICLE_CATEGORIES,
  type ArticleCategory,
  type ReflectionArticle,
} from '../content/defaultArticles';
import { SITE_CONFIG } from '../content/siteConfig';
import {
  deleteArticleById,
  fetchAllArticlesForAdmin,
  sanitizeSlug,
  saveArticle,
  seedStarterArticlesToStore,
} from '../services/articlesService';
import {
  fetchInquiriesForAdmin,
  updateInquiryStatus,
  type StoredInquiry,
} from '../services/inquiriesService';

const EMPTY_ARTICLE: Omit<ReflectionArticle, 'id'> & { id?: string } = {
  title: '',
  subtitle: '',
  slug: '',
  category: 'Personal Growth & Mindset',
  featuredImage: SITE_CONFIG.media.articleRedFlags,
  publishedAt: new Date().toISOString().slice(0, 10),
  excerpt: '',
  content: '',
  takeaway: '',
  coachingInvitation: '',
  relatedSlugs: [],
  status: 'published',
  isFeatured: false,
  isOwnerDraftCopy: false,
};

export function AdminPage() {
  const [activeTab, setActiveTab] = useState<'articles' | 'inquiries'>('articles');

  const [articles, setArticles] = useState<ReflectionArticle[]>([]);
  const [inquiries, setInquiries] = useState<StoredInquiry[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [adminStatusReady, setAdminStatusReady] = useState(false);
  const [passcodeConfigured, setPasscodeConfigured] = useState(true);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [editing, setEditing] = useState<(Omit<ReflectionArticle, 'id'> & { id?: string }) | null>(
    null
  );
  const [saving, setSaving] = useState(false);


  useEffect(() => {
    let active = true;
    fetch('/api/admin/status')
      .then((res) => {
        if (!res.ok) throw new Error('status error');
        return res.json();
      })
      .then((data: { configured?: boolean; authenticated?: boolean; token?: string }) => {
        if (!active) return;
        setPasscodeConfigured(Boolean(data.configured));
        if (data.authenticated && data.token) {
          setSessionToken(data.token);
        }
      })
      .catch(() => {
        if (!active) return;
        setPasscodeConfigured(true);
      })
      .finally(() => {
        if (active) setAdminStatusReady(true);
      });
    return () => {
      active = false;
    };
  }, []);


  const handleAdminSetup = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: passwordInput.trim(),
          confirmPassword: confirmPasswordInput.trim(),
        }),
      });
      let data: { ok?: boolean; token?: string; error?: string } | null = null;
      try {
        const parsed = (await res.json()) as { ok?: boolean; token?: string; error?: string };
        data = parsed;
      } catch {
        // Non-JSON response
      }
      if (!res.ok || !data?.ok || !data?.token) {
        if (res.status === 404) {
          setAuthError('Authentication route not found (HTTP 404). Please verify the serverless API functions are deployed.');
        } else {
          setAuthError(data?.error || 'Unable to set admin password.');
        }
        if (res.status === 409) setPasscodeConfigured(true);
        return;
      }
      setPasscodeConfigured(true);
      setSessionToken(data.token);
      setPasswordInput('');
      setConfirmPasswordInput('');
    } catch {
      setAuthError('Unable to reach the authentication server. Please check your internet connection and try again.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleAdminLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const cleanPassword = passwordInput.trim();
    if (!cleanPassword) {
      setAuthError('Please enter the admin password.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: cleanPassword }),
      });
      let data: {
        ok?: boolean;
        token?: string;
        needsSetup?: boolean;
        error?: string;
      } | null = null;
      try {
        const parsed = (await res.json()) as {
          ok?: boolean;
          token?: string;
          needsSetup?: boolean;
          error?: string;
        };
        data = parsed;
      } catch {
        // Non-JSON response
      }
      if (!res.ok || !data?.ok || !data?.token) {
        if (data?.needsSetup) {
          setPasscodeConfigured(false);
        }
        if (res.status === 404) {
          setAuthError('Authentication route not found (HTTP 404). Please verify the serverless API functions are deployed on Vercel.');
        } else if (res.status >= 500) {
          setAuthError(`Authentication server error (HTTP ${res.status}). Please try again shortly.`);
        } else if (res.status === 401) {
          setAuthError(data?.error || 'Incorrect admin password.');
        } else {
          setAuthError(data?.error || `Unable to sign in (HTTP ${res.status}).`);
        }
        return;
      }
      setSessionToken(data.token);
      setPasswordInput('');
    } catch {
      setAuthError('Unable to reach the authentication server. Please check your internet connection and try again.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleFullSignOut = async () => {
    const currentToken = sessionToken;
    setSessionToken(null);
    setPasswordInput('');
    setConfirmPasswordInput('');
    setAuthError(null);
    setArticles([]);
    setInquiries([]);
    setEditing(null);
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: currentToken ? { Authorization: `Bearer ${currentToken}` } : {},
      });
    } catch {
      // Ignore network errors during logout cleanup
    }
  };

  const loadAdminData = async () => {
    if (!sessionToken) return;
    setLoadingData(true);
    setErrorMsg(null);
    try {
      const [arts, inqs] = await Promise.all([
        fetchAllArticlesForAdmin(sessionToken),
        fetchInquiriesForAdmin(sessionToken),
      ]);
      setArticles(arts);
      setInquiries(inqs);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to load admin records.'
      );
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (sessionToken) {
      loadAdminData();
    }
  }, [sessionToken]);

  const handleSaveArticle = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing || !sessionToken) return;
    setSaving(true);
    setErrorMsg(null);
    setNotice(null);
    try {
      await saveArticle(editing, sessionToken);
      setNotice('Article saved successfully.');
      setEditing(null);
      await loadAdminData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save article.');
    } finally {
      setSaving(false);
    }
  };

  const handleSeedStarters = async () => {
    if (!sessionToken) return;
    setErrorMsg(null);
    setNotice(null);
    try {
      const count = await seedStarterArticlesToStore(sessionToken);
      setNotice(`Imported ${count} starter reflections for editing.`);
      await loadAdminData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to import starters.');
    }
  };

  const handleDelete = async (articleId: string) => {
    if (!sessionToken) return;
    setErrorMsg(null);
    setNotice(null);
    try {
      await deleteArticleById(articleId, sessionToken);
      setNotice('Article deleted.');
      await loadAdminData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to delete article.');
    }
  };

  const handleStatusChange = async (
    inquiryId: string,
    status: 'new' | 'reviewed' | 'responded'
  ) => {
    if (!sessionToken) return;
    setErrorMsg(null);
    try {
      await updateInquiryStatus(inquiryId, status, sessionToken);
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === inquiryId ? { ...inq, status } : inq))
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update inquiry.');
    }
  };

  if (!adminStatusReady) {
    return (
      <div className="min-h-[60vh] bg-[#F5F1E9] flex items-center justify-center">
        <p className="text-sm text-[#554864]">Checking session...</p>
      </div>
    );
  }

  if (!sessionToken) {
    return (
      <div className="min-h-[70vh] bg-[#F5F1E9] flex items-center justify-center px-6 py-20">
        <SeoHead
          title="Admin | Ruts to Real"
          description="Protected administrator portal for managing Resources articles and reviewing inquiries."
          path="/admin"
        />
        <div className="max-w-md w-full bg-white border border-[#49365F]/15 p-8 sm:p-10 space-y-6">
          <div className="text-center space-y-2">
            <KeyRound className="w-8 h-8 text-[#49365F] mx-auto" aria-hidden="true" />
            <h1 className="font-serif text-3xl font-medium text-[#49365F]">
              {passcodeConfigured ? 'Admin' : 'Set Up Admin Password'}
            </h1>
            <p className="text-sm text-[#3D3248] leading-relaxed">
              {passcodeConfigured
                ? 'Enter the administrator password to access Ruts to Real content and inquiry management.'
                : 'No administrator password has been configured yet. Create your password below (or set ADMIN_PASSCODE in Secrets).'}
            </p>
          </div>

          {authError && (
            <div role="alert" className="bg-red-50 border border-red-200 p-3 text-xs text-red-900">
              {authError}
            </div>
          )}

          <form
            onSubmit={passcodeConfigured ? handleAdminLogin : handleAdminSetup}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#49365F] mb-2"
              >
                {passcodeConfigured ? 'Password' : 'New Admin Password'}
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={passcodeConfigured ? 'current-password' : 'new-password'}
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 pr-11 bg-[#F5F1E9] border border-[#49365F]/20 text-sm text-[#261C33] focus:border-[#49365F] focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#554864] hover:text-[#49365F]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {!passcodeConfigured && (
              <div>
                <label
                  htmlFor="admin-confirm-password"
                  className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#49365F] mb-2"
                >
                  Confirm Password
                </label>
                <input
                  id="admin-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  placeholder="Confirm admin password"
                  className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#49365F]/20 text-sm text-[#261C33] focus:border-[#49365F] focus:bg-white transition-colors"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full py-3.5 px-6 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] disabled:opacity-60 transition-colors"
            >
              {authSubmitting
                ? 'VERIFYING...'
                : passcodeConfigured
                  ? 'Sign In'
                  : 'Save Password & Enter Admin'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F1E9] min-h-[80vh] py-14">
      <SeoHead
        title="Admin | Ruts to Real"
        description="Manage Resources blog articles and review contact inquiries."
        path="/admin"
      />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-8">
        <div className="bg-white border border-[#49365F]/12 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718477]">
              Authenticated Administrator
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
              Ruts to Real Content & Inquiry Manager
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/resources"
              className="px-4 py-2.5 border border-[#49365F]/25 text-xs font-semibold uppercase tracking-[0.12em] text-[#49365F] hover:bg-[#EDE6F0]"
            >
              View Live Blog
            </Link>
            <button
              type="button"
              onClick={handleFullSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.12em]"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('articles')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] ${
              activeTab === 'articles'
                ? 'bg-[#49365F] text-[#F5F1E9]'
                : 'bg-white text-[#49365F] border border-[#49365F]/15'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reflections ({articles.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] ${
              activeTab === 'inquiries'
                ? 'bg-[#49365F] text-[#F5F1E9]'
                : 'bg-white text-[#49365F] border border-[#49365F]/15'
            }`}
          >
            <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Contact Inquiries ({inquiries.length})</span>
          </button>
        </div>

        {notice && (
          <div className="bg-[#EDE6F0] border border-[#49365F]/20 px-5 py-3 text-sm text-[#49365F]">
            {notice}
          </div>
        )}
        {errorMsg && (
          <div className="bg-red-50 border border-red-200 px-5 py-3 text-sm text-red-900">
            {errorMsg}
          </div>
        )}

        {activeTab === 'articles' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setEditing({ ...EMPTY_ARTICLE })}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B]"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>New Reflection</span>
              </button>

              {articles.length === 0 && (
                <button
                  type="button"
                  onClick={handleSeedStarters}
                  className="px-5 py-3 border border-[#49365F]/30 bg-white text-[#49365F] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#EDE6F0]"
                >
                  Import 3 Starter Reflections to Database
                </button>
              )}
            </div>

            {editing && (
              <form
                onSubmit={handleSaveArticle}
                className="bg-white border border-[#49365F]/15 p-8 space-y-5"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#49365F]/10">
                  <h2 className="font-serif text-2xl font-medium text-[#49365F]">
                    {editing.id ? 'Edit Reflection' : 'Publish New Reflection'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="text-xs font-semibold text-[#554864] hover:text-[#49365F]"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={editing.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setEditing((prev) =>
                          prev
                            ? {
                                ...prev,
                                title,
                                slug: prev.id ? prev.slug : sanitizeSlug(title),
                              }
                            : prev
                        );
                      }}
                      className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                      URL Slug *
                    </label>
                    <input
                      type="text"
                      required
                      value={editing.slug}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, slug: sanitizeSlug(e.target.value) } : prev
                        )
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={editing.subtitle}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, subtitle: e.target.value } : prev
                        )
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                      Category *
                    </label>
                    <select
                      value={editing.category}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev
                            ? { ...prev, category: e.target.value as ArticleCategory }
                            : prev
                        )
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    >
                      {ARTICLE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                      Featured Image Path or URL
                    </label>
                    <input
                      type="text"
                      value={editing.featuredImage}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, featuredImage: e.target.value } : prev
                        )
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                      Publication Date (YYYY-MM-DD)
                    </label>
                    <input
                      type="date"
                      value={editing.publishedAt}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, publishedAt: e.target.value } : prev
                        )
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                    Short Excerpt *
                  </label>
                  <textarea
                    rows={3}
                    required
                    minLength={10}
                    value={editing.excerpt}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev ? { ...prev, excerpt: e.target.value } : prev
                      )
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                    Main Article Content (separate paragraphs with a blank line) *
                  </label>
                  <textarea
                    rows={8}
                    required
                    minLength={20}
                    value={editing.content}
                    onChange={(e) =>
                      setEditing((prev) =>
                        prev ? { ...prev, content: e.target.value } : prev
                      )
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                      Practical Reflection / Takeaway
                    </label>
                    <textarea
                      rows={3}
                      value={editing.takeaway}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, takeaway: e.target.value } : prev
                        )
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#49365F] mb-1.5">
                      Optional Coaching Invitation
                    </label>
                    <textarea
                      rows={3}
                      value={editing.coachingInvitation}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, coachingInvitation: e.target.value } : prev
                        )
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 text-sm text-[#261C33]">
                    <span>Status:</span>
                    <select
                      value={editing.status}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev
                            ? {
                                ...prev,
                                status:
                                  e.target.value === 'draft' ? 'draft' : 'published',
                              }
                            : prev
                        )
                      }
                      className="px-3 py-1.5 bg-[#F5F1E9] border border-[#49365F]/20 text-sm"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </label>

                  <label className="flex items-center gap-2 text-sm text-[#261C33] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editing.isFeatured}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev ? { ...prev, isFeatured: e.target.checked } : prev
                        )
                      }
                      className="h-4 w-4 accent-[#49365F]"
                    />
                    <span>Show in Featured Reflections (up to 3)</span>
                  </label>

                  <label className="flex items-center gap-2 text-sm text-[#261C33] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editing.isOwnerDraftCopy}
                      onChange={(e) =>
                        setEditing((prev) =>
                          prev
                            ? { ...prev, isOwnerDraftCopy: e.target.checked }
                            : prev
                        )
                      }
                      className="h-4 w-4 accent-[#49365F]"
                    />
                    <span>Mark as draft copy needing review</span>
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-7 py-3 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] disabled:opacity-60"
                  >
                    {saving ? 'Saving...' : 'Save Article'}
                  </button>
                </div>
              </form>
            )}

            {/* Articles Table */}
            <div className="bg-white border border-[#49365F]/12 divide-y divide-[#49365F]/10">
              {loadingData ? (
                <p className="p-6 text-sm text-[#554864]">Loading articles...</p>
              ) : articles.length === 0 ? (
                <p className="p-6 text-sm text-[#554864]">
                  No articles saved in Firestore yet. Click “New Reflection” or “Import 3 Starter Reflections to Database” above.
                </p>
              ) : (
                articles.map((art) => (
                  <div
                    key={art.id}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#554864]">
                        <span className="font-semibold text-[#49365F] uppercase">
                          {art.status}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{art.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{art.publishedAt}</span>
                        {art.isFeatured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[#718477] font-semibold">
                              <Star className="w-3 h-3" aria-hidden="true" />
                              Featured
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-serif text-xl font-medium text-[#49365F]">
                        {art.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditing(art)}
                        className="px-3.5 py-2 border border-[#49365F]/20 text-xs font-semibold text-[#49365F] hover:bg-[#EDE6F0]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(art.id)}
                        aria-label={`Delete ${art.title}`}
                        className="p-2 border border-red-200 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && (
          <div className="bg-white border border-[#49365F]/12 divide-y divide-[#49365F]/10">
            {loadingData ? (
              <p className="p-6 text-sm text-[#554864]">Loading inquiries...</p>
            ) : inquiries.length === 0 ? (
              <p className="p-6 text-sm text-[#554864]">
                No contact form submissions have been received yet.
              </p>
            ) : (
              inquiries.map((inq) => (
                <div key={inq.id} className="p-6 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#49365F]">
                        {inq.fullName}
                      </h3>
                      <p className="text-xs text-[#554864]">
                        {inq.email} · {inq.inquiryType} · {inq.createdAtLabel}
                      </p>
                    </div>
                    <select
                      aria-label={`Status for ${inq.fullName}`}
                      value={inq.status}
                      onChange={(e) =>
                        handleStatusChange(
                          inq.id,
                          e.target.value as 'new' | 'reviewed' | 'responded'
                        )
                      }
                      className="px-3 py-1.5 bg-[#F5F1E9] border border-[#49365F]/20 text-xs font-semibold text-[#49365F]"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="responded">Responded</option>
                    </select>
                  </div>
                  <p className="text-sm text-[#261C33] leading-relaxed bg-[#F5F1E9] p-4">
                    {inq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
