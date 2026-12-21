import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { COACHING_SERVICES, SERVICES_CLOSING } from '../content/coachingContent';
import { getWhatsAppUrl, SITE_CONFIG } from '../content/siteConfig';

export function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  return (
    <div>
      <SeoHead
        title="Coaching Services | Ruts to Real"
        description="Explore Life & Mindset Coaching, Paid Clarity Sessions, Marriage & Relationship Coaching, Parenting Coaching, Life Transitions & Boundaries Coaching, and Rooted in Real."
        path="/services"
      />

      {/* Hero Section */}
      <section className="relative bg-[#342546] py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SITE_CONFIG.media.servicesHero}
            alt="Supportive coaching conversation in a calm natural setting"
            priority
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#261C33]/82" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#EDE6F0]">
            Personal Growth · Relationships · Family · Transitions
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white">
            Our Coaching Services
          </h1>
          <p className="font-serif italic text-2xl text-[#EDE6F0]">
            A supportive space to pause and reflect.
          </p>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <div className="bg-[#EDE6F0] border-b border-[#49365F]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold tracking-wide text-[#49365F]">
          {COACHING_SERVICES.map((svc) => (
            <a
              key={svc.id}
              href={`#${svc.id}`}
              className="hover:text-[#718477] transition-colors whitespace-nowrap py-1"
            >
              {svc.number}. {svc.title}
            </a>
          ))}
        </div>
      </div>

      {/* Individual Service Sections */}
      <div>
        {COACHING_SERVICES.map((service, idx) => {
          const isEven = idx % 2 === 0;
          const isClarity = service.id === 'clarity-session';

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-20 lg:py-24 border-b border-[#49365F]/10 ${
                isEven ? 'bg-[#F5F1E9]' : 'bg-white'
              }`}
            >
              <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      !isEven ? 'lg:order-2' : ''
                    }`}
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.title}
                      wrapperClassName="aspect-[4/3] w-full border border-[#49365F]/12"
                      className="w-full h-full object-cover"
                    />

                    {service.sessionDetails && (
                      <div className="bg-[#EDE6F0] border border-[#49365F]/15 p-6 space-y-4">
                        <h3 className="font-serif text-xl font-semibold text-[#49365F]">
                          Clarity Session Details
                        </h3>
                        <dl className="divide-y divide-[#49365F]/12 text-sm">
                          {service.sessionDetails.map((row) => (
                            <div
                              key={row.label}
                              className="py-2.5 flex justify-between gap-4"
                            >
                              <dt className="font-semibold text-[#49365F]">
                                {row.label}
                              </dt>
                              <dd className="text-[#261C33] text-right">
                                {row.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                  </div>

                  {/* Content Column */}
                  <div
                    className={`lg:col-span-7 space-y-6 ${
                      !isEven ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718477] tabular-nums">
                        Service {service.number}
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#49365F]">
                        {service.number}. {service.title}
                      </h2>
                      <p className="font-serif italic text-xl text-[#554864]">
                        {service.subheading}
                      </p>
                    </div>

                    {isClarity && service.paidNotice && (
                      <div className="bg-[#49365F] text-[#F5F1E9] px-5 py-3.5 text-sm font-medium">
                        {service.paidNotice}
                      </div>
                    )}

                    <div className="space-y-4 text-base text-[#261C33] leading-relaxed">
                      {service.paragraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    {service.listHeading && service.listItems && (
                      <div className="pt-2 space-y-3">
                        <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                          {service.listHeading}
                        </h3>
                        <ul className="space-y-2.5">
                          {service.listItems.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-sm sm:text-base text-[#261C33]"
                            >
                              <Check
                                className="w-4 h-4 text-[#718477] shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {service.secondaryListHeading && service.secondaryListItems && (
                      <div className="pt-2 space-y-3">
                        <h3 className="font-serif text-2xl font-medium text-[#49365F]">
                          {service.secondaryListHeading}
                        </h3>
                        <p className="text-sm text-[#554864]">
                          A Clarity Session may be suitable if you:
                        </p>
                        <ul className="space-y-2.5">
                          {service.secondaryListItems.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-sm sm:text-base text-[#261C33]"
                            >
                              <Check
                                className="w-4 h-4 text-[#718477] shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {service.closingParagraphs && (
                      <div className="space-y-3 text-base text-[#3D3248] leading-relaxed pt-1">
                        {service.closingParagraphs.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    )}

                    {service.cta && (
                      <div className="pt-3 space-y-2">
                        {service.cta.type === 'whatsapp' ? (
                          <a
                            href={getWhatsAppUrl(
                              SITE_CONFIG.contact.whatsappClarityMessage
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                            <span>{service.cta.label}</span>
                          </a>
                        ) : (
                          <Link
                            to={service.cta.destination}
                            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#342546] transition-colors"
                          >
                            <span>{service.cta.label}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        )}
                        {service.cta.note && (
                          <p className="text-xs text-[#554864] pt-1">
                            {service.cta.note}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Final Section: Ready to Move from Ruts to Real? */}
      <section className="bg-[#49365F] text-white py-20 lg:py-24">
        <div className="max-w-[960px] mx-auto px-6 lg:px-8 space-y-8">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl sm:text-5xl font-medium">
              {SERVICES_CLOSING.heading}
            </h2>
            <p className="font-serif italic text-2xl text-[#EDE6F0]">
              {SERVICES_CLOSING.subheading}
            </p>
          </div>

          <div className="space-y-4 text-base text-[#EDE6F0]/90 leading-relaxed max-w-3xl">
            {SERVICES_CLOSING.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="bg-[#342546] border border-[#EDE6F0]/20 p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EDE6F0]/75">
                Free Introductory Conversation
              </p>
              <h3 className="font-serif text-2xl text-white">
                Free Discovery Call
              </h3>
              <p className="text-sm text-[#EDE6F0]/85 leading-relaxed">
                {SERVICES_CLOSING.discoveryNote}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-[#49365F] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#EDE6F0] transition-colors"
              >
                <span>BOOK YOUR FREE DISCOVERY CALL</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="bg-[#342546] border border-[#EDE6F0]/20 p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EDE6F0]/75">
                Paid Standalone Coaching Session (60–90 min)
              </p>
              <h3 className="font-serif text-2xl text-white">
                Paid Clarity Session
              </h3>
              <p className="text-sm text-[#EDE6F0]/85 leading-relaxed">
                Focused 1-on-1 coaching for a specific concern or decision. Session duration and fee are communicated before booking confirmation.
              </p>
              <a
                href={getWhatsAppUrl(SITE_CONFIG.contact.whatsappClarityMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#718477] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#56685B] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>BOOK A PAID CLARITY SESSION</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
