import {WHY_CHOOSE_ITEMS} from '../data/centreData';
import {Reveal} from './Reveal';

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="py-20 sm:py-24 lg:py-32 bg-white border-b border-[#E4E9F2]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[680px] mb-12 lg:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0067F4] mb-3">
            At a Glance
          </p>
          <h2
            id="why-choose-heading"
            className="font-display font-bold text-[#161C29] tracking-[-0.025em] leading-[1.14]"
            style={{fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)'}}
          >
            Your Healthcare Journey Deserves Attention
          </h2>
        </Reveal>

        {/* Clean Hairline-Divided Editorial Matrix (zero heavy repetitive box shadows) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E4E9F2]">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 60}
              className="border-r border-b border-[#E4E9F2] p-7 sm:p-8 lg:p-9 bg-white hover:bg-[#F8FAFD] transition-colors duration-200"
            >
              <span className="font-display text-sm font-bold text-[#0067F4] tabular-nums">
                {item.index}
              </span>
              <h3 className="mt-4 font-display text-lg sm:text-[19px] font-bold text-[#161C29] tracking-[-0.015em] leading-[1.3]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-[#4D586B] leading-[1.65]">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
