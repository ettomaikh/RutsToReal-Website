import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import {
  DEFAULT_FEATURED_ARTICLES,
  type ReflectionArticle,
} from '../data/defaultArticles';
import { fetchPublishedArticles } from '../services/articlesService';

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [articles, setArticles] = useState<ReflectionArticle[]>(DEFAULT_FEATURED_ARTICLES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchPublishedArticles()
      .then((list) => {
        if (active) setArticles(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const article = useMemo(
    () => articles.find((a) => a.slug === slug),
    [articles, slug]
  );

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const matched = articles.filter(
      (a) => a.slug !== article.slug && article.relatedSlugs.includes(a.slug)
    );
    if (matched.length > 0) return matched;
    return articles.filter((a) => a.slug !== article.slug).slice(0, 2);
  }, [articles, article]);

  if (loading && !article) {
    return (
      <div className="min-h-[60vh] bg-[#F5F1E9] flex items-center justify-center px-6">
        <p className="text-base text-[#554864]">Loading reflection...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-[60vh] bg-[#F5F1E9] flex items-center justify-center px-6 py-20">
        <SeoHead
          title="Reflection Not Found | Ruts to Real"
          description="The requested reflection could not be found."
          path={`/resources/${slug || ''}`}
        />
        <div className="max-w-lg w-full bg-white border border-[#49365F]/15 p-10 text-center space-y-5">
          <h1 className="font-serif text-3xl text-[#49365F]">
            Reflection Not Found
          </h1>
          <p className="text-sm text-[#554864]">
            This article may have been moved or is currently saved as a draft.
          </p>
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>View All Reflections</span>
          </Link>
        </div>
      </div>
    );
  }

  const paragraphs = article.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="bg-[#F5F1E9]">
      <SeoHead
        title={`${article.title} | Resources | Ruts to Real`}
        description={article.excerpt.slice(0, 155)}
        path={`/resources/${article.slug}`}
      />

      {/* Editorial Article Header */}
      <header className="bg-white border-b border-[#49365F]/10 py-14 lg:py-20">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 space-y-6">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#718477] hover:text-[#49365F] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Resources & Reflections</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#554864]">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt} className="tabular-nums">
              {article.publishedAt}
            </time>
            <span aria-hidden="true">·</span>
            <span>By Valerie Iniobong Ogbodu</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#49365F] leading-[1.12]">
            {article.title}
          </h1>

          {article.subtitle && (
            <p className="font-serif italic text-2xl text-[#554864]">
              {article.subtitle}
            </p>
          )}
        </div>
      </header>

      {/* Featured Photograph */}
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8 pt-10">
        <SafeImage
          src={article.featuredImage}
          alt={article.title}
          priority
          wrapperClassName="aspect-[16/9] w-full border border-[#49365F]/12"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Body */}
      <div className="max-w-[740px] mx-auto px-6 lg:px-8 py-14 space-y-8">
        {article.isOwnerDraftCopy && (
          <div className="bg-[#EDE6F0] border border-[#49365F]/20 p-5 text-xs sm:text-sm text-[#261C33] flex items-start gap-3">
            <Info className="w-4 h-4 text-[#49365F] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Editorial Draft Notice:</strong> The opening paragraphs reflect the supplied Ruts to Real introduction. Extended paragraphs marked{' '}
              <code>[Editable Owner Draft]</code> are editable starter copy awaiting the owner’s review in the{' '}
              <Link to="/admin" className="underline font-semibold text-[#49365F]">
                Owner Portal
              </Link>
              .
            </p>
          </div>
        )}

        <div className="space-y-6 text-base sm:text-lg text-[#261C33] leading-[1.8]">
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#49365F] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                  : ''
              }
            >
              {para}
            </p>
          ))}
        </div>

        {/* Practical Reflection / Takeaway */}
        {article.takeaway && (
          <aside className="bg-white border border-[#49365F]/15 p-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
              Practical Reflection
            </p>
            <p className="font-serif text-xl sm:text-2xl text-[#49365F] leading-relaxed">
              {article.takeaway}
            </p>
          </aside>
        )}

        {/* Coaching Invitation */}
        {article.coachingInvitation && (
          <div className="bg-[#EDE6F0] border border-[#49365F]/15 p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#49365F]">
              Exploring Support for Your Journey
            </h2>
            <p className="text-base text-[#261C33] leading-relaxed">
              {article.coachingInvitation}
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
              >
                <span>BOOK YOUR FREE DISCOVERY CALL</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#49365F]/30 text-[#49365F] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors"
              >
                Explore Coaching Services
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Related Reflections */}
      {relatedArticles.length > 0 && (
        <section className="bg-white border-t border-[#49365F]/10 py-16">
          <div className="max-w-[1100px] mx-auto px-6 lg:px-8 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-3xl font-medium text-[#49365F]">
                Related Reflections
              </h2>
              <Link
                to="/resources"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#49365F] hover:text-[#718477]"
              >
                View All Reflections
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedArticles.map((rel) => (
                <article
                  key={rel.slug}
                  className="bg-[#F5F1E9] border border-[#49365F]/12 p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <p className="text-xs text-[#554864]">
                      {rel.category} · {rel.publishedAt}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                      {rel.title}
                    </h3>
                    <p className="text-sm text-[#3D3248] leading-relaxed">
                      {rel.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/resources/${rel.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#49365F] hover:text-[#718477]"
                  >
                    <span>Read Reflection</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
