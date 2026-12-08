import { useState } from 'react';
import {
  BLOOD_ANALYZERS,
  CLINIC_INFO,
  HISTOPATHOLOGY_ITEMS,
  SKIN_SERVICES,
} from '../data/clinicData';

type PillarKey = 'blood' | 'microscopy' | 'dermatology';

interface PillarTab {
  key: PillarKey;
  label: string;
  accentBarClass: string;
}

const PILLAR_TABS: PillarTab[] = [
  {
    key: 'blood',
    label: 'Automated Blood Analyzers (₹50–₹300)',
    accentBarClass: 'bg-brand-blue-500',
  },
  {
    key: 'microscopy',
    label: 'Histopathology & Lab Prep (₹500–₹5,000)',
    accentBarClass: 'bg-brand-purple-500',
  },
  {
    key: 'dermatology',
    label: 'Skin, Lasers & Pharmacy (₹400–₹5,000)',
    accentBarClass: 'bg-brand-green-500',
  },
];

export function CreamTabbedShowcase() {
  const [selected, setSelected] = useState<PillarKey>('blood');

  return (
    <section id="clinic-showcase" className="py-12 lg:py-16 bg-base-cream">
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center gap-3 lg:gap-4 max-w-3xl mx-auto text-pretty mb-12 lg:mb-16">
          <h2 className="font-sora font-normal leading-tight text-content-display text-2xl lg:text-4xl text-balance">
            One clinical roof.
            <br />
            Complete diagnostic &amp; skin care.
          </h2>
          <p className="font-sora font-light text-base leading-snug text-content-paragraph">
            Because Atharva Pathology Lab and Surya Skin &amp; Laser Clinic operate as one entity, blood tests, skin biopsies, specialist consultations, and prescriptions happen in a single coordinated visit.
          </p>
        </div>

        {/* Overlapping Tabbed Illustration Architecture from Serif Health Section 7 */}
        <div className="w-full flex flex-col">
          {/* Tab row: mobile first (order-1), desktop overlapping panel bottom (lg:order-2 lg:-mt-12) */}
          <div className="order-1 lg:order-2 relative lg:-mt-12 clip-notch-top-right flex flex-col lg:flex-row z-20 border border-brand-blue-900/10 lg:mx-8 shadow-sm">
            {PILLAR_TABS.map((tab) => {
              const isSelected = selected === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSelected(tab.key)}
                  aria-selected={isSelected}
                  className={`flex-1 text-left p-5 lg:p-7 relative transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-blue-700 ${
                    isSelected
                      ? 'bg-white'
                      : 'bg-stone-100/90 hover:bg-stone-100 text-content-paragraph'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-0.5 transition-opacity duration-200 ${tab.accentBarClass} ${
                      isSelected ? 'opacity-100' : 'opacity-20'
                    }`}
                  />
                  <span className="font-sora font-normal text-base lg:text-lg leading-tight text-content-display block">
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Illustration / Interactive Content Stage */}
          <div
            className="order-2 lg:order-1 relative overflow-hidden p-6 md:p-10 lg:p-14 lg:pb-24 border border-brand-blue-900/10"
            style={{
              background:
                selected === 'blood'
                  ? 'linear-gradient(199deg, #eef7ff 0%, #d8edff 65%, #badfff 100%)'
                  : selected === 'microscopy'
                    ? 'linear-gradient(199deg, #faf5fe 0%, #f5eafd 60%, #d8edff 100%)'
                    : 'linear-gradient(199deg, #f9ffe6 0%, #eef7ff 65%, #d8edff 100%)',
            }}
          >
            {selected === 'blood' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs text-brand-blue-800 mb-2">
                    {CLINIC_INFO.doctors.pathology.clinicName} · {CLINIC_INFO.doctors.pathology.doctorName}
                  </p>
                  <h3 className="font-sora text-2xl lg:text-3xl font-normal text-content-display mb-3">
                    6 Automated Blood &amp; Urine Analyzers
                  </h3>
                  <p className="font-sans text-sm text-content-paragraph leading-relaxed mb-4">
                    Routine blood counts, metabolic panels, hormone assays, coagulation checks, ESR, and urine sediment tests priced transparently between <strong className="font-mono text-brand-blue-900">₹50 and ₹300</strong> according to test.
                  </p>
                  <p className="font-mono text-xs text-slate-500">
                    {CLINIC_INFO.doctors.pathology.qualifications} · {CLINIC_INFO.doctors.pathology.regNo}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BLOOD_ANALYZERS.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white/95 border border-brand-blue-900/10 p-4 rounded-sm"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="font-sora text-sm font-semibold text-content-display">
                          {item.title}
                        </h4>
                        <span className="font-mono text-xs text-brand-blue-800 tabular-nums shrink-0">
                          {item.feeRange}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-content-paragraph leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selected === 'microscopy' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs text-brand-purple-700 mb-2">
                    Histopathology &amp; Molecular Lab · ₹500 – ₹5,000
                  </p>
                  <h3 className="font-sora text-2xl lg:text-3xl font-normal text-content-display mb-3">
                    Tissue Processing, Microscopy &amp; PCR
                  </h3>
                  <p className="font-sans text-sm text-content-paragraph leading-relaxed mb-4">
                    Surgical biopsies and skin specimens undergo automated paraffin wax processing and examination across light, binocular, fluorescence, and multi-head microscopes, supported by PCR amplification and laminar biosafety containment.
                  </p>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-3">
                  {HISTOPATHOLOGY_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white/95 border border-brand-purple-500/20 p-5 rounded-sm"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h4 className="font-sora text-base font-semibold text-content-display">
                          {item.title}
                        </h4>
                        <span className="font-mono text-sm font-semibold text-brand-purple-800 tabular-nums">
                          {item.feeRange}
                        </span>
                      </div>
                      <p className="font-sans text-sm text-content-paragraph leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selected === 'dermatology' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs text-brand-green-800 mb-2">
                    {CLINIC_INFO.doctors.skin.clinicName} · {CLINIC_INFO.doctors.skin.doctorName}
                  </p>
                  <h3 className="font-sora text-2xl lg:text-3xl font-normal text-content-display mb-3">
                    Dermatology, Lasers &amp; In-House Pharmacy
                  </h3>
                  <p className="font-sans text-sm text-content-paragraph leading-relaxed mb-4">
                    Comprehensive care for skin, hair, and nail disorders by Dr. Anand Saraswat [MBBS, MD (Skin)]—including medical lasers, cosmetic dermatology, surgical procedures, and direct prescription dispensing at our attached pharmacy.
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKIN_SERVICES.map((srv) => (
                    <div
                      key={srv.id}
                      className="bg-white/95 border border-brand-blue-900/10 p-4 rounded-sm"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="font-sora text-sm font-semibold text-content-display">
                          {srv.number}. {srv.title}
                        </h4>
                        <span className="font-mono text-xs font-semibold text-brand-blue-800 tabular-nums shrink-0">
                          {srv.fee}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-content-paragraph leading-relaxed">
                        {srv.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
