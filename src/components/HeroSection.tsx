import { ArrowRight, Phone } from 'lucide-react';
import { CLINIC_INFO, MARQUEE_SPECIALTIES } from '../data/clinicData';
import { HeroGridCanvas } from './CanvasEffects';

export function HeroSection() {
  const repeatedMarquee = [...MARQUEE_SPECIALTIES, ...MARQUEE_SPECIALTIES];

  return (
    <section
      id="home-hero"
      className="relative flex flex-col justify-start md:justify-center -mt-[var(--height-nav-total)] pt-[var(--height-nav-total)] md:min-h-[680px] lg:h-[calc(100vh)] md:max-h-[60rem] overflow-hidden bg-white"
    >
      {/* Interactive Geometric Grid Canvas */}
      <HeroGridCanvas />

      {/* Main Hero Copy Container */}
      <div className="w-full max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25 relative z-10">
        <div className="py-12 md:py-16 lg:pb-24">
          <div className="max-w-[740px]">
            {/* Unboxed clinical metadata line */}
            <p className="font-mono text-xs sm:text-sm text-content-paragraph/80 mb-4 tracking-tight">
              Saraswat Chowk, Avadhutwadi, Yavatmal · Unified Pathology &amp; Dermatology Center
            </p>

            <h1 className="font-sora font-normal text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.15] text-content-display mb-5 md:mb-6 text-balance">
              Pathology precision.
              <br className="hidden md:block" />{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'var(--gradient-text-hero)' }}
              >
                Specialized skin &amp; laser care.
              </span>
            </h1>

            <p className="font-sora font-light text-pretty text-base md:text-lg leading-snug text-content-paragraph mb-8 md:mb-10 max-w-2xl">
              Atharva Pathology Lab and Surya Skin &amp; Laser Clinic operate together as one integrated center—combining automated diagnostics, histopathology, clinical dermatology, lasers, and an attached pharmacy.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#rate-finder"
                className="inline-flex items-center justify-center gap-2 font-sora font-light text-base sm:text-lg px-6 py-3 shrink-0 btn-notch-hover border text-white whitespace-nowrap"
              >
                Explore Tests &amp; Fees
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 font-sora font-light text-base sm:text-lg px-6 py-3 shrink-0 text-base-cta border border-base-cta/30 bg-white/80 hover:bg-brand-blue-50 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-brand-blue-700" />
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Pinned Trust & Specialties Marquee Strip */}
      <div className="md:absolute md:bottom-0 md:left-0 md:right-0 z-10 mt-4 md:mt-0">
        <div className="w-full py-5 bg-brand-blue-600/[0.11] border-t border-brand-blue-900/10 backdrop-blur-sm">
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
            <p className="font-sora text-sm md:text-base leading-snug text-content-display shrink-0">
              Led by{' '}
              <span
                className="font-semibold bg-clip-text text-transparent"
                style={{ backgroundImage: 'var(--gradient-text-hero)' }}
              >
                Dr. Trupti Saraswat &amp; Dr. Anand Saraswat
              </span>
            </p>

            <div className="flex-1 min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="flex w-max items-center gap-8 animate-marquee">
                {repeatedMarquee.map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="font-sora text-sm font-medium text-content-display/75 whitespace-nowrap flex items-center gap-8"
                  >
                    <span>{item}</span>
                    <span aria-hidden="true" className="text-brand-blue-700/40">
                      ·
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
