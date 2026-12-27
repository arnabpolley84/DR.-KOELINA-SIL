import {ArrowUp, Navigation, Phone} from 'lucide-react';
import {CENTRE_INFO, NAV_ITEMS} from '../data/centreData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#0B111E] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Branding Column */}
          <div className="sm:col-span-2 lg:col-span-5">
            <a
              href="#home"
              className="inline-block font-display text-lg font-extrabold tracking-[0.06em] text-white hover:text-[#7AB3FF] transition-colors"
            >
              {CENTRE_INFO.doctorNameUpper}
            </a>
            <p className="mt-2.5 text-sm font-medium uppercase tracking-[0.06em] text-white/75 leading-relaxed max-w-[36ch]">
              {CENTRE_INFO.centreName}
            </p>
            <p className="mt-2 font-bengali text-base text-[#7AB3FF]">
              {CENTRE_INFO.bengaliName}
            </p>
            <p className="mt-1 font-bengali text-sm text-white/60">
              {CENTRE_INFO.bengaliCentreName}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/55 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address Column */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/55 mb-4">
              Contact &amp; Location
            </h3>

            <div>
              <p className="text-xs text-white/55">Telephone</p>
              <a
                href={CENTRE_INFO.phoneHref}
                className="mt-1 inline-flex items-center gap-2 text-base font-bold text-white hover:text-[#7AB3FF] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0067F4]" />
                <span>{CENTRE_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div>
              <p className="text-xs text-white/55">Address</p>
              <p className="mt-1 text-sm text-white/80 leading-relaxed max-w-[38ch]">
                {CENTRE_INFO.shortAddress}.
              </p>
              <p className="mt-1 text-xs text-white/55 tabular-nums">
                Plus Code: {CENTRE_INFO.plusCode}
              </p>
            </div>

            <div className="pt-1">
              <a
                href={CENTRE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#7AB3FF] hover:text-white transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-xs text-white/60">
              &copy; {new Date().getFullYear()} {CENTRE_INFO.doctorName} –{' '}
              {CENTRE_INFO.centreName}.
            </p>
            <p className="mt-1 text-[11px] text-white/45">
              Listed opening information: {CENTRE_INFO.listedOpening}. Please
              call ahead to confirm doctor availability.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/15 text-xs font-semibold text-white/85 hover:bg-white hover:text-[#0E1525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
