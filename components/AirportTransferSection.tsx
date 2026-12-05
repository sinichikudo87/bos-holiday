'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SEO_LOCATIONS } from '@/lib/seo-routes';
import { 
  Plane, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  Send, 
  Car,
  Compass,
  ArrowRight
} from 'lucide-react';

export function AirportTransferSection() {
  const airportPoints = [
    {
      terminal: 'Terminal 1 (T1) Domestik Juanda',
      airlines: 'Lion Air, Wings Air, Batik Air, Citilink, Super Air Jet, Sriwijaya Air',
      point: 'Titik Jemput: Depan Pintu Kedatangan Domestik / Lobby Parkir T1',
      perks: 'Free Antar-Jemput Tanpa Biaya Parkir Tambahan di Awal',
      image: '/assets/fleet/innova-zenix-juanda.webp'
    },
    {
      terminal: 'Terminal 2 (T2) Domestik & Internasional',
      airlines: 'Garuda Indonesia, Singapore Airlines, AirAsia, Scoot, Malaysia Airlines',
      point: 'Titik Jemput: Drop Zone Kedatangan T2 / Parkir VIP',
      perks: 'Driver Standby Membawa Nameplate (Papan Nama) Peserta',
      image: '/assets/fleet/alphard-innova-hotel.webp'
    }
  ];

  return (
    <section id="bandara-juanda" className="py-12 sm:py-16 bg-gradient-to-b from-slate-900 to-slate-850 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-3 uppercase tracking-wider">
            <Plane className="w-3.5 h-3.5 text-amber-400" /> Hub Utama Penjemputan BosHoliday
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight">
            Layanan Spesialis Bandara Internasional Juanda
          </h2>
          <p className="mt-2.5 text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
            Pesawat mendarat subuh atau larut malam? Driver BosHoliday standby tepat waktu di gate kedatangan dengan unit ber-AC dingin, bersih, dan harum.
          </p>
        </div>

        {/* 2 Terminals Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {airportPoints.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700/80 shadow-lg hover:border-amber-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-4 border border-slate-700">
                  <Image
                    src={item.image}
                    alt={item.terminal}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg">
                    {item.terminal}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-400" /> Siaga 24 Jam
                  </span>
                </div>

                <div className="text-sm font-bold text-white mb-2">
                  Maskapai Utama: <span className="text-slate-300 font-normal">{item.airlines}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700 text-xs text-slate-300 mb-4 space-y-1">
                  <div className="flex items-start gap-1.5 text-amber-300 font-semibold">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{item.point}</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{item.perks}</span>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/6281299019942?text=${encodeURIComponent(`Halo BosHoliday, saya butuh penjemputan di ${item.terminal}. Mohon info armada yang standby.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Pesan Jemputan di {item.terminal.split('(')[0]}</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </a>
            </div>
          ))}
        </div>

        {/* Airport Route Matrix */}
        <div className="bg-slate-800/50 rounded-2xl p-5 sm:p-6 border border-slate-700/60 max-w-6xl mx-auto">
          <h3 className="font-black text-white text-base mb-4 text-center">
            Rute Antar-Jemput Populer dari Bandara Juanda
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-300">
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700/60">
              <span className="font-bold text-amber-400 block mb-1">Juanda &rarr; Pusat Sidoarjo</span>
              <span>Waktu Tempuh: 20-30 Menit (Via Arteri Juanda)</span>
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700/60">
              <span className="font-bold text-amber-400 block mb-1">Juanda &rarr; Surabaya Kota</span>
              <span>Waktu Tempuh: 30-45 Menit (Via Tol Waru)</span>
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700/60">
              <span className="font-bold text-amber-400 block mb-1">Juanda &rarr; Malang &amp; Batu</span>
              <span>Waktu Tempuh: 1.5 - 2 Jam (Via Tol Pandaan)</span>
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-slate-700/60">
              <span className="font-bold text-amber-400 block mb-1">Juanda &rarr; Bromo Midnight</span>
              <span>Penjemputan Jam 23.00 &rarr; Sunrise Penanjakan</span>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-slate-700/60">
            <div className="text-xs font-bold text-slate-300 text-center mb-3">
              Jangkauan Antar-Jemput Langsung Area Sidoarjo, Juanda &amp; Surabaya
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SEO_LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/sewa-mobil/${loc.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-amber-500 hover:text-slate-950 border border-slate-700 hover:border-amber-500 text-[11px] font-semibold text-slate-300 transition-all"
                >
                  Sewa Mobil {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
