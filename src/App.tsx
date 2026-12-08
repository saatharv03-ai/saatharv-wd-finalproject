/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RateFinderSection } from './components/RateFinderSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { EquipmentBand } from './components/EquipmentBand';
import { ClinicsMatrixSection } from './components/ClinicsMatrixSection';
import { CreamTabbedShowcase } from './components/CreamTabbedShowcase';
import {
  BookingWaveCtaSection,
  CardDeckCtaSection,
  Footer,
} from './components/TestimonialsAndFooter';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const elements = Array.from(document.querySelectorAll('.reveal-section'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('reveal-pending');
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-content-display">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <div className="reveal-section">
          <RateFinderSection />
        </div>
        <div className="reveal-section">
          <CapabilitiesSection />
        </div>
        <div className="reveal-section">
          <EquipmentBand />
        </div>
        <div className="reveal-section">
          <ClinicsMatrixSection />
        </div>
        <div className="reveal-section">
          <CreamTabbedShowcase />
        </div>
        <div className="reveal-section">
          <CardDeckCtaSection />
        </div>
        <div className="reveal-section">
          <BookingWaveCtaSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
