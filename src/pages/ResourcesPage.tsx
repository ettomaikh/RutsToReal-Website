import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  HeartHandshake,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import {
  ARTICLE_CATEGORIES,
  DEFAULT_FEATURED_ARTICLES,
  RESOURCES_CONTENT,
  TOPIC_CATEGORIES,
  type ArticleCategory,
  type ReflectionArticle,
} from '../content/defaultArticles';
import { SITE_CONFIG } from '../content/siteConfig';
import { fetchPublishedArticles } from '../services/articlesService';

const TOPIC_ICONS = {
  mindset: Sparkles,
  relationships: HeartHandshake,
  parenting: Users,
  boundaries: Shield,
  transitions: Compass,
};

const PAGE_SIZE = 6;

export function ResourcesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCat && (ARTICLE_CATEGORIES as readonly string[]).includes(initialCat)
      ? initialCat
      : 'All'
  );
  const [articles, setArticles] = useState<ReflectionArticle[]>(DEFAULT_FEATURED_ARTICLES);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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

  const featuredArticles = useMemo(() => {
    const flagged = articles.filter((a) => a.isFeatured);
    return (flagged.length > 0 ? flagged : articles).slice(0, 3);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);

  const handleSelectCategory = (cat: string, scrollToLatest = false) => {
    setSelectedCategory(cat);
    setVisibleCount(PAGE_SIZE);
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
    if (scrollToLatest) {
      const el = document.getElementById('latest-reflections');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      <SeoHead
        title="Resources & Reflections | Ruts to Real"
        description="Explore thoughtful reflections and articles on personal growth, marriage & relationships, parenting, boundaries, self-worth, and life transitions."
        path="/resources"
      />

      {/* Section 1: Page Header */}
      <section className="relative bg-[#342546] py-20 lg:py-26 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.media.resourcesHero}
            alt="Sunlit reading armchair with a knit throw beside a wooden table with books, brass lamp, and potted plant"
            priority
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#261C33]/82 via-[#261C33]/58 to-[#261C33]/25"
          />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE6F0]">
            {RESOURCES_CONTENT.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white">
            {RESOURCES_CONTENT.heading}
          </h1>
          <p className="font-serif italic text-2xl text-[#EDE6F0]">
            {RESOURCES_CONTENT.supportingHeading}
          </p>
          <p className="text-base sm:text-lg text-[#F5F1E9]/90 leading-relaxed max-w-2xl pt-1">
            {RESOURCES_CONTENT.headerIntro}
          </p>
        </div>
      </section>

      {/* Section 2: Explore by Topic */}
      <section className="bg-[#F5F1E9] py-20 border-b border-[#49365F]/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
              Journal Topics
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
              Explore by Topic
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {TOPIC_CATEGORIES.map((topic, idx) => {
              const Icon = TOPIC_ICONS[topic.iconKey] || Sparkles;
              return (
                <article
                  key={topic.title}
                  className="bg-white border border-[#49365F]/12 p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[#49365F]/10 pb-3">
                      <span className="font-serif text-2xl font-semibold text-[#718477] tabular-nums">
                        0{idx + 1}
                      </span>
                      <Icon className="w-5 h-5 text-[#49365F]" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl font-medium text-[#49365F]">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-[#3D3248] leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#49365F]/10">
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(topic.title, true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#49365F] hover:text-[#718477] transition-colors"
                    >
                      <span>Explore Topic</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Featured Reflections */}
      <section className="bg-white py-20 border-b border-[#49365F]/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
              Editor’s Selection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
              Featured Reflections
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-[#F5F1E9] border border-[#49365F]/12 flex flex-col justify-between"
              >
                <div>
                  <SafeImage
                    src={article.featuredImage}
                    alt={article.title}
                    wrapperClassName="aspect-[4/3] w-full"
                    className="w-full h-full object-cover"
                  />
                  <div className="p-7 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#554864]">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={article.publishedAt} className="tabular-nums">
                        {article.publishedAt}
                      </time>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                      {article.title}
                    </h3>
                    {article.subtitle && (
                      <p className="font-serif italic text-lg text-[#554864]">
                        {article.subtitle}
                      </p>
                    )}
                    <p className="text-sm text-[#3D3248] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7 pt-2">
                  <Link
                    to={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
                  >
                    <span>Read Reflection</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Latest Reflections */}
      <section
        id="latest-reflections"
        className="scroll-mt-24 bg-[#F5F1E9] py-20 border-b border-[#49365F]/10"
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
                Latest Reflections
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
                {RESOURCES_CONTENT.latestSection.heading}
              </h2>
              <div className="space-y-2 text-sm sm:text-base text-[#3D3248] leading-relaxed">
                {RESOURCES_CONTENT.latestSection.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() => handleSelectCategory('All', false)}
                className="px-6 py-3 border border-[#49365F]/30 text-[#49365F] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#EDE6F0] transition-colors whitespace-nowrap"
              >
                {RESOURCES_CONTENT.latestSection.buttonLabel}
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter articles by topic"
            className="flex flex-wrap gap-2 pb-2 border-b border-[#49365F]/12"
          >
            {(['All', ...ARTICLE_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(cat as ArticleCategory | 'All', false)}
                  className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#49365F] text-[#F5F1E9]'
                      : 'bg-white text-[#49365F] border border-[#49365F]/15 hover:bg-[#EDE6F0]'
                  }`}
                >
                  {cat === 'All' ? 'All Reflections' : cat}
                </button>
              );
            })}
          </div>

          {/* Dynamic Article Grid */}
          {loading ? (
            <p className="text-sm text-[#554864] py-8">Loading reflections...</p>
          ) : visibleArticles.length === 0 ? (
            <div className="bg-white border border-[#49365F]/12 p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-[#49365F]">
                No reflections published in “{selectedCategory}” yet.
              </p>
              <p className="text-sm text-[#554864]">
                New articles published in this category will appear here automatically.
              </p>
              <button
                type="button"
                onClick={() => handleSelectCategory('All', false)}
                className="px-5 py-2.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em]"
              >
                View All Reflections
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {visibleArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-white border border-[#49365F]/12 flex flex-col justify-between"
                >
                  <div>
                    <SafeImage
                      src={article.featuredImage}
                      alt={article.title}
                      wrapperClassName="aspect-[4/3] w-full"
                      className="w-full h-full object-cover"
                    />
                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#554864]">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.publishedAt} className="tabular-nums">
                          {article.publishedAt}
                        </time>
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                        {article.title}
                      </h3>
                      <p className="text-sm text-[#3D3248] leading-relaxed line-clamp-4">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <Link
                      to={`/resources/${article.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#49365F] hover:text-[#718477] transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {visibleCount < filteredArticles.length && (
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="px-7 py-3.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
              >
                Load More Reflections
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Section 5: From Reflection to Action */}
      <section className="bg-[#EDE6F0] py-20 border-b border-[#49365F]/10">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
            Applying What You Read
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
            {RESOURCES_CONTENT.fromReflectionToAction.heading}
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-[#261C33] leading-relaxed">
            {RESOURCES_CONTENT.fromReflectionToAction.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Explore Coaching Support */}
      <section className="bg-white py-20 border-b border-[#49365F]/10">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-8 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
            {RESOURCES_CONTENT.coachingSupport.subheading}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
            {RESOURCES_CONTENT.coachingSupport.heading}
          </h2>
          <div className="space-y-4 text-base text-[#261C33] leading-relaxed max-w-3xl">
            {RESOURCES_CONTENT.coachingSupport.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
            >
              <span>{RESOURCES_CONTENT.coachingSupport.primaryLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
            >
              <span>{RESOURCES_CONTENT.coachingSupport.secondaryLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7: Stay Connected */}
      <section className="bg-[#F5F1E9] py-20 border-b border-[#49365F]/10">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
            {RESOURCES_CONTENT.stayConnected.subheading}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
            {RESOURCES_CONTENT.stayConnected.heading}
          </h2>
          <div className="space-y-3 text-base text-[#261C33] leading-relaxed">
            {RESOURCES_CONTENT.stayConnected.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="font-serif italic text-xl text-[#49365F]">
            {RESOURCES_CONTENT.stayConnected.closingLine}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href={SITE_CONFIG.social.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
            >
              <span>{RESOURCES_CONTENT.stayConnected.buttonLabel}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            {!SITE_CONFIG.social.facebookConfigured && (
              <span className="text-xs text-[#554864]">
                Editable link in site configuration — replace with your verified Facebook Page URL.
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Section 8: Resource Disclaimer */}
      <section className="bg-[#EDE6F0] py-14">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-[#49365F]">
            {RESOURCES_CONTENT.disclaimer.heading}
          </h2>
          <div className="space-y-2 text-sm text-[#3D3248] leading-relaxed">
            {RESOURCES_CONTENT.disclaimer.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="pt-1 text-sm">
            <Link
              to={RESOURCES_CONTENT.disclaimer.linkPath}
              className="font-semibold text-[#49365F] underline underline-offset-4 hover:text-[#718477]"
            >
              {RESOURCES_CONTENT.disclaimer.linkLabel}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
