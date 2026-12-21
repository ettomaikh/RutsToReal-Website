import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import {
  COACHING_SERVICES,
  HOME_CONTENT,
  REAL_FRAMEWORK_CONTENT,
} from '../content/coachingContent';
import { SITE_CONFIG } from '../content/siteConfig';

const DIFFERENTIATOR_ICONS = [
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
];

const SERVICE_CARD_ICONS = [
  Compass,
  Sparkles,
  HeartHandshake,
  Users,
  ShieldCheck,
  Layers,
];

export function HomePage() {
  return (
    <div>
      <SeoHead
        title="Ruts to Real | Where Personal Growth Meets Real Life"
        description="Personal growth and life coaching practice helping individuals, couples, and families navigate life's challenges with clarity, confidence, and purpose."
        path="/"
      />

      {/* Section 1: Hero */}
      <section className="relative min-h-[78vh] flex items-center bg-[#342546] overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.media.homeHero}
            alt="Thoughtful woman reflecting by a sunlit window in a calm studio setting"
            priority
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#261C33]/92 via-[#342546]/78 to-[#342546]/35"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE6F0]">
              {SITE_CONFIG.businessName} · {SITE_CONFIG.tagline}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.12] text-white">
              {HOME_CONTENT.hero.heading}
            </h1>
            <p className="text-base sm:text-lg text-[#F5F1E9]/92 leading-relaxed max-w-xl">
              {HOME_CONTENT.hero.supportingText}
            </p>
            <p className="font-serif italic text-xl text-[#EDE6F0]">
              {HOME_CONTENT.hero.tagline}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to={HOME_CONTENT.hero.ctaPath}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
              >
                <span>{HOME_CONTENT.hero.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-4 border border-[#EDE6F0]/45 text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white/10 transition-colors"
              >
                Explore Coaching Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Does This Feel Familiar? */}
      <section className="bg-[#EDE6F0] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
                {HOME_CONTENT.familiar.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F] leading-tight">
                {HOME_CONTENT.familiar.heading}
              </h2>
              <p className="text-base text-[#3D3248] leading-relaxed pt-2">
                {HOME_CONTENT.familiar.conclusion}
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#F5F1E9] border border-[#49365F]/12 p-7 sm:p-10">
              <ol className="divide-y divide-[#49365F]/10">
                {HOME_CONTENT.familiar.points.map((point, idx) => (
                  <li key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start gap-5">
                    <span className="font-serif text-2xl font-semibold text-[#718477] tabular-nums shrink-0 leading-none mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-base text-[#261C33] leading-relaxed">{point}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Introduction to Ruts to Real */}
      <section className="bg-[#F5F1E9] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 min-h-[320px]">
              <SafeImage
                src={SITE_CONFIG.media.homeIntro}
                alt="Peaceful coaching studio corner with linen armchair and olive branches"
                wrapperClassName="w-full h-full aspect-[4/3] lg:aspect-auto"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
                {HOME_CONTENT.introduction.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F] leading-tight">
                {HOME_CONTENT.introduction.heading}
              </h2>
              <div className="space-y-4 text-base text-[#3D3248] leading-relaxed">
                {HOME_CONTENT.introduction.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  to={HOME_CONTENT.introduction.ctaPath}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
                >
                  <span>{HOME_CONTENT.introduction.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Coaching Services Overview */}
      <section className="bg-white py-20 lg:py-24 border-y border-[#49365F]/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
                How We Support You
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
                Coaching Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#49365F] hover:text-[#718477] transition-colors whitespace-nowrap"
            >
              <span>View All Coaching Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COACHING_SERVICES.map((service, idx) => {
              const Icon = SERVICE_CARD_ICONS[idx] || Compass;
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between bg-[#F5F1E9] border border-[#49365F]/12 p-7 space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[#49365F]/10 pb-4">
                      <span className="font-serif text-3xl font-semibold text-[#718477] tabular-nums">
                        {service.number}
                      </span>
                      <Icon className="w-5 h-5 text-[#49365F]" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-medium text-[#718477]">
                      {service.id === 'clarity-session'
                        ? 'Paid Standalone Session'
                        : 'Coaching Support'}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#3D3248] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#49365F]/10">
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#49365F] hover:text-[#718477] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: What Makes Ruts to Real Different? + Reassurance */}
      <section className="bg-[#F5F1E9] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-16">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
              Our Approach
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
              {HOME_CONTENT.differentiators.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {HOME_CONTENT.differentiators.items.map((item, index) => {
              const Icon = DIFFERENTIATOR_ICONS[index] || Compass;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-[#49365F]/12 p-6 space-y-3"
                >
                  <Icon className="w-5 h-5 text-[#718477]" aria-hidden="true" />
                  <h3 className="font-serif text-xl font-medium text-[#49365F]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#3D3248] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-[#EDE6F0] border border-[#49365F]/12 p-8 sm:p-12">
            <div className="max-w-3xl space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#49365F]">
                {HOME_CONTENT.reassurance.heading}
              </h3>
              {HOME_CONTENT.reassurance.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base text-[#261C33] leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Introduction to the REAL Framework */}
      <section className="bg-white py-20 lg:py-24 border-t border-[#49365F]/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
                Our Signature Pathway
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
                The REAL Framework
              </h2>
              <p className="text-base text-[#3D3248] leading-relaxed">
                {REAL_FRAMEWORK_CONTENT.supportingText}
              </p>
            </div>
            <Link
              to="/real-framework"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>EXPLORE THE REAL FRAMEWORK</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REAL_FRAMEWORK_CONTENT.principles.map((p) => (
              <div
                key={p.letter}
                className="bg-[#F5F1E9] border border-[#49365F]/12 p-7 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-block font-serif text-5xl font-semibold text-[#49365F] leading-none">
                    {p.letter}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                    {p.letter} — {p.word}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#718477]">
                    {p.subtitle}
                  </p>
                </div>
                <p className="text-sm text-[#3D3248] leading-relaxed pt-3 border-t border-[#49365F]/10">
                  {p.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Final Call to Action */}
      <section className="bg-[#49365F] text-white py-20 lg:py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE6F0]/80">
            Begin With a Conversation
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
            {HOME_CONTENT.finalCta.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#EDE6F0]/90 leading-relaxed max-w-2xl mx-auto">
            {HOME_CONTENT.finalCta.description}
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-4">
            <Link
              to={HOME_CONTENT.finalCta.ctaPath}
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
            >
              <span>{HOME_CONTENT.finalCta.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/book-a-session"
              className="inline-flex items-center gap-2 px-7 py-4 border border-[#EDE6F0]/35 text-[#EDE6F0] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white/10 transition-colors"
            >
              Compare Session Options
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
