import { useState } from 'react';
import {
  BLOOD_ANALYZERS,
  HISTOPATHOLOGY_ITEMS,
  SKIN_SERVICES,
} from '../data/clinicData';

type LevelTab = 'blood' | 'histopath' | 'skin';

interface TabConfig {
  id: LevelTab;
  title: string;
  subtitle: string;
  feeHeadline: string;
  doctorLine: string;
  glowColor: string;
}

const TABS: TabConfig[] = [
  {
    id: 'blood',
    title: 'Blood & Urine Analyzers',
    subtitle: 'Automated hematology, biochemistry, ELISA, coagulation, ESR, and urine checks',
    feeHeadline: '₹50 – ₹300',
    doctorLine: 'Atharva Pathology Lab · Dr. Trupti Saraswat [MBBS, DPB (Mumbai)]',
    glowColor: '#BADFFF',
  },
  {
    id: 'histopath',
    title: 'Histopathology & Microscopy',
    subtitle: 'Paraffin wax tissue processing and light, binocular, fluorescence & multi-head microscopy',
    feeHeadline: '₹500 – ₹5,000',
    doctorLine: 'Specimen-based pathology · Regd. No. 2000/02/0938',
    glowColor: '#DEB1F6',
  },
  {
    id: 'skin',
    title: 'Skin, Hair, Nail & Lasers',
    subtitle: 'Clinical dermatology, lasers, cosmetic & dermato-surgical procedures with attached pharmacy',
    feeHeadline: '₹400 – ₹5,000',
    doctorLine: 'Surya Skin & Laser Clinic · Dr. Anand Saraswat [MBBS, MD (Skin)]',
    glowColor: '#CCF5FF',
  },
];

