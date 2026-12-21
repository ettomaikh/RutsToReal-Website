import { SeoHead } from '../components/SeoHead';
import {
  LEGAL_META,
  TERMS_AND_CONDITIONS_SECTIONS,
} from '../content/legalContent';

export function TermsPage() {
  return (
    <div className="bg-[#F5F1E9] py-16 lg:py-20">
      <SeoHead
        title="Terms & Conditions | Ruts to Real"
        description="Terms and Conditions governing use of the Ruts to Real website and personal growth and life coaching services."
        path="/terms-and-conditions"
      />

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Clean Legal Document Header (No Hero Image) */}
        <header className="bg-white border border-[#49365F]/12 p-8 sm:p-12 mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477] mb-2">
            Legal Documentation
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#49365F] mb-6">
            Terms & Conditions
          </h1>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[#49365F]/12 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#718477]">
                Business Name
              </dt>
              <dd className="font-semibold text-[#49365F] mt-0.5">
                {LEGAL_META.businessName}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#718477]">
                Website
              </dt>
              <dd className="font-semibold text-[#49365F] mt-0.5">
                {LEGAL_META.website}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#718477]">
                Effective Date
              </dt>
              <dd className="font-semibold text-[#49365F] mt-0.5">
                {LEGAL_META.effectiveDate}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-[#718477]">
                Last Updated
              </dt>
              <dd className="font-semibold text-[#49365F] mt-0.5">
                {LEGAL_META.lastUpdated}
              </dd>
            </div>
          </dl>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Table of Contents */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-[#49365F]/12 p-6">
            <h2 className="font-serif text-xl font-semibold text-[#49365F] mb-4 pb-3 border-b border-[#49365F]/10">
              Table of Contents
            </h2>
            <nav aria-label="Terms and Conditions sections">
              <ol className="space-y-2 text-xs sm:text-sm max-h-[65vh] overflow-y-auto pr-2">
                {TERMS_AND_CONDITIONS_SECTIONS.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-[#3D3248] hover:text-[#49365F] hover:underline underline-offset-4 block py-0.5 leading-snug"
                    >
                      <span className="tabular-nums font-semibold text-[#718477] mr-1.5">
                        {sec.number}.
                      </span>
                      {sec.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Document Body */}
          <div className="lg:col-span-8 bg-white border border-[#49365F]/12 p-8 sm:p-12 space-y-10">
            {TERMS_AND_CONDITIONS_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 pb-8 border-b border-[#49365F]/10 last:border-b-0 last:pb-0 space-y-4"
              >
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#49365F]">
                  {sec.number}. {sec.title}
                </h2>
                <div className="space-y-3.5 text-sm sm:text-base text-[#261C33] leading-relaxed">
                  {sec.blocks.map((block, bIdx) => {
                    if (block.type === 'subheading') {
                      return (
                        <h3
                          key={bIdx}
                          className="font-serif text-xl font-semibold text-[#49365F] pt-2"
                        >
                          {block.text}
                        </h3>
                      );
                    }
                    if (block.type === 'bullets') {
                      return (
                        <ul key={bIdx} className="list-disc pl-6 space-y-1.5">
                          {block.items.map((item, iIdx) => (
                            <li key={iIdx}>{item}</li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={bIdx}>{block.text}</p>;
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
