import {ArrowRight, Phone} from 'lucide-react';
import {ASSETS, CENTRE_INFO} from '../data/centreData';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 lg:py-32 bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Layered Editorial Image Composition */}
          <Reveal className="lg:col-span-6 relative">
            <div className="relative">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#F5F7FB]">
                <SafeImage
                  src={ASSETS.aboutEditorial}
                  alt="Calm modern consultation suite interior with natural morning light and minimalist desk (illustrative healthcare photography)"
                  fallbackLabel={CENTRE_INFO.doctorName}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>

              {/* Offset Secondary Detail Frame inspired by BeTheme Classic */}
              <div className="hidden sm:block absolute -bottom-8 -right-6 w-[44%] max-w-[240px] rounded-lg overflow-hidden border-[6px] border-white shadow-[0_24px_50px_-18px_rgba(14,21,37,0.22)] bg-[#F5F7FB]">
                <div className="aspect-[4/3]">
                  <SafeImage
                    src={ASSETS.careInternal}
                    alt="Minimalist stethoscope and open consultation notebook in natural window light (illustrative healthcare photography)"
                    fallbackLabel="Internal Medicine"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 sm:mt-12 text-xs text-[#6C778A]">
              Illustrative healthcare environment photography.
            </p>
          </Reveal>

          {/* Editorial Content Column */}
          <Reveal delay={120} className="lg:col-span-6 lg:pl-4">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0067F4] mb-3">
              About the Centre
            </p>

            <h2
              id="about-heading"
              className="font-display font-bold text-[#161C29] tracking-[-0.025em] leading-[1.14]"
              style={{fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)'}}
            >
              Welcome to Dr. Koelina Sil&apos;s Centre
            </h2>

            <p className="mt-3 font-display text-lg sm:text-xl font-medium text-[#3B465B]">
              Liver Care, Internal Medicine &amp; Wellness
            </p>

            <p className="mt-2 font-bengali text-base text-[#0067F4]/90">
              {CENTRE_INFO.bengaliCentreName}
            </p>

            <div className="w-12 h-[2px] bg-[#0067F4] my-6" aria-hidden="true" />

            <div className="space-y-4 text-[15.5px] sm:text-base text-[#4D586B] leading-[1.7] max-w-[56ch]">
              <p>
                Dr. Koelina Sil&apos;s Liver Care &amp; Internal Medicine &amp;
                Wellness Centre is located in Mukundapur, Kolkata. The centre
                brings together a healthcare-focused identity with an emphasis
                on liver care, internal medicine, and wellness.
              </p>
              <p>
                Explore the centre&apos;s information, find its location, and
                connect directly for consultation-related enquiries.
              </p>
            </div>

            {/* Clean unboxed metadata strip */}
            <div className="mt-8 pt-6 border-t border-[#E4E9F2] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6C778A]">
                  Centre Location
                </p>
                <p className="mt-1 text-[#161C29] font-medium">
                  Nitai Nagar, Mukundapur, Kolkata
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6C778A]">
                  Enquiry Phone
                </p>
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="mt-1 inline-flex items-center gap-1.5 text-[#161C29] font-semibold hover:text-[#0067F4] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0067F4]" />
                  <span>{CENTRE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0E1525] text-white text-sm font-semibold hover:bg-[#0067F4] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
              >
                <span>Contact the Centre</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={CENTRE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#161C29] hover:text-[#0067F4] transition-colors"
              >
                <span>View on Google Maps</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