function TabPanelContent({ tab }: { tab: LevelTab }) {
  if (tab === 'blood') {
    return (
      <div className="w-full bg-white rounded-xl border border-brand-blue-900/10 p-5 md:p-7 shadow-sm">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
          <div>
            <p className="font-sora text-lg font-medium text-content-display">
              Automated Blood &amp; Urine Analyzers
            </p>
            <p className="font-sans text-xs text-content-paragraph mt-0.5">
              Pricing varies by specific panel requested
            </p>
          </div>
          <span className="font-mono text-xl font-semibold text-brand-blue-800 tabular-nums">
            ₹50 – ₹300
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BLOOD_ANALYZERS.map((item, idx) => (
            <div
              key={item.id}
              className="p-4 bg-slate-50/75 border border-slate-200/80 rounded-lg hover:border-brand-blue-400 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-mono text-xs text-brand-blue-700 tabular-nums">
                  0{idx + 1}
                </span>
                <span className="font-mono text-xs font-medium text-content-display tabular-nums">
                  {item.feeRange}
                </span>
              </div>
              <h4 className="font-sora text-sm font-semibold text-content-display mb-1">
                {item.title}
              </h4>
              <p className="font-sans text-xs text-content-paragraph leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'histopath') {
    return (
      <div className="w-full bg-white rounded-xl border border-brand-blue-900/10 p-5 md:p-7 shadow-sm">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
          <div>
            <p className="font-sora text-lg font-medium text-content-display">
              Histopathology &amp; Microscopy Suite
            </p>
            <p className="font-sans text-xs text-content-paragraph mt-0.5">
              Fee determined according to tissue specimen complexity
            </p>
          </div>
          <span className="font-mono text-xl font-semibold text-brand-blue-800 tabular-nums">
            ₹500 – ₹5,000
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {HISTOPATHOLOGY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className="p-5 bg-slate-50/75 border border-slate-200/80 rounded-lg"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs text-brand-purple-700 tabular-nums">
                  0{idx + 1}. Histopathology System
                </span>
                <span className="font-mono text-sm font-semibold text-brand-blue-800 tabular-nums">
                  {item.feeRange}
                </span>
              </div>
              <h4 className="font-sora text-base font-semibold text-content-display mb-1.5">
                {item.title}
              </h4>
              <p className="font-sans text-sm text-content-paragraph leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

          <div className="p-4 bg-brand-blue-50/60 border border-brand-blue-200 rounded-lg">
            <p className="font-sora text-xs font-medium text-brand-blue-900 mb-1">
              Direct Dermatology-Pathology Biopsy Integration
            </p>
            <p className="font-sans text-xs text-content-paragraph leading-relaxed">
              Skin punch biopsies and dermato-surgical excisions performed at Surya Skin &amp; Laser Clinic are processed immediately in-house at Atharva Pathology Lab—eliminating courier delays and specimen loss.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-xl border border-brand-blue-900/10 p-5 md:p-7 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-5 border-b border-slate-100">
        <div>
          <p className="font-sora text-lg font-medium text-content-display">
            Surya Skin and Laser Clinic Services
          </p>
          <p className="font-sans text-xs text-content-paragraph mt-0.5">
            Dr. Anand Saraswat [MBBS, MD (Skin)] · Complete skin, hair, nail &amp; laser care
          </p>
        </div>
        <span className="font-mono text-sm font-semibold text-brand-blue-800 tabular-nums">
          Consult ₹400
        </span>
      </div>

      <div className="divide-y divide-slate-100">
        {SKIN_SERVICES.map((srv) => (
          <div
            key={srv.id}
            className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-400 tabular-nums">{srv.number}.</span>
                <h4 className="font-sora text-sm font-semibold text-content-display">
                  {srv.title}
                </h4>
              </div>
              <p className="font-sans text-xs text-content-paragraph mt-0.5 pl-6">
                {srv.summary}
              </p>
            </div>
            <span className="font-mono text-xs sm:text-sm font-semibold text-brand-blue-800 tabular-nums pl-6 sm:pl-0 shrink-0">
              {srv.fee}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CapabilitiesSection() {
  const [activeTab, setActiveTab] = useState<LevelTab>('blood');

  return (
    <section id="capabilities" className="py-12 lg:py-12.5 bg-white">
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-16 mb-10">
          <div className="flex-1 min-w-0">
            <h2 className="font-sora font-normal leading-tight text-content-display text-2xl lg:text-4xl text-balance">
              Clinical answers at every level
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 lg:max-w-[560px] lg:self-center">
            <p className="font-sora font-light text-base leading-snug text-content-paragraph text-pretty">
              From routine ₹50–₹300 blood panels to paraffin-embedded histopathology and MD-led dermatology and laser procedures, every diagnostic and clinical step connects seamlessly.
            </p>
          </div>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="flex flex-col gap-6 lg:hidden">
          {TABS.map((tab) => (
            <div key={tab.id} className="overflow-hidden border border-brand-blue-900/10">
              <div className="clip-notch-top-right relative z-10 flex flex-col justify-end gap-4 p-6 w-full bg-brand-blue-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-brand-blue-800 tabular-nums">
                    {tab.feeHeadline}
                  </span>
                </div>
                <h3 className="font-sora font-normal text-xl leading-tight text-content-display">
                  {tab.title}
                </h3>
                <p className="font-sora font-light text-sm leading-snug text-content-paragraph">
                  {tab.subtitle}
                </p>
              </div>
              <div className="p-4 card-tabs-bg">
                <TabPanelContent tab={tab.id} />
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Interactive Card Tabs */}
        <div className="hidden lg:grid lg:grid-cols-12 border border-brand-blue-900/10 overflow-hidden min-h-[540px]">
          {/* Left Selector Stack (4 cols) */}
          <div className="lg:col-span-4 bg-white flex flex-col divide-y divide-slate-200/80 border-r border-slate-200/80">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-selected={isActive}
                  className={`relative flex-1 text-left p-7 transition-colors duration-200 cursor-pointer flex flex-col justify-between overflow-hidden ${
                    isActive ? 'bg-brand-blue-50/70' : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  {/* Active left bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1 transition-opacity duration-200 ${
                      isActive ? 'opacity-100 bg-brand-blue-700' : 'opacity-0'
                    }`}
                  />

                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[70px] opacity-60 pointer-events-none"
                      style={{ background: tab.glowColor }}
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-medium text-brand-blue-800 tabular-nums">
                      {tab.feeHeadline}
                    </span>
                    <span className="font-sans text-xs text-slate-500">
                      {isActive ? 'Selected' : 'View details'}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-sora font-normal text-xl leading-tight text-content-display mb-2">
                      {tab.title}
                    </h3>
                    <p className="font-sora font-light text-sm leading-snug text-content-paragraph">
                      {tab.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Gradient Stage (8 cols) */}
          <div className="lg:col-span-8 card-tabs-bg p-8 xl:p-10 flex flex-col justify-center relative">
            <TabPanelContent tab={activeTab} />
          </div>
        </div>
      </div>
    </section>
  );
}
