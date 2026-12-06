'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Car, 
  Compass, 
  Plane, 
  ShieldCheck,
  Menu,
  X,
  Instagram,
  Facebook
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

interface NavbarProps {
  onNavigateSection?: (sectionId: string) => void;
}

export function Navbar({ onNavigateSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection?.(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xs transition-colors">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium text-[11px] sm:text-xs">
              Layanan 24 Jam: Antar Jemput Bandara Juanda (T1 &amp; T2) • Rental Mobil Sidoarjo Surabaya
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-amber-100 text-[11px]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> Armada Bersih &amp; Driver Berpengalaman
            </span>
            <span className="text-amber-200/60">|</span>
            <span className="font-semibold">Hotline: +62 812-9901-9942</span>
            <span className="text-amber-200/60">|</span>
            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/bos_holiday?utm_source=qr&jplx=aG5mam5sZjAxNXFz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram BosHoliday"
                className="hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.facebook.com/share/p/1AUkWpGJtC/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook BosHoliday"
                className="hover:text-white transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand Identity */}
          <div 
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="dark:bg-white dark:rounded-xl dark:px-2.5 dark:py-1 transition-colors">
              <Image
                src="/assets/logo-bosholiday.webp"
                alt="BosHoliday Car Rental Indonesia"
                width={432}
                height={143}
                className="h-11 sm:h-14 w-auto object-contain group-hover:scale-[1.02] transition-transform"
                priority
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden md:flex flex-col border-l border-slate-200 dark:border-slate-700 pl-3">
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                Sidoarjo &amp; Juanda
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Tour Wisata &amp; Rental Mobil
              </p>
            </div>
          </div>

          {/* Clean Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              onClick={() => handleNavClick('paket-wisata')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/70 dark:hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Paket Wisata</span>
            </button>

            <button
              onClick={() => handleNavClick('rental-mobil')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/70 dark:hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Car className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Rental Mobil</span>
            </button>

            <button
              onClick={() => handleNavClick('bandara-juanda')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50/70 dark:hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Plane className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Antar-Jemput Juanda</span>
            </button>

          </nav>

          {/* Right Action: Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-2 shadow-lg animate-fadeIn">
          <button
            onClick={() => handleNavClick('paket-wisata')}
            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-amber-50 dark:hover:bg-slate-800 rounded-xl flex items-center gap-2.5"
          >
            <Compass className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Paket Wisata Sidoarjo</span>
          </button>
          <button
            onClick={() => handleNavClick('rental-mobil')}
            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-amber-50 dark:hover:bg-slate-800 rounded-xl flex items-center gap-2.5"
          >
            <Car className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Rental Mobil (BosHoliday Trans)</span>
          </button>
          <button
            onClick={() => handleNavClick('bandara-juanda')}
            className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-amber-50 dark:hover:bg-slate-800 rounded-xl flex items-center gap-2.5"
          >
            <Plane className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Antar-Jemput Bandara Juanda</span>
          </button>
          
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://www.instagram.com/bos_holiday?utm_source=qr&jplx=aG5mam5sZjAxNXFz"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/share/p/1AUkWpGJtC/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
