'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AirportTransferSection } from '@/components/AirportTransferSection';
import { TourSection } from '@/components/TourSection';
import { RentalSection } from '@/components/RentalSection';
import { FleetGallerySection } from '@/components/FleetGallerySection';
import { ArticlesSection } from '@/components/ArticlesSection';
import { CopywritingSection } from '@/components/CopywritingSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* Top Navbar */}
      <Navbar onNavigateSection={scrollToSection} />

      <main className="grow">
        {/* Hero & Quick Booking */}
        <HeroSection
          onExploreTours={() => scrollToSection('paket-wisata')}
          onExploreRental={() => scrollToSection('rental-mobil')}
        />

        {/* Hub Bandara Juanda Specialist */}
        <AirportTransferSection />

        {/* Bagian 1: BosHoliday Tour Packages */}
        <TourSection />

        {/* Bagian 2: BosHoliday Trans Car Rental & Pricing Calculator */}
        <RentalSection />

        {/* Galeri Foto Nyata Armada & Perjalanan */}
        <FleetGallerySection />

        {/* Catatan Perjalanan & Artikel SEO */}
        <ArticlesSection />

        {/* Promotional Copywriting Suite */}
        <CopywritingSection />
      </main>

      {/* Global Footer */}
      <Footer onNavigateSection={scrollToSection} />
    </div>
  );
}
