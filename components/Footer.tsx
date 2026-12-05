'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Car, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram,
  Facebook,
  Clock, 
  ShieldCheck, 
  Compass,
  ArrowUp
} from 'lucide-react';

interface FooterProps {
  onNavigateSection?: (sectionId: string) => void;
}

export function Footer({ onNavigateSection }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1 & 2: Brand Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-flex items-center bg-white rounded-xl px-3 py-1.5 shadow-sm">
              <Image
                src="/assets/logo-bosholiday.webp"
                alt="BosHoliday Car Rental Indonesia"
                width={432}
                height={143}
                className="h-11 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Penyedia jasa tour wisata terpercaya di Kabupaten Sidoarjo dan rental mobil profesional untuk wilayah Sidoarjo, Surabaya, serta penjemputan utama di Bandara Internasional Juanda (SUB).
            </p>

            <div className="space-y-2 pt-2 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Waru Wedoro Candi RT 2 RW 4, Sidoarjo</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Hotline &amp; WhatsApp: +62 812-9901-9942 (24 Jam)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a href="mailto:bosholiday10@gmail.com" className="hover:text-amber-400 transition-colors">
                  Email: bosholiday10@gmail.com
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Ikuti Media Sosial Resmi Kami
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.instagram.com/bos_holiday?utm_source=qr&jplx=aG5mam5sZjAxNXFz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-gradient-to-r hover:from-rose-600 hover:to-amber-500 text-slate-200 hover:text-white border border-slate-800 hover:border-transparent font-bold text-xs transition-all"
                >
                  <Instagram className="w-4 h-4 text-rose-400" />
                  <span>@bos_holiday</span>
                </a>
                <a
                  href="https://www.facebook.com/share/p/1AUkWpGJtC/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-slate-200 hover:text-white border border-slate-800 hover:border-transparent font-bold text-xs transition-all"
                >
                  <Facebook className="w-4 h-4 text-blue-400" />
                  <span>Facebook BosHoliday</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Layanan Wisata */}
          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider text-xs mb-3">
              BosHoliday Tour
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button
                  onClick={() => onNavigateSection?.('paket-wisata')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Half-Day Bahari Tlocor
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('paket-wisata')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Full-Day Candi &amp; Tanggulangin
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('paket-wisata')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Wisata Kuliner Kupang Remas
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('paket-wisata')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Pulau Sarinah &amp; Muara Porong
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('bandara-juanda')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Tour Bromo Midnight dari Juanda
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Layanan Rental */}
          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider text-xs mb-3">
              BosHoliday Trans
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button
                  onClick={() => onNavigateSection?.('rental-mobil')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Rental Lepas Kunci 24 Jam
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('rental-mobil')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Mobil + Driver Sidoarjo/Surabaya
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('rental-mobil')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Paket All-In Bebas Pusing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('rental-mobil')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Sewa Innova Reborn &amp; HiAce
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('bandara-juanda')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Free Antar-Jemput Juanda T1 &amp; T2
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Informasi & Promo */}
          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider text-xs mb-3">
              Informasi &amp; Promo
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button
                  onClick={() => onNavigateSection?.('galeri-armada')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Galeri Armada Nyata
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('panduan-perjalanan')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Panduan &amp; Artikel Wisata
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection?.('materi-promosi')}
                  className="hover:text-amber-400 transition-colors cursor-pointer text-left"
                >
                  Promo &amp; Info Terbaru
                </button>
              </li>
              <li>
                <a
                  href="https://wa.me/6281299019942?text=Halo%20Admin%20BosHoliday,%20saya%20mau%20tanya%20ketersediaan%20armada%20atau%20paket%20wisata."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 font-bold hover:underline transition-colors inline-block"
                >
                  Booking Cepat WhatsApp
                </a>
              </li>
            </ul>

            <button
              onClick={scrollToTop}
              className="mt-6 flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5 text-amber-500" />
              <span>Kembali ke Atas</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            &copy; {new Date().getFullYear()} <strong>BosHoliday</strong>. All rights reserved. Tour Wisata &amp; Rental Mobil Sidoarjo Surabaya Juanda.
          </div>
          <div className="flex items-center gap-4">
            <span>Standar Keselamatan Terverifikasi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
