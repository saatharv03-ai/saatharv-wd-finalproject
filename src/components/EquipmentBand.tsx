import { Phone } from 'lucide-react';
import { CLINIC_INFO, SAMPLE_PREP_STORAGE } from '../data/clinicData';

export function EquipmentBand() {
  const kpiCards = [
    {
      figure: '₹50–300',
      label: 'Blood & urine analyzer panels according to test',
    },
    {
      figure: '₹500–5,000',
      label: 'Histopathology & microscopy according to specimen',
    },
    {
      figure: '₹400',
      label: 'General dermatology consultation with Dr. Anand Saraswat',
    },
  ];

  return (
    <section
      id="equipment"
      className="relative overflow-hidden py-20 lg:py-24"
      style={{ background: 'var(--gradient-brand-1)' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-40 bg-wave-pattern"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white to-transparent"
      />

      <div className="relative z-10 max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-16 mb-14 lg:mb-16">
          <div className="flex-1 min-w-0">
            <h2 className="font-sora font-normal leading-tight text-content-display text-2xl lg:text-4xl text-balance">
              Sample prep, sterilization &amp; molecular precision
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:max-w-[560px] lg:self-center">
            <p className="font-sora font-light text-base leading-snug text-content-paragraph text-pretty">
              Every diagnostic report at Atharva Pathology Lab relies on calibrated specimen separation, biosafety containment, steam sterilization, PCR amplification, and temperature-controlled storage.
            </p>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 font-sora font-light text-base sm:text-lg px-6 py-3 shrink-0 w-full sm:w-auto btn-notch-hover border text-white whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              Desk: {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* 3 Stepped-Notch KPI Cards */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 lg:mb-14">
          {kpiCards.map((kpi) => (
            <div
              key={kpi.figure}
              className="clip-notch-top-right-sm relative flex-1 min-w-0 overflow-hidden backdrop-blur-sm bg-white flex flex-col p-6 md:p-7 lg:p-8 min-h-[170px] lg:min-h-[216px]"
            >
              <div
                aria-hidden="true"
                className="absolute -top-24 -left-24 w-[420px] h-[340px] rounded-full bg-white blur-[20px] pointer-events-none"
              />
              <p className="relative font-mono text-3xl md:text-4xl lg:text-[2.75rem] leading-none tracking-[-0.04em] text-brand-blue-800 tabular-nums">
                {kpi.figure}
              </p>
              <p className="relative mt-auto pt-6 font-sora font-light text-sm lg:text-base leading-snug text-content-paragraph">
                {kpi.label}
              </p>
            </div>
          ))}
        </div>

        {/* 6 Sample Prep, Sterilization & Storage Systems */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SAMPLE_PREP_STORAGE.map((eq, idx) => (
            <div
              key={eq.id}
              className="bg-white/90 backdrop-blur-sm border border-brand-blue-900/10 p-6 rounded-sm flex flex-col justify-between hover:bg-white transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-brand-blue-800 tabular-nums">
                    0{idx + 1}. Lab Infrastructure
                  </span>
                </div>
                <h3 className="font-sora font-medium text-lg text-content-display mb-2">
                  {eq.title}
                </h3>
                <p className="font-sans text-sm text-content-paragraph leading-relaxed">
                  {eq.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
