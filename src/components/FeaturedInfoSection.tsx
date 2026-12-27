import {ArrowRight, Clock, MapPin, Phone} from 'lucide-react';
import {ASSETS, CENTRE_INFO} from '../data/centreData';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

export function FeaturedInfoSection() {
  return (
    <section
      id="wellness"
      aria-labelledby="featured-info-heading"
      className="bg-white"
    >
      {/* Section Lead Header */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-32 pb-12 lg:pb-16">
        <Reveal className="max-w-[680px]">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0067F4] mb-3">
            Centre Highlights
          </p>
          <h2
            id="featured-info-heading"
            className="font-display font-bold text-[#161C29] tracking-[-0.025em] leading-[1.14]"
            style={{fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)'}}
          >
            Healthcare With a Focus on Wellbeing
          </h2>
        </Reveal>
      </div>

      {/* Feature 1: Liver Care (Image Left / Text Right on White) */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#F5F7FB]">
              <SafeImage
                src={ASSETS.careLiver}
                alt="Minimalist morning daylight still-life representing liver health balance"
                fallbackLabel="Liver Care"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6 lg:pl-6">
            <p className="font-display text-sm font-bold text-[#0067F4] tabular-nums">
              01. Liver Care
            </p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#161C29] tracking-[-0.02em] leading-[1.2]">
              A dedicated focus on liver health awareness and consultation
            </h3>
            <p className="mt-4 text-[15.5px] text-[#4D586B] leading-[1.7] max-w-[50ch]">
              The centre carries a clear liver care identity as part of its core
              name. Visitors seeking information or consultation enquiries
              related to liver health can reach the centre directly by phone.
            </p>
            <a
              href={CENTRE_INFO.phoneHref}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0067F4] hover:text-[#0050C2] transition-colors"
            >
              <span>Call {CENTRE_INFO.phoneDisplay} for enquiries</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </div>

      {/* Feature 2: Internal Medicine (Text Left / Image Right on Soft Mist) */}
      <div className="bg-[#F5F7FB] border-y border-[#E4E9F2] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal
              delay={80}
              className="lg:col-span-6 order-2 lg:order-1 lg:pr-6"
            >
              <p className="font-display text-sm font-bold text-[#0067F4] tabular-nums">
                02. Internal Medicine
              </p>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#161C29] tracking-[-0.02em] leading-[1.2]">
                Connecting patients with internal medicine enquiries
              </h3>
              <p className="mt-4 text-[15.5px] text-[#4D586B] leading-[1.7] max-w-[50ch]">
                Alongside liver care, internal medicine forms a foundational
                pillar of Dr. Koelina Sil&apos;s centre in Mukundapur. Contact
                the centre ahead of your visit to confirm doctor availability
                and consultation timings.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0067F4] hover:text-[#0050C2] transition-colors"
              >
                <span>Go to contact details</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </Reveal>
            <Reveal className="lg:col-span-6 order-1 lg:order-2">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-white">
                <SafeImage
                  src={ASSETS.careInternal}
                  alt="Consultation desk with stethoscope and notebook in serene morning light"
                  fallbackLabel="Internal Medicine"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Feature 3: Wellness (Editorial Left / Architectural Framed Visual Right) */}
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-sm font-bold text-[#0067F4] tabular-nums">
              03. Wellness
            </p>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#161C29] tracking-[-0.02em] leading-[1.2]">
              A thoughtful orientation toward everyday wellbeing
            </h3>
            <p className="mt-4 text-[15.5px] text-[#4D586B] leading-[1.7]">
              Wellbeing sits naturally alongside liver care and internal
              medicine in the centre&apos;s identity—welcoming visitors looking
              to stay proactive about consultation enquiries in Kolkata.
            </p>
            <div className="mt-7 pt-6 border-t border-[#E4E9F2] space-y-2.5 text-sm text-[#3B465B]">
              <p className="flex items-center gap-2.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#0067F4] shrink-0"
                  aria-hidden="true"
                />
                <span>Calm, patient-centred communication approach</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#0067F4] shrink-0"
                  aria-hidden="true"
                />
                <span>Direct phone line for consultation scheduling enquiries</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="relative rounded-lg overflow-hidden bg-[#EEF5FF] p-5 sm:p-8 border border-[#DCE7F7]">
              <div className="aspect-[16/10] rounded-md overflow-hidden bg-white shadow-[0_20px_44px_-24px_rgba(14,21,37,0.2)]">
                <SafeImage
                  src={ASSETS.heroWellness}
                  alt="Sunlit wellness pavilion interior overlooking serene green garden"
                  fallbackLabel="Wellness"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4D586B]">
                <span className="font-bengali text-sm font-medium text-[#161C29]">
                  {CENTRE_INFO.bengaliCentreName}
                </span>
                <span>Illustrative wellness environment</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Feature 4: Convenient Location (Signature Deep Obsidian BeTheme Band) */}
      <div className="bg-[#0E1525] text-white py-20 lg:py-28 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full bg-[#0067F4]/18 blur-[120px] pointer-events-none"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-7">
              <p className="font-display text-sm font-bold text-[#7AB3FF] tabular-nums">
                04. Convenient Location
              </p>
              <h3
                className="mt-3 font-display font-bold text-white tracking-[-0.025em] leading-[1.15]"
                style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
              >
                Located in Nitai Nagar, Mukundapur, Kolkata
              </h3>
              <p className="mt-4 text-[15.5px] text-white/78 leading-[1.7] max-w-[54ch]">
                Easily referenced on Purbalok Main Rd using the street address
                or Google Plus Code below. Please call before visiting to
                confirm consultation timings.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={CENTRE_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0067F4] text-white text-sm font-semibold hover:bg-[#0050C2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-white/25 text-white text-sm font-semibold hover:bg-white hover:text-[#0E1525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone className="w-4 h-4" />
                  <span>{CENTRE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <div className="rounded-lg bg-white/[0.06] border border-white/12 p-7 sm:p-8 space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#7AB3FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/60">
                      Street Address
                    </p>
                    <p className="mt-1 text-sm sm:text-[15px] text-white leading-relaxed">
                      {CENTRE_INFO.address}
                    </p>
                    <p className="mt-2 text-xs text-[#A8CBFF] tabular-nums">
                      Plus Code: {CENTRE_INFO.plusCode}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-white/12" aria-hidden="true" />

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#7AB3FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/60">
                      Listed Opening Information
                    </p>
                    <p className="mt-1 text-sm sm:text-[15px] text-white font-medium">
                      {CENTRE_INFO.listedOpening}
                    </p>
                    <p className="mt-1 text-xs text-white/70 leading-relaxed">
                      {CENTRE_INFO.openingNote}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
