import {Navigation, Phone} from 'lucide-react';
import {ASSETS, CENTRE_INFO} from '../data/centreData';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

export function CtaBanner() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#0E1525] py-20 sm:py-24 lg:py-28"
    >
      {/* Background Architectural Layer */}
      <div className="absolute inset-0">
        <SafeImage
          src={ASSETS.heroClinic}
          alt=""
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1525]/92 via-[#0F1F3D]/86 to-[#0050C2]/78" />
      </div>

      {/* Subtle ambient highlight */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[640px] h-[240px] rounded-full bg-[#38BDF8]/15 blur-[110px] pointer-events-none"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
        <Reveal className="max-w-[760px] mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A8CBFF] mb-4">
            {CENTRE_INFO.doctorName} · Mukundapur, Kolkata
          </p>
          <h2
            id="cta-heading"
            className="font-display font-bold text-white tracking-[-0.025em] leading-[1.12]"
            style={{fontSize: 'clamp(2rem, 4vw, 3.25rem)'}}
          >
            Take a Step Towards Better Health
          </h2>
          <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-[58ch] mx-auto">
            Connect with Dr. Koelina Sil&apos;s Liver Care &amp; Internal
            Medicine &amp; Wellness Centre for consultation-related enquiries.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={CENTRE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-md bg-white text-[#0E1525] text-sm font-semibold hover:bg-[#EEF5FF] hover:text-[#0050C2] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 text-[#0067F4]" />
              <span>Call the Centre</span>
            </a>

            <a
              href={CENTRE_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md border border-white/35 bg-white/10 backdrop-blur-sm text-white text-sm font-semibold hover:bg-white hover:text-[#0E1525] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
