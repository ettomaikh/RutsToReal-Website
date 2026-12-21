import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { REAL_FRAMEWORK_CONTENT } from '../content/coachingContent';
import { SITE_CONFIG } from '../content/siteConfig';

const PRINCIPLE_STYLES = [
  {
    bg: 'bg-[#EDE6F0]',
    accent: 'text-[#49365F]',
    border: 'border-[#49365F]/20',
    badgeBg: 'bg-[#49365F] text-[#F5F1E9]',
  },
  {
    bg: 'bg-white',
    accent: 'text-[#718477]',
    border: 'border-[#718477]/25',
    badgeBg: 'bg-[#718477] text-white',
  },
  {
    bg: 'bg-[#F5F1E9]',
    accent: 'text-[#49365F]',
    border: 'border-[#49365F]/20',
    badgeBg: 'bg-[#49365F] text-[#F5F1E9]',
  },
  {
    bg: 'bg-[#342546]',
    accent: 'text-[#EDE6F0]',
    border: 'border-[#342546]',
    badgeBg: 'bg-[#718477] text-white',
    dark: true,
  },
];

export function RealFrameworkPage() {
  return (
    <div>
      <SeoHead
        title="The REAL Framework | Ruts to Real"
        description="Explore the signature REAL Framework — Reflect, Empower, Authentic, Liberate — guiding personal growth, confidence, and intentional living."
        path="/real-framework"
      />

      {/* Hero Section */}
      <section className="relative bg-[#342546] py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.media.realFrameworkVisual}
            alt="Reflective morning journal and eucalyptus representing transformation"
            priority
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#261C33]/84" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE6F0]">
            Reflect · Empower · Authentic · Liberate
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white">
            {REAL_FRAMEWORK_CONTENT.heading}
          </h1>
          <p className="text-base sm:text-lg text-[#EDE6F0]/90 max-w-2xl leading-relaxed">
            {REAL_FRAMEWORK_CONTENT.supportingText}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-[#F5F1E9] py-16 lg:py-20 border-b border-[#49365F]/10">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 space-y-5 text-base sm:text-lg text-[#261C33] leading-relaxed">
          {REAL_FRAMEWORK_CONTENT.introParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      {/* Visual Pathway of the 4 Interconnected Principles */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-10">
          {/* Interconnected Pathway Header Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#49365F]/15 divide-y lg:divide-y-0 lg:divide-x divide-[#49365F]/15">
            {REAL_FRAMEWORK_CONTENT.principles.map((p, idx) => (
              <a
                key={p.letter}
                href={`#principle-${p.letter.toLowerCase()}`}
                className="p-5 flex items-center gap-4 hover:bg-[#EDE6F0]/50 transition-colors"
              >
                <span className="font-serif text-4xl font-semibold text-[#49365F]">
                  {p.letter}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#718477] tabular-nums">
                    Stage 0{idx + 1}
                  </p>
                  <p className="font-serif text-lg font-medium text-[#49365F]">
                    {p.word}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Four Detailed Principle Sections */}
          <div className="space-y-8">
            {REAL_FRAMEWORK_CONTENT.principles.map((p, idx) => {
              const style = PRINCIPLE_STYLES[idx];
              return (
                <article
                  key={p.letter}
                  id={`principle-${p.letter.toLowerCase()}`}
                  className={`scroll-mt-24 border p-8 sm:p-12 ${style.bg} ${style.border}`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-4 flex items-center gap-6">
                      <div
                        className={`w-20 h-20 flex items-center justify-center font-serif text-5xl font-semibold shrink-0 ${style.badgeBg}`}
                      >
                        {p.letter}
                      </div>
                      <div className="space-y-1">
                        <h2
                          className={`font-serif text-3xl font-medium ${
                            style.dark ? 'text-white' : 'text-[#49365F]'
                          }`}
                        >
                          {p.letter} — {p.word}
                        </h2>
                        <p
                          className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                            style.dark ? 'text-[#EDE6F0]/80' : 'text-[#718477]'
                          }`}
                        >
                          {p.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8">
                      <p
                        className={`text-base leading-[1.8] ${
                          style.dark ? 'text-[#EDE6F0]/92' : 'text-[#261C33]'
                        }`}
                      >
                        {p.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Summary Table */}
      <section className="bg-[#EDE6F0] py-20 border-y border-[#49365F]/12">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-8 space-y-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
            {REAL_FRAMEWORK_CONTENT.summaryHeading}
          </h2>

          <div className="bg-white border border-[#49365F]/12 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#49365F] text-white">
                  <th className="py-4 px-6 font-serif text-lg font-medium w-48">
                    Principle
                  </th>
                  <th className="py-4 px-6 font-serif text-lg font-medium">
                    Focus & Intention
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#49365F]/12">
                {REAL_FRAMEWORK_CONTENT.principles.map((p) => (
                  <tr key={p.letter}>
                    <td className="py-5 px-6 font-serif text-xl font-semibold text-[#49365F] align-top">
                      {p.letter} — {p.word.charAt(0) + p.word.slice(1).toLowerCase()}
                    </td>
                    <td className="py-5 px-6 text-sm sm:text-base text-[#261C33] leading-relaxed">
                      {p.summary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Closing Statement & CTA */}
      <section className="bg-[#F5F1E9] py-20 lg:py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-[#49365F]">
            {REAL_FRAMEWORK_CONTENT.closingTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#3D3248] leading-relaxed max-w-2xl mx-auto">
            {REAL_FRAMEWORK_CONTENT.closingSubtitle}
          </p>
          <div className="pt-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
            >
              <span>BOOK YOUR FREE DISCOVERY CALL</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
