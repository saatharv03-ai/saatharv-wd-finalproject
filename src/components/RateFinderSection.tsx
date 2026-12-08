import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SEARCHABLE_CATALOG } from '../data/clinicData';

export function RateFinderSection() {
  const [query, setQuery] = useState('');
  const [clinicFilter, setClinicFilter] = useState<'all' | 'pathology' | 'skin'>('all');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEARCHABLE_CATALOG.filter((item) => {
      const matchesClinic = clinicFilter === 'all' || item.clinic === clinicFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.fee.toLowerCase().includes(q);
      return matchesClinic && matchesQuery;
    });
  }, [query, clinicFilter]);

  return (
    <section id="rate-finder" className="py-12 lg:py-12.5 bg-white">
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25">
        <div className="flex flex-col items-center text-center gap-3 lg:gap-4 max-w-3xl mx-auto text-pretty mb-10">
          <h2 className="font-sora font-normal leading-tight text-content-display text-2xl lg:text-4xl text-balance">
            From symptoms to clarity—under one roof
          </h2>
          <p className="font-sora font-light text-base leading-snug text-content-paragraph">
            Transparent diagnostic rates and dermatology fees across both clinics.
          </p>
        </div>

        <div className="relative isolate flex flex-col lg:flex-row lg:items-stretch overflow-hidden lg:min-h-[520px] lg:bg-brand-blue-100 border border-brand-blue-900/10">
          {/* Left 30% Notched Card with Radial Glow */}
          <div className="clip-notch-top-right relative z-10 shrink-0 flex flex-col justify-end gap-10 p-8 lg:w-[32%] bg-white overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] rounded-full md:blur-[158px] opacity-35 md:opacity-85 pointer-events-none"
              style={{ background: '#8BCEFF' }}
            />

            <div className="relative flex flex-col gap-8 pt-2 lg:py-6 px-0 md:px-2 text-pretty">
              <div className="flex flex-col gap-3.5">
                <p className="font-sora font-normal text-2xl leading-tight text-content-display">
                  Look up any test or procedure
                </p>
                <p className="font-sora font-light text-base leading-snug text-content-paragraph">
                  Search blood panels, biopsy processing, laser sessions, or skin consultations. Every patient receives clear guidance and upfront Indian Rupee pricing before sampling or treatment.
                </p>
              </div>

              <a
                href="#book-visit"
                className="inline-flex items-center justify-center gap-2 font-sora font-light text-base px-6 py-3 shrink-0 w-full text-base-cta border border-base-cta hover:bg-gray-100 active:bg-white transition-colors whitespace-nowrap"
              >
                Request Appointment
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right 70% Interactive Clinical Query Console */}
          <div className="relative flex-1 min-w-0 overflow-hidden flex flex-col items-center justify-center p-4 md:p-8 bg-brand-blue-100">
            <div className="w-full bg-white rounded-xl overflow-hidden flex flex-col border border-brand-blue-900/10 shadow-sm">
              {/* Interactive Window Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 border-b border-slate-100 bg-slate-50/70">
                <div className="flex items-center gap-2">
                  <span className="font-sora text-sm font-medium text-content-display">
                    Clinic Test &amp; Fee Lookup
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    /
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {filteredItems.length} services
                  </span>
                </div>

                {/* Segmented Filter Control */}
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
                  {(
                    [
                      { id: 'all', label: 'All Services' },
                      { id: 'pathology', label: 'Pathology Lab' },
                      { id: 'skin', label: 'Skin & Laser' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setClinicFilter(tab.id)}
                      className={`px-3 py-1 text-xs font-sora font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        clinicFilter === tab.id
                          ? 'bg-white text-content-display shadow-xs'
                          : 'text-content-paragraph hover:text-content-display'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Input Bar */}
              <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-3">
                <Search className="w-4 h-4 text-brand-blue-700 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search CBC, ELISA, biopsy, hair disorders, laser, pharmacy..."
                  aria-label="Search tests, analyzers, or skin procedures"
                  className="w-full text-sm font-sans text-content-display placeholder:text-slate-400 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs font-sora text-brand-blue-700 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Results Table */}
              <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-100">
                {filteredItems.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="font-sora text-sm text-content-display mb-1">
                      No matching tests or procedures found for &ldquo;{query}&rdquo;
                    </p>
                    <p className="font-sans text-xs text-content-paragraph">
                      Call our single-point desk at +91 94228 67266 for specialized test availability.
                    </p>
                  </div>
                ) : (
                  filteredItems.map((item) => (
                    <div
                      key={item.id}
                      className="px-4 py-3.5 hover:bg-brand-blue-50/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-0.5 font-sans">
                          <span className="font-medium text-brand-blue-800">{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.turnaround}</span>
                        </div>
                        <p className="font-sora text-sm font-medium text-content-display">
                          {item.name}
                        </p>
                        <p className="font-sans text-xs text-content-paragraph leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <span className="font-mono text-sm font-semibold text-brand-blue-800 tabular-nums whitespace-nowrap">
                          {item.fee}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
