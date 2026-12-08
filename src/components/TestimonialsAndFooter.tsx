import { useEffect, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { WaveMeshCanvas } from './CanvasEffects';

const RATE_CARDS_DECK = [
  {
    badge: 'Atharva Pathology Lab',
    title: 'Blood & Urine Analyzers',
    price: '₹50 – ₹300',
    note: 'Hematology, Biochemistry, ELISA, Coagulometer, ESR & Urine',
  },
  {
    badge: 'Histopathology Suite',
    title: 'Biopsy & Microscopy',
    price: '₹500 – ₹5,000',
    note: 'Paraffin Tissue Processor + Multi-Head & Fluorescence Microscopy',
  },
  {
    badge: 'Surya Skin & Laser Clinic',
    title: 'Dermatology & Lasers',
    price: '₹400 / ₹1,000–₹5,000',
    note: 'General Derm ₹400 · Cosmetic ₹1,000–₹3,000 · Attached Pharmacy',
  },
];

export function CardDeckCtaSection() {
  const [frontIndex, setFrontIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setFrontIndex((prev) => (prev + 1) % RATE_CARDS_DECK.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 lg:py-12.5 bg-white">
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25">
        <div
          className="relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-6 px-7 sm:px-12 lg:px-16 py-12 lg:py-14 border border-[rgba(29,47,83,0.12)]"
          style={{
            background: 'var(--gradient-white-overlay), var(--gradient-signal-2), #D8EDFF',
          }}
        >
          {/* Left Copy + CTA */}
          <div className="relative z-10 flex flex-col gap-5 items-start w-full lg:w-auto">
            <h2 className="font-sora font-normal text-3xl lg:text-4xl text-content-display leading-tight max-w-md text-balance">
              Questions before your visit?
            </h2>
            <p className="font-sora font-light text-base sm:text-lg text-content-paragraph leading-snug max-w-sm">
              Reach both Atharva Pathology Lab and Surya Skin &amp; Laser Clinic through one number.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-1">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 font-sora font-light text-base sm:text-lg px-6 py-3 shrink-0 text-base-cta border border-base-cta bg-white/75 hover:bg-white transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                Call {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Shuffling Card Stack */}
          <div
            onClick={() => setFrontIndex((prev) => (prev + 1) % RATE_CARDS_DECK.length)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFrontIndex((prev) => (prev + 1) % RATE_CARDS_DECK.length);
              }
            }}
            aria-label="Cycle clinic rate summary cards"
            className="relative w-full sm:w-[360px] h-[270px] shrink-0 cursor-pointer select-none"
          >
            {RATE_CARDS_DECK.map((card, i) => {
              const offset = (i - frontIndex + RATE_CARDS_DECK.length) % RATE_CARDS_DECK.length;
              const translateY = offset * 14;
              const scale = 1 - offset * 0.045;
              const zIndex = RATE_CARDS_DECK.length - offset;
              const opacity = offset === 0 ? 1 : offset === 1 ? 0.88 : 0.72;

              return (
                <div
                  key={card.title}
                  className="absolute inset-x-0 top-0 bg-white border border-brand-blue-900/15 p-6 shadow-md transition-all duration-500 ease-out"
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    zIndex,
                    opacity,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs text-brand-blue-800">{card.badge}</span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      0{i + 1} / 03
                    </span>
                  </div>
                  <p className="font-sora text-lg font-medium text-content-display mb-2">
                    {card.title}
                  </p>
                  <p className="font-mono text-2xl font-semibold text-brand-blue-800 tabular-nums mb-3">
                    {card.price}
                  </p>
                  <p className="font-sans text-xs text-content-paragraph leading-relaxed">
                    {card.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BookingWaveCtaSection() {
  return (
    <section id="book-visit" className="py-12 lg:py-16 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'var(--gradient-brand-2)' }} />
      <WaveMeshCanvas className="absolute top-[20px] inset-x-0 bottom-0 w-full h-full block z-[1] pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white to-transparent"
      />

      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25 relative z-10">
        <div className="flex flex-col items-center gap-4 text-center py-16 lg:py-24">
          <h2 className="font-sora font-normal text-3xl lg:text-5xl leading-tight text-content-display max-w-3xl text-balance">
            Book your pathology test or skin consultation
          </h2>
          <p className="font-sora font-light text-base sm:text-lg leading-snug text-content-paragraph max-w-xl text-pretty">
            Single-point contact for Atharva Pathology Lab &amp; Surya Skin and Laser Clinic at {CLINIC_INFO.address}.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 font-sora font-light text-lg px-7 py-3.5 shrink-0 w-full sm:w-auto btn-notch-hover border text-white whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              Call {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-base-cta relative w-full pt-12 lg:pt-20 pb-8 lg:pb-10 text-white">
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Logos Column */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="font-sora text-lg font-medium text-white">
              Atharva Pathology Lab &amp; Surya Skin and Laser Clinic
            </p>
            <p className="font-sans text-sm text-slate-300 leading-relaxed max-w-md">
              Two specialized clinics operating as one unified diagnostic, dermatological, laser, and pharmacy center.
            </p>

            <div className="grid grid-cols-2 gap-3 max-w-md pt-1">
              <div className="bg-white/95 rounded-sm overflow-hidden border border-white/15 aspect-[16/9]">
                <img
                  src={CLINIC_INFO.pathologyLogo}
                  alt="Atharva Pathology Lab logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white/95 rounded-sm overflow-hidden border border-white/15 aspect-[16/9]">
                <img
                  src={CLINIC_INFO.skinLogo}
                  alt="Surya Skin and Laser Clinic logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Doctors & Credentials */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <p className="font-sora text-xs uppercase tracking-wider text-slate-400">
              Medical Leadership
            </p>
            <div>
              <p className="font-sora text-sm font-medium text-white">
                {CLINIC_INFO.doctors.pathology.doctorName}
              </p>
              <p className="font-mono text-xs text-brand-cyan-300 mt-0.5">
                {CLINIC_INFO.doctors.pathology.qualifications} · {CLINIC_INFO.doctors.pathology.regNo}
              </p>
              <p className="font-sans text-xs text-slate-300 mt-1">
                {CLINIC_INFO.doctors.pathology.clinicName}
              </p>
            </div>
            <div>
              <p className="font-sora text-sm font-medium text-white">
                {CLINIC_INFO.doctors.skin.doctorName}
              </p>
              <p className="font-mono text-xs text-brand-cyan-300 mt-0.5">
                {CLINIC_INFO.doctors.skin.qualifications}
              </p>
              <p className="font-sans text-xs text-slate-300 mt-1">
                {CLINIC_INFO.doctors.skin.clinicName} &amp; In-House Pharmacy
              </p>
            </div>
          </div>

          {/* Single-Point Contact & Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <p className="font-sora text-xs uppercase tracking-wider text-slate-400">
              Single-Point Contact
            </p>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-base font-medium text-white hover:text-brand-cyan-300 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-cyan-300" />
              {CLINIC_INFO.phoneDisplay}
            </a>
            <div className="flex items-start gap-2 text-xs font-sans text-slate-300 leading-relaxed">
              <MapPin className="w-4 h-4 text-brand-cyan-300 shrink-0 mt-0.5" />
              <span>{CLINIC_INFO.address}</span>
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-2 text-xs font-sora text-slate-300">
              <a href="#rate-finder" className="hover:text-white">
                Test &amp; Fee Lookup
              </a>
              <a href="#capabilities" className="hover:text-white">
                Pathology
              </a>
              <a href="#equipment" className="hover:text-white">
                Equipment
              </a>
              <a href="#clinics" className="hover:text-white">
                Skin &amp; Laser
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-slate-400">
          <p>
            © {new Date().getFullYear()} Atharva Pathology Lab &amp; Surya Skin and Laser Clinic
          </p>
          <p>Saraswat Chowk, Avadhutwadi, Yavatmal - 445 001</p>
        </div>
      </div>
    </footer>
  );
}
