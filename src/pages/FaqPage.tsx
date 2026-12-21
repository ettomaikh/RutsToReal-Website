import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { FAQ_ITEMS } from '../content/coachingContent';
import { SITE_CONFIG } from '../content/siteConfig';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div>
      <SeoHead
        title="Frequently Asked Questions | Ruts to Real"
        description="Answers to common questions about coaching at Ruts to Real, couples and family coaching, cultural sensitivity, and Discovery Calls vs Clarity Sessions."
        path="/faq"
      />

      {/* Header */}
      <section className="bg-[#EDE6F0] py-16 lg:py-22 border-b border-[#49365F]/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477]">
              Clarity Before You Begin
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#49365F]">
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-lg text-[#3D3248] leading-relaxed max-w-xl">
              Here are answers to some of the questions you may be asking yourself.
            </p>
          </div>

          <div className="lg:col-span-5">
            <SafeImage
              src={SITE_CONFIG.media.faqSupporting}
              alt="Peaceful sunlit room representing thoughtful reflection"
              priority
              wrapperClassName="aspect-[16/10] w-full border border-[#49365F]/12"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="bg-[#F5F1E9] py-20 lg:py-24">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8">
          <div className="bg-white border border-[#49365F]/12 divide-y divide-[#49365F]/12">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;
              return (
                <div key={item.question}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full text-left px-6 sm:px-8 py-6 flex items-center justify-between gap-4 hover:bg-[#EDE6F0]/35 transition-colors"
                  >
                    <span className="font-serif text-xl sm:text-2xl font-medium text-[#49365F]">
                      <span className="text-[#718477] mr-3 tabular-nums text-lg">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#49365F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-6 sm:px-8 pb-7 pt-1 space-y-3 text-base text-[#261C33] leading-relaxed"
                    >
                      {item.answer.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="bg-white py-16 lg:py-20 border-t border-[#49365F]/10">
        <div className="max-w-[800px] mx-auto px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
            Still Have Questions?
          </h2>
          <p className="text-base text-[#3D3248] leading-relaxed">
            If you have a question that is not covered here, feel free to send a message or reach out directly.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
            >
              <span>CONTACT US</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
