import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Globe2, Heart, Sparkles } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { ABOUT_CONTENT } from '../content/coachingContent';
import { SITE_CONFIG } from '../content/siteConfig';

const VISION_ICONS = [Sparkles, Heart, Globe2, Compass];

export function AboutPage() {
  return (
    <div>
      <SeoHead
        title="About | Ruts to Real"
        description="Get to know Ruts to Real and founder Valerie Iniobong Ogbodu — our mission, vision, and whole-person coaching philosophy."
        path="/about"
      />

      {/* Hero Section */}
      <section className="relative bg-[#342546] py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.media.aboutHero}
            alt="Calm open journal and eucalyptus on a sunlit wooden table"
            priority
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#261C33]/80"
          />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE6F0] mb-3">
            About Ruts to Real
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white max-w-2xl">
            {ABOUT_CONTENT.heading}
          </h1>
        </div>
      </section>

      {/* Philosophy & Introduction */}
      <section className="bg-[#F5F1E9] py-20 lg:py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 space-y-6">
          <div className="space-y-5 text-base sm:text-lg text-[#261C33] leading-[1.75]">
            {ABOUT_CONTENT.introParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
            >
              <span>BOOK A CLARITY SESSION</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-[#EDE6F0] py-20 lg:py-24 border-y border-[#49365F]/10">
        <div className="max-w-[960px] mx-auto px-6 lg:px-8 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
            Purpose & Commitment
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
            {ABOUT_CONTENT.mission.heading}
          </h2>
          <div className="bg-white border border-[#49365F]/12 p-8 sm:p-12 space-y-5 text-base text-[#261C33] leading-relaxed">
            {ABOUT_CONTENT.mission.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
              {ABOUT_CONTENT.vision.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
              {ABOUT_CONTENT.vision.heading}
            </h2>
            <div className="space-y-3 text-base text-[#3D3248] leading-relaxed pt-2">
              {ABOUT_CONTENT.vision.introParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ABOUT_CONTENT.vision.pillars.map((pillar, i) => {
              const Icon = VISION_ICONS[i] || Sparkles;
              return (
                <article
                  key={pillar.number}
                  className="bg-[#F5F1E9] border border-[#49365F]/12 p-8 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-semibold text-[#718477] tabular-nums">
                      {pillar.number}
                    </span>
                    <Icon className="w-5 h-5 text-[#49365F]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#718477]">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-[#3D3248] leading-relaxed">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet the Coach */}
      <section className="bg-[#F5F1E9] py-20 lg:py-24 border-t border-[#49365F]/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5">
              <SafeImage
                src={ABOUT_CONTENT.founder.portraitUrl}
                alt={`Portrait of ${ABOUT_CONTENT.founder.name}, ${ABOUT_CONTENT.founder.role}`}
                wrapperClassName="w-full h-full aspect-[3/4] border border-[#49365F]/12"
                className="w-full h-full object-cover object-top"
                fallbackLabel={ABOUT_CONTENT.founder.name}
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
                  {ABOUT_CONTENT.founder.sectionTitle}
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#49365F]">
                  {ABOUT_CONTENT.founder.name}
                </h2>
                <p className="text-sm font-semibold tracking-wide text-[#554864]">
                  {ABOUT_CONTENT.founder.role}
                </p>
              </div>

              <div className="space-y-4 text-base text-[#261C33] leading-relaxed">
                {ABOUT_CONTENT.founder.bioParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to={ABOUT_CONTENT.founder.ctaPath}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
                >
                  <span>{ABOUT_CONTENT.founder.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#49365F]/30 text-[#49365F] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#EDE6F0] transition-colors"
                >
                  Explore Coaching Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
