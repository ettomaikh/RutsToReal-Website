import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { BOOK_SESSION_CONTENT } from '../content/coachingContent';
import { SITE_CONFIG } from '../content/siteConfig';

export function BookSessionPage() {
  const { discoveryCall, claritySession, afterSession, coachingBoundaries, readyToBegin } =
    BOOK_SESSION_CONTENT;

  return (
    <div>
      <SeoHead
        title="Book A Session | Ruts to Real"
        description="Compare a Free Discovery Call with a Paid Clarity Session at Ruts to Real and choose the right starting point for your coaching journey."
        path="/book-a-session"
      />

      {/* Hero Section */}
      <section className="relative bg-[#342546] py-20 lg:py-26 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.media.bookSessionHero}
            alt="Supportive coaching conversation"
            priority
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#261C33]/75 via-[#261C33]/35 to-transparent"
          />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE6F0]">
            {BOOK_SESSION_CONTENT.supportingHeading}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white">
            {BOOK_SESSION_CONTENT.heading}
          </h1>
          <p className="font-serif italic text-2xl text-[#EDE6F0]">
            {BOOK_SESSION_CONTENT.additionalHeading}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-[#F5F1E9] py-16 lg:py-20 border-b border-[#49365F]/10">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 space-y-4 text-base sm:text-lg text-[#261C33] leading-relaxed">
          {BOOK_SESSION_CONTENT.introParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </section>

      {/* How Would You Like to Begin? */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-12">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
              Two Distinct Ways to Start
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
              How Would You Like to Begin?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Option 1: Free Discovery Call */}
            <article className="bg-[#F5F1E9] border border-[#49365F]/15 p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#718477]">
                    {discoveryCall.label}
                  </p>
                  <h3 className="font-serif text-3xl font-medium text-[#49365F]">
                    {discoveryCall.heading}
                  </h3>
                </div>

                <div className="space-y-3 text-base text-[#261C33] leading-relaxed">
                  {discoveryCall.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="space-y-3">
                  <h4 className="font-serif text-xl font-medium text-[#49365F]">
                    {discoveryCall.listHeading}
                  </h4>
                  <ul className="space-y-2">
                    {discoveryCall.listItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[#261C33]">
                        <Check className="w-4 h-4 text-[#718477] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-[#49365F]/12 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#49365F] mb-3">
                    Session Details
                  </h4>
                  <dl className="divide-y divide-[#49365F]/10 text-sm">
                    {discoveryCall.details.map((d) => (
                      <div key={d.label} className="py-2 flex justify-between gap-4">
                        <dt className="font-semibold text-[#49365F]">{d.label}</dt>
                        <dd className="text-[#261C33] text-right">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div>
                <Link
                  to={discoveryCall.buttonPath}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
                >
                  <span>{discoveryCall.buttonLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Option 2: Paid Clarity Session */}
            <article className="bg-[#EDE6F0] border border-[#49365F]/20 p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#49365F]">
                    {claritySession.label}
                  </p>
                  <h3 className="font-serif text-3xl font-medium text-[#49365F]">
                    {claritySession.heading}
                  </h3>
                </div>

                <div className="bg-[#49365F] text-[#F5F1E9] px-4 py-3 text-sm font-medium flex items-start gap-2.5">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{claritySession.paidNotice}</span>
                </div>

                <div className="space-y-3 text-base text-[#261C33] leading-relaxed">
                  {claritySession.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                <div className="space-y-3">
                  <h4 className="font-serif text-xl font-medium text-[#49365F]">
                    {claritySession.listHeading}
                  </h4>
                  <ul className="space-y-2">
                    {claritySession.listItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[#261C33]">
                        <Check className="w-4 h-4 text-[#718477] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-[#3D3248] italic pt-1">
                    {claritySession.closingNote}
                  </p>
                </div>

                <div className="bg-white border border-[#49365F]/12 p-5">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#49365F] mb-3">
                    Session Details
                  </h4>
                  <dl className="divide-y divide-[#49365F]/10 text-sm">
                    {claritySession.details.map((d) => (
                      <div key={d.label} className="py-2 flex justify-between gap-4">
                        <dt className="font-semibold text-[#49365F]">{d.label}</dt>
                        <dd className="text-[#261C33] text-right">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div>
                <Link
                  to={claritySession.buttonPath}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
                >
                  <span>{claritySession.buttonLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* What Happens After Your Session? */}
      <section className="bg-[#F5F1E9] py-20 border-y border-[#49365F]/10">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
              {afterSession.subheading}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
              {afterSession.heading}
            </h2>
            <p className="text-base text-[#3D3248] leading-relaxed">
              {afterSession.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#49365F]/12 p-8 space-y-4">
              <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                {afterSession.afterDiscovery.title}
              </h3>
              <p className="text-base text-[#3D3248] leading-relaxed">
                {afterSession.afterDiscovery.text}
              </p>
            </div>

            <div className="bg-white border border-[#49365F]/12 p-8 space-y-4">
              <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                {afterSession.afterClarity.title}
              </h3>
              <div className="space-y-3 text-base text-[#3D3248] leading-relaxed">
                {afterSession.afterClarity.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Coaching Is — and What It Is Not */}
      <section className="bg-white py-20">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
            {coachingBoundaries.heading}
          </h2>
          <p className="text-base text-[#261C33] leading-relaxed">
            {coachingBoundaries.intro}
          </p>
          <p className="text-base font-medium text-[#49365F]">
            {coachingBoundaries.subintro}
          </p>
          <ul className="space-y-3 bg-[#F5F1E9] border border-[#49365F]/12 p-7">
            {coachingBoundaries.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[#261C33]">
                <span className="text-[#718477] font-semibold tabular-nums">
                  0{i + 1}.
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <p className="text-base text-[#3D3248] leading-relaxed">
            {coachingBoundaries.closing}
          </p>
        </div>
      </section>

      {/* Ready to Begin? */}
      <section className="bg-[#49365F] text-white py-20">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EDE6F0]/80">
            {readyToBegin.subheading}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium">
            {readyToBegin.heading}
          </h2>
          <div className="space-y-3 text-base text-[#EDE6F0]/90 leading-relaxed max-w-2xl mx-auto">
            {readyToBegin.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="font-serif italic text-xl text-[#EDE6F0]">
            {readyToBegin.closingLine}
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 bg-white text-[#49365F] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#EDE6F0] transition-colors"
            >
              <span>BOOK A FREE DISCOVERY CALL</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
            >
              <span>ENQUIRE ABOUT A CLARITY SESSION</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
