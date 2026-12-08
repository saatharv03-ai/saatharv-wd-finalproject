import { ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function ClinicsMatrixSection() {
  return (
    <section id="clinics" className="py-12 lg:py-12.5 bg-white">
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-7 md:px-14 lg:px-25">
        <div className="flex flex-col items-center text-center gap-3 lg:gap-4 max-w-3xl mx-auto text-pretty mb-12 lg:mb-16">
          <h2 className="font-sora font-normal leading-tight text-content-display text-2xl lg:text-4xl text-balance">
            Two specialized clinics operating as one entity
          </h2>
          <p className="font-sora font-light text-base leading-snug text-content-paragraph">
            Led by experienced specialists at Saraswat Chowk, Avadhutwadi, Yavatmal with a single-point desk on {CLINIC_INFO.phoneDisplay}.
          </p>
        </div>

        {/* 4 Architectural Hover-Lift Cards matching Serif Health Section 6 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Atharva Pathology Lab + Uploaded Logo */}
          <a
            href="#capabilities"
            className="group relative flex flex-col overflow-hidden rounded-sm border border-gray-200 px-5 pt-7 pb-7 min-h-[400px] transition-colors duration-300 bg-white hover:bg-brand-blue-600/5"
          >
            {/* Geometric Clipped Corner Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="absolute top-0 right-0 w-24 h-24 z-0 translate-x-1/4 -translate-y-1/4 opacity-75 transition-transform duration-300 ease-out group-hover:translate-x-1/3 group-hover:-translate-y-1/3"
            >
              <circle cx="60" cy="60" r="54" fill="#D8EDFF" />
              <circle cx="60" cy="60" r="32" fill="#55B1FF" fillOpacity="0.45" />
            </svg>

            <p className="relative z-10 font-sora text-sm text-content-display/50 pr-12">
              {CLINIC_INFO.doctors.pathology.clinicName}
            </p>

            {/* Uploaded Pathology Logo */}
            <div className="relative z-10 my-5 rounded-sm overflow-hidden border border-slate-200/90 bg-base-cream aspect-[16/9]">
              <img
                src={CLINIC_INFO.pathologyLogo}
                alt="Atharva Pathology Lab official letterhead logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1" />

            <div className="relative z-10 flex flex-col gap-2 transition-transform duration-300 ease-out group-hover:-translate-y-3">
              <p className="font-sora font-medium text-lg leading-tight text-content-display">
                {CLINIC_INFO.doctors.pathology.doctorName}
              </p>
              <p className="font-mono text-xs text-brand-blue-800">
                {CLINIC_INFO.doctors.pathology.qualifications}
              </p>
              <p className="font-sans text-xs text-content-paragraph leading-snug">
                {CLINIC_INFO.doctors.pathology.regNo} · Blood Analyzers &amp; Histopathology
              </p>
              <span className="inline-flex items-center gap-1.5 font-sora text-xs font-medium text-brand-blue-700 mt-1">
                Explore Pathology <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </a>

          {/* Card 2: Surya Skin and Laser Clinic + Uploaded Logo */}
          <a
            href="#clinic-showcase"
            className="group relative flex flex-col overflow-hidden rounded-sm border border-gray-200 px-5 pt-7 pb-7 min-h-[400px] transition-colors duration-300 bg-white hover:bg-brand-purple-500/5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="absolute top-0 right-0 w-24 h-24 z-0 translate-x-1/4 -translate-y-1/4 opacity-75 transition-transform duration-300 ease-out group-hover:translate-x-1/3 group-hover:-translate-y-1/3"
            >
              <rect x="14" y="14" width="92" height="92" rx="18" fill="#F5EAFD" />
              <circle cx="60" cy="60" r="28" fill="#C780EA" fillOpacity="0.4" />
            </svg>

            <p className="relative z-10 font-sora text-sm text-content-display/50 pr-12">
              {CLINIC_INFO.doctors.skin.clinicName}
            </p>

            {/* Uploaded Skin Clinic Logo */}
            <div className="relative z-10 my-5 rounded-sm overflow-hidden border border-slate-200/90 bg-base-cream aspect-[16/9]">
              <img
                src={CLINIC_INFO.skinLogo}
                alt="Surya Skin and Laser Clinic official logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1" />

            <div className="relative z-10 flex flex-col gap-2 transition-transform duration-300 ease-out group-hover:-translate-y-3">
              <p className="font-sora font-medium text-lg leading-tight text-content-display">
                {CLINIC_INFO.doctors.skin.doctorName}
              </p>
              <p className="font-mono text-xs text-brand-purple-700">
                {CLINIC_INFO.doctors.skin.qualifications}
              </p>
              <p className="font-sans text-xs text-content-paragraph leading-snug">
                General Dermatology (₹400), Hair, Nail, Skin Allergy Tests &amp; Counseling, STD Treatment &amp; Counseling, Lasers &amp; Dermato-Surgery
              </p>
              <span className="inline-flex items-center gap-1.5 font-sora text-xs font-medium text-brand-purple-700 mt-1">
                Explore Skin &amp; Laser <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </a>

          {/* Card 3: Laser & Cosmetic Procedures */}
          <a
            href="#rate-finder"
            className="group relative flex flex-col overflow-hidden rounded-sm border border-gray-200 px-5 pt-7 pb-7 min-h-[400px] transition-colors duration-300 bg-white hover:bg-brand-blue-600/5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="absolute top-0 right-0 w-24 h-24 z-0 translate-x-1/4 -translate-y-1/4 opacity-75 transition-transform duration-300 ease-out group-hover:translate-x-1/3 group-hover:-translate-y-1/3"
            >
              <polygon points="60,8 112,104 8,104" fill="#CCF5FF" />
              <circle cx="60" cy="70" r="22" fill="#4DDBFF" fillOpacity="0.45" />
            </svg>

            <p className="relative z-10 font-sora text-sm text-content-display/50 pr-12">
              Lasers &amp; Cosmetic Care
            </p>

            <div className="relative z-10 my-5 p-4 bg-brand-blue-50/70 border border-brand-blue-100 rounded-sm">
              <p className="font-mono text-2xl font-semibold text-brand-blue-800 tabular-nums">
                ₹1,000 – ₹5,000
              </p>
              <p className="font-sans text-xs text-content-paragraph mt-1">
                Medical laser protocols · Cosmetic procedures ₹1,000 – ₹3,000
              </p>
            </div>

            <div className="flex-1" />

            <div className="relative z-10 flex flex-col gap-2 transition-transform duration-300 ease-out group-hover:-translate-y-3">
              <p className="font-sora font-medium text-lg leading-tight text-content-display">
                Lasers, Cosmetic &amp; Dermato-Surgery
              </p>
              <p className="font-sans text-xs text-content-paragraph leading-snug">
                Hair disorders, nail disorders, aesthetic procedures, and surgical excisions with variable procedure fees.
              </p>
              <span className="inline-flex items-center gap-1.5 font-sora text-xs font-medium text-brand-blue-700 mt-1">
                View Fee Schedule <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </a>

          {/* Card 4: Attached In-House Pharmacy & Single Contact */}
          <a
            href="#book-visit"
            className="group relative flex flex-col overflow-hidden rounded-sm border border-gray-200 px-5 pt-7 pb-7 min-h-[400px] transition-colors duration-300 bg-white hover:bg-brand-green-50/60"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="absolute top-0 right-0 w-24 h-24 z-0 translate-x-1/4 -translate-y-1/4 opacity-80 transition-transform duration-300 ease-out group-hover:translate-x-1/3 group-hover:-translate-y-1/3"
            >
              <circle cx="60" cy="60" r="50" fill="#F1FDCA" />
              <rect x="40" y="40" width="40" height="40" rx="8" fill="#95D111" fillOpacity="0.4" />
            </svg>

            <p className="relative z-10 font-sora text-sm text-content-display/50 pr-12">
              Pharmacy &amp; Single Desk
            </p>

            <div className="relative z-10 my-5 p-4 bg-brand-green-50 border border-brand-green-300/60 rounded-sm">
              <p className="font-mono text-lg font-semibold text-brand-green-800 tabular-nums">
                {CLINIC_INFO.phoneDisplay}
              </p>
              <p className="font-sans text-xs text-content-paragraph mt-1">
                Single-point contact for Pathology Lab, Skin Clinic &amp; Pharmacy
              </p>
            </div>

            <div className="flex-1" />

            <div className="relative z-10 flex flex-col gap-2 transition-transform duration-300 ease-out group-hover:-translate-y-3">
              <p className="font-sora font-medium text-lg leading-tight text-content-display">
                Attached In-House Pharmacy
              </p>
              <p className="font-sans text-xs text-content-paragraph leading-snug">
                Direct dispensing of prescribed dermatological topicals, sunscreens, and medications immediately after your visit.
              </p>
              <span className="inline-flex items-center gap-1.5 font-sora text-xs font-medium text-brand-green-800 mt-1">
                Schedule Visit <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
