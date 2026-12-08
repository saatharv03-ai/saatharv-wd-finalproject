import { useState } from 'react';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Pathology', href: '#capabilities' },
    { label: 'Equipment', href: '#equipment' },
    { label: 'Skin & Laser', href: '#clinics' },
    { label: 'Rate Finder', href: '#rate-finder' },
    { label: 'Contact', href: '#book-visit' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Dedicated frosted blur background layer covering banner + nav with soft bottom fade */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 w-full h-[calc(var(--height-nav-banner)+var(--height-nav)+0.25rem)] bg-white/75 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_0%,black_84%,transparent_100%)] pointer-events-none z-0"
      />

      <div className="relative z-10">
        {/* Top Announcement Banner */}
        <div
          className="relative h-8 sm:h-[var(--height-nav-banner)] overflow-hidden border-b border-brand-blue-900/10"
          style={{ backgroundImage: 'var(--gradient-text-hero)' }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-25 mix-blend-soft-light bg-wave-pattern"
          />
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-5 md:px-14 lg:px-25 relative z-10 h-full">
            <a
              href={CLINIC_INFO.phoneHref}
              className="group/banner flex h-full w-full items-center justify-center gap-2 text-center font-sans text-xs sm:text-sm text-white transition-colors hover:text-white/90 whitespace-nowrap"
            >
              <span className="font-semibold text-white">One-Stop Diagnostics &amp; Skin Care.</span>
              <span className="hidden md:inline text-white/90">
                Saraswat Chowk, Avadhutwadi, Yavatmal · Single-point desk: {CLINIC_INFO.phoneDisplay}
              </span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/banner:translate-x-1 shrink-0" />
            </a>
          </div>
        </div>

        {/* Navigation Row — strict 3-zone contract */}
        <nav
          role="navigation"
          aria-label="Primary Navigation"
          className="relative w-full h-14 sm:h-[var(--height-nav)]"
        >
          <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-7 md:px-10 lg:px-14 xl:px-25 h-full flex items-center justify-between gap-4 xl:gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#home-hero"
              className="font-sora text-[11px] sm:text-sm xl:text-base font-semibold tracking-tight text-content-display whitespace-nowrap shrink-0 flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-brand-blue-700 rounded max-w-[calc(100vw-88px)] sm:max-w-none"
            >
              <span
                aria-hidden="true"
                className="inline-block w-2 h-2 sm:w-2.5 sm:h-2.5 shrink-0"
                style={{ backgroundImage: 'var(--gradient-text-hero)' }}
              />
              <span className="truncate">Atharva Pathology Lab &amp; Surya Skin Clinic</span>
            </a>

            {/* Zone 2: Clean Typography Nav Links */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-sora text-xs xl:text-sm font-normal text-content-display/85 hover:text-brand-blue-700 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1.5"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Zone 3: Single Primary Action + Mobile Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#book-visit"
                className="hidden sm:inline-flex items-center justify-center gap-2 font-sora font-normal text-xs xl:text-sm px-4 xl:px-5 py-2 xl:py-2.5 text-white btn-notch-hover border whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                Book Visit
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-content-display hover:bg-brand-blue-50 rounded transition-colors"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-brand-blue-900/10 shadow-lg px-5 py-6 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-sora text-base text-content-display py-2.5 border-b border-slate-100 hover:text-brand-blue-700"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book-visit"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 font-sora text-base px-6 py-3 text-white btn-notch-hover border"
          >
            <Phone className="w-4 h-4" />
            Call {CLINIC_INFO.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
