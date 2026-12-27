import {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {CENTRE_INFO, NAV_ITEMS} from '../data/centreData';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(`#${id}`);
            }
          });
        },
        {rootMargin: '-35% 0px -55% 0px', threshold: 0},
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const solidHeader = scrolled || menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E4E9F2] shadow-[0_6px_28px_-14px_rgba(14,21,37,0.16)]'
          : 'bg-gradient-to-b from-[#0E1525]/70 via-[#0E1525]/30 to-transparent border-b border-white/10'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 lg:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          aria-label={`${CENTRE_INFO.doctorName} – Home`}
          className={`font-display font-extrabold tracking-[0.06em] text-[15px] sm:text-[16px] lg:text-[17px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4] rounded-sm ${
            solidHeader ? 'text-[#0E1525]' : 'text-white'
          }`}
        >
          {CENTRE_INFO.doctorNameUpper}
        </a>

        {/* Zone 2: Horizontal desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 shrink-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                data-active={isActive}
                className={`nav-link-underline text-[12.5px] xl:text-[13px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4] rounded-sm ${
                  solidHeader
                    ? isActive
                      ? 'text-[#0067F4]'
                      : 'text-[#2C3649] hover:text-[#0067F4]'
                    : isActive
                      ? 'text-white'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.02em] rounded-md whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4] focus-visible:ring-offset-2 ${
              solidHeader
                ? 'bg-[#0067F4] text-white hover:bg-[#0050C2] shadow-[0_8px_20px_-10px_rgba(0,103,244,0.65)]'
                : 'bg-white text-[#0E1525] hover:bg-[#EEF5FF] hover:text-[#0050C2]'
            }`}
          >
            Book a Consultation
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4] ${
              solidHeader
                ? 'text-[#0E1525] hover:bg-[#F5F7FB]'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white border-t border-[#E4E9F2] transition-all duration-300 ease-out overflow-y-auto ${
          menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
        style={{height: 'calc(100dvh - 4rem)'}}
      >
        <div className="px-5 py-7 flex flex-col min-h-full justify-between">
          <div>
            <p className="font-bengali text-sm font-medium text-[#0067F4] mb-1">
              {CENTRE_INFO.bengaliName}
            </p>
            <p className="text-xs text-[#6C778A] leading-relaxed mb-6 pb-5 border-b border-[#E4E9F2]">
              {CENTRE_INFO.centreName}
            </p>

            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`py-3.5 text-base font-display font-semibold border-b border-[#E4E9F2]/70 transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-[#0067F4]'
                        : 'text-[#161C29] hover:text-[#0067F4]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#0067F4]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-8 space-y-3">
            <a
              href="#contact"
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-md bg-[#0067F4] text-white text-sm font-semibold hover:bg-[#0050C2] transition-colors"
            >
              Book a Consultation
            </a>
            <a
              href={CENTRE_INFO.phoneHref}
              onClick={handleNavClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#E4E9F2] text-[#0E1525] text-sm font-semibold hover:bg-[#F5F7FB] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0067F4]" />
              <span>Call {CENTRE_INFO.phoneDisplay}</span>
            </a>
            <p className="text-center text-xs text-[#6C778A] pt-1">
              {CENTRE_INFO.shortAddress}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
