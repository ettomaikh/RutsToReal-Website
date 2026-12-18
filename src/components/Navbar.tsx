import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteConfig';

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F1E9]/95 backdrop-blur-sm border-b border-[#49365F]/12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark Logo */}
        <Link
          to="/"
          className="flex items-center whitespace-nowrap shrink-0 group focus-visible:outline-[#49365F]"
          aria-label={`${SITE_CONFIG.businessName} Home`}
        >
          <img
            src={SITE_CONFIG.media.headerLogo}
            alt="Ruts to Real — Where Personal Growth Meets Real Life"
            className="h-11 sm:h-12 w-auto object-contain shrink-0 mix-blend-multiply"
          />
          <span className="sr-only">{SITE_CONFIG.businessName}</span>
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#49365F] font-semibold'
                    : 'text-[#554864] hover:text-[#49365F]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#49365F]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 hover:bg-[#342546] transition-colors"
          >
            Book Discovery Call
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#49365F] border border-[#49365F]/20 hover:bg-[#EDE6F0] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden border-t border-[#49365F]/12 bg-[#F5F1E9] px-6 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`py-3 px-3 text-base font-medium border-b border-[#49365F]/8 transition-colors ${
                    active
                      ? 'bg-[#EDE6F0] text-[#49365F] font-semibold'
                      : 'text-[#261C33] hover:bg-[#EDE6F0]/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center px-5 py-3.5 bg-[#49365F] text-[#F5F1E9] text-xs font-semibold tracking-wider uppercase hover:bg-[#342546] transition-colors"
              >
                BOOK YOUR FREE DISCOVERY CALL
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
