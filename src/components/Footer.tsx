import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Lock } from 'lucide-react';
import {
  getWhatsAppUrl,
  LEGAL_LINKS,
  NAV_LINKS,
  SITE_CONFIG,
} from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#49365F] text-[#EDE6F0] border-t border-[#342546]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#EDE6F0]/15">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link
              to="/"
              aria-label={`${SITE_CONFIG.businessName} Home`}
              className="inline-flex items-center"
            >
              <img
                src={SITE_CONFIG.media.footerLogo}
                alt="Ruts to Real"
                className="h-12 sm:h-14 w-auto object-contain"
              />
              <span className="sr-only">{SITE_CONFIG.businessName}</span>
            </Link>
            <p className="font-serif text-xl italic text-white">
              “{SITE_CONFIG.tagline}”
            </p>
            <p className="text-sm text-[#EDE6F0]/80 leading-relaxed max-w-sm">
              A personal growth and life coaching practice supporting individuals, couples, and families towards greater self-awareness, clarity, and intentional living.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-4">
            <h2 className="font-serif text-lg font-semibold text-white mb-4">
              Explore
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[#EDE6F0]/85 hover:text-white underline-offset-4 hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Legal */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h2 className="font-serif text-lg font-semibold text-white mb-4">
                Connect
              </h2>
              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-2.5 text-[#EDE6F0]/90 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#EDE6F0]/75" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#EDE6F0]/90 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-[#EDE6F0]/75" />
                  <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
                </a>
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ruts to Real on Facebook"
                    title="Connect with Valerie on Facebook"
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#EDE6F0]/25 text-xs text-[#EDE6F0] hover:bg-white/10 transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0"
                    >
                      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-lg font-semibold text-white mb-3">
                Legal & Administration
              </h2>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-[#EDE6F0]/85 hover:text-white underline-offset-4 hover:underline transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 text-[#EDE6F0]/75 hover:text-white transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Owner Portal</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Coaching Disclaimer & Copyright */}
        <div className="pt-8 space-y-4">
          <p className="text-xs text-[#EDE6F0]/80 leading-relaxed max-w-4xl">
            <strong className="font-semibold text-white">Coaching Disclaimer:</strong>{' '}
            {SITE_CONFIG.disclaimer}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#EDE6F0]/75 pt-2">
            <p>
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.businessName}. All rights reserved.
            </p>
            <p>{SITE_CONFIG.websiteUrl}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
