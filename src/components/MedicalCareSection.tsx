import {ArrowUpRight, HeartPulse, ShieldPlus, Sparkles} from 'lucide-react';
import {CARE_CATEGORIES} from '../data/centreData';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

const CATEGORY_ICONS = {
  'liver-care': ShieldPlus,
  'internal-medicine': HeartPulse,
  wellness: Sparkles,
} as const;

export function MedicalCareSection() {
  const [featured, second, third] = CARE_CATEGORIES;

  return (
    <section
      id="medical-care"
      aria-labelledby="medical-care-heading"
      className="py-20 sm:py-24 lg:py-32 bg-[#F5F7FB] border-y border-[#E4E9F2]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-[620px]">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0067F4] mb-3">
              Focus Areas
            </p>
            <h2
              id="medical-care-heading"
              className="font-display font-bold text-[#161C29] tracking-[-0.025em] leading-[1.14]"
              style={{fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)'}}
            >
              Medical Care &amp; Wellness
            </h2>
          </div>
          <p className="text-[15px] text-[#4D586B] leading-relaxed max-w-[44ch]">
            Organized around the centre&apos;s three stated areas of identity.
            Please call ahead for any consultation-related enquiries.
          </p>
        </Reveal>

        {/* Asymmetric BeTheme Classic Showcase Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Primary Showcase Card */}
          <Reveal className="lg:col-span-7 flex">
            <a
              href={featured.href}
              className="group relative flex flex-col w-full rounded-lg overflow-hidden bg-white border border-[#E4E9F2] transition-all duration-300 hover:shadow-[0_24px_48px_-22px_rgba(14,21,37,0.18)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
            >
              <div className="aspect-[16/10] lg:aspect-[16/10.5] w-full overflow-hidden bg-[#E9EFF7]">
                <SafeImage
                  src={featured.image}
                  alt={featured.imageAlt}
                  fallbackLabel={featured.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      {(() => {
                        const Icon = CATEGORY_ICONS['liver-care'];
                        return (
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#EEF5FF] text-[#0067F4]">
                            <Icon className="w-5 h-5" strokeWidth={1.75} />
                          </span>
                        );
                      })()}
                      <span className="text-xs font-semibold text-[#6C778A] tabular-nums">
                        {featured.index}
                      </span>
                      <span aria-hidden="true" className="text-[#CBD5E1]">
                        ·
                      </span>
                      <span className="font-bengali text-sm text-[#4D586B]">
                        {featured.bengaliLabel}
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#6C778A] group-hover:text-[#0067F4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#161C29] tracking-[-0.02em] group-hover:text-[#0067F4] transition-colors">
                    {featured.title}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] text-[#4D586B] leading-relaxed max-w-[48ch]">
                    {featured.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E4E9F2] flex items-center justify-between text-sm font-semibold text-[#0067F4]">
                  <span>Enquire About Consultation</span>
                </div>
              </div>
            </a>
          </Reveal>

          {/* Two Stacked Secondary Showcase Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {[second, third].map((item, idx) => {
              const Icon =
                CATEGORY_ICONS[item.id as keyof typeof CATEGORY_ICONS] ??
                HeartPulse;
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 100 + 80}
                  className="flex-1 flex"
                >
                  <a
                    href={item.href}
                    className="group flex flex-col sm:flex-row lg:flex-col w-full rounded-lg overflow-hidden bg-white border border-[#E4E9F2] transition-all duration-300 hover:shadow-[0_20px_42px_-20px_rgba(14,21,37,0.16)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067F4]"
                  >
                    <div className="sm:w-[42%] lg:w-full aspect-[16/10] sm:aspect-auto lg:aspect-[16/7.8] overflow-hidden bg-[#E9EFF7] shrink-0">
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-3">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#EEF5FF] text-[#0067F4]">
                              <Icon className="w-4 h-4" strokeWidth={1.75} />
                            </span>
                            <span className="text-xs font-semibold text-[#6C778A] tabular-nums">
                              {item.index}
                            </span>
                            <span aria-hidden="true" className="text-[#CBD5E1]">
                              ·
                            </span>
                            <span className="font-bengali text-xs text-[#4D586B]">
                              {item.bengaliLabel}
                            </span>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#6C778A] group-hover:text-[#0067F4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>

                        <h3 className="font-display text-xl font-bold text-[#161C29] tracking-[-0.015em] group-hover:text-[#0067F4] transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#4D586B] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
