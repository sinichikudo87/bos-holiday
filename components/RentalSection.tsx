'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  RENTAL_FLEET, 
  RENTAL_TERMS
} from '@/lib/data';
import { 
  Key, 
  UserCheck, 
  Fuel, 
  ShieldCheck, 
  Send, 
  Check, 
  Luggage, 
  Users, 
  ChevronDown, 
  ChevronUp
} from 'lucide-react';

export function RentalSection() {
  const [activeScheme, setActiveScheme] = useState<'lepasKunci' | 'mobilDriver' | 'allIn'>('mobilDriver');
  const [selectedCarId, setSelectedCarId] = useState<string>('innova-reborn');
  const [durationDays, setDurationDays] = useState<number>(1);
  const [allInRoute, setAllInRoute] = useState<'dalamKota' | 'malangBromo'>('malangBromo');
  const [openTermsIdx, setOpenTermsIdx] = useState<number | null>(null);

  const selectedCar = RENTAL_FLEET.find((c) => c.id === selectedCarId) || RENTAL_FLEET[0];
  const activeCarRates = {
    lepasKunciHarian: selectedCar.prices.lepasKunciHarian,
    lepasKunciMingguan: selectedCar.prices.lepasKunciMingguan,
    driver: selectedCar.prices.mobilDriverDalamKota,
    allInKota: selectedCar.prices.allInDalamKota,
    allInMalang: selectedCar.prices.allInMalangBromo
  };

  const calculateEstimate = () => {
    if (activeScheme === 'lepasKunci') {
      if (durationDays >= 7) {
        const weeks = Math.floor(durationDays / 7);
        const remDays = durationDays % 7;
        return (weeks * activeCarRates.lepasKunciMingguan) + (remDays * activeCarRates.lepasKunciHarian);
      }
      return durationDays * activeCarRates.lepasKunciHarian;
    } else if (activeScheme === 'mobilDriver') {
      return durationDays * activeCarRates.driver;
    } else {
      const perDay = allInRoute === 'dalamKota' ? activeCarRates.allInKota : activeCarRates.allInMalang;
      return durationDays * perDay;
    }
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const getReservationWhatsAppUrl = () => {
    let schemeLabel = '';
    if (activeScheme === 'lepasKunci') {
      schemeLabel = `Lepas Kunci (${durationDays} Hari)`;
    } else if (activeScheme === 'mobilDriver') {
      schemeLabel = `Mobil + Driver Sidoarjo/Surabaya (${durationDays} Hari)`;
    } else {
      schemeLabel = `Paket All-In (BBM+Tol+Driver) Rute ${allInRoute === 'dalamKota' ? 'Dalam Kota Sidoarjo-Surabaya' : 'Malang/Bromo'} (${durationDays} Hari)`;
    }

    const text = `Halo Admin BosHoliday Trans! Saya mau reservasi rental mobil:
• Armada: ${selectedCar.name}
• Skema: ${schemeLabel}
• Estimasi Biaya: ${formatRupiah(calculateEstimate())}
• Penjemputan: Bandara Juanda / Sidoarjo
Mohon konfirmasi ketersediaan unit untuk tanggal yang saya butuhkan. Terima kasih!`;

    return `https://wa.me/6281299019942?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="rental-mobil" className="py-12 sm:py-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Paket Rental Mobil &amp; Skema Harga Fleksibel
          </h2>
          <p className="mt-2.5 text-slate-600 dark:text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
            Pilihan armada prima untuk kebutuhan harian, perjalanan dinas kantor di Surabaya-Sidoarjo, jemputan VIP Bandara Juanda, hingga wisata Bromo &amp; Malang.
          </p>
        </div>

        {/* 3 Rental Schemes Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto mb-8">
          <button
            onClick={() => setActiveScheme('lepasKunci')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeScheme === 'lepasKunci'
                ? 'bg-amber-500 text-white border-amber-600 shadow-lg shadow-amber-500/20'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Key className="w-4 h-4" />
              <span className="font-black text-sm">Lepas Kunci</span>
            </div>
            <p className={`text-xs ${activeScheme === 'lepasKunci' ? 'text-amber-100' : 'text-slate-500 dark:text-slate-400'}`}>
              Harian 24 Jam & Mingguan. Bebas rute dengan privasi maksimal.
            </p>
          </button>

          <button
            onClick={() => setActiveScheme('mobilDriver')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeScheme === 'mobilDriver'
                ? 'bg-amber-500 text-white border-amber-600 shadow-lg shadow-amber-500/20'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <UserCheck className="w-4 h-4" />
              <span className="font-black text-sm">Mobil + Driver</span>
            </div>
            <p className={`text-xs ${activeScheme === 'mobilDriver' ? 'text-amber-100' : 'text-slate-500 dark:text-slate-400'}`}>
              Area Dalam Kota Sidoarjo & Surabaya (12 Jam / Per Hari).
            </p>
          </button>

          <button
            onClick={() => setActiveScheme('allIn')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeScheme === 'allIn'
                ? 'bg-amber-500 text-white border-amber-600 shadow-lg shadow-amber-500/20'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Fuel className="w-4 h-4" />
              <span className="font-black text-sm">Paket All-In</span>
            </div>
            <p className={`text-xs ${activeScheme === 'allIn' ? 'text-amber-100' : 'text-slate-500 dark:text-slate-400'}`}>
              Mobil + Driver + BBM + Tol + Parkir (Rute Juanda/Malang/Bromo).
            </p>
          </button>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {RENTAL_FLEET.map((car) => {
            const isSelected = selectedCar.id === car.id;
            const rates = {
              lepasKunciHarian: car.prices.lepasKunciHarian,
              lepasKunciMingguan: car.prices.lepasKunciMingguan,
              driver: car.prices.mobilDriverDalamKota,
              allInKota: car.prices.allInDalamKota,
              allInMalang: car.prices.allInMalangBromo
            };

            let displayedPrice = 0;
            let displayedLabel = '';

            if (activeScheme === 'lepasKunci') {
              displayedPrice = rates.lepasKunciHarian;
              displayedLabel = '/ 24 Jam (Lepas Kunci)';
            } else if (activeScheme === 'mobilDriver') {
              displayedPrice = rates.driver;
              displayedLabel = '/ 12 Jam (+ Driver)';
            } else {
              displayedPrice = allInRoute === 'dalamKota' ? rates.allInKota : rates.allInMalang;
              displayedLabel = `/ Hari (All-In ${allInRoute === 'dalamKota' ? 'Kota' : 'Malang/Bromo'})`;
            }

            return (
              <div
                key={car.id}
                onClick={() => setSelectedCarId(car.id)}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-50/40 dark:bg-amber-500/10 border-amber-500 shadow-xl ring-2 ring-amber-500/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Car Image */}
                  <div className="relative h-44 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-4 border border-slate-100 dark:border-slate-800">
                    <Image
                      src={car.image}
                      alt={car.name}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2 left-2 z-10 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {car.fuelType.split('(')[0]}
                    </span>
                  </div>

                  <h3 className="font-black text-slate-900 dark:text-white text-base leading-tight">
                    {car.name}
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{car.transmission}</div>

                  {/* Specs */}
                  <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{car.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Luggage className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{car.luggage}</span>
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="mt-3 space-y-1">
                    {car.features.slice(0, 2).map((feat, i) => (
                      <div key={i} className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price display */}
                  <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-[11px] text-slate-400 font-medium">Mulai Dari</div>
                    <div className="text-lg font-black text-amber-600 dark:text-amber-400">
                      {formatRupiah(displayedPrice)}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{displayedLabel}</div>
                  </div>
                </div>

                <button
                  className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {isSelected ? 'Unit Dipilih' : 'Pilih Unit Ini'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Live Rental Cost Calculator & Reservation Summary */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Calculator Controls (7 Cols) */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                Estimasi Biaya Sewa
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Hitung Sewa {selectedCar.name}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Transparan tanpa biaya terselubung. Siap diantar langsung ke Bandara Juanda T1/T2 atau alamat Anda di Sidoarjo/Surabaya.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div>
                  <label className="text-xs text-slate-300 font-bold block mb-1.5">
                    Durasi Sewa ({activeScheme === 'lepasKunci' ? 'Hari' : 'Hari Pemakaian'})
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={durationDays}
                      onChange={(e) => setDurationDays(Math.max(1, parseInt(e.target.value) || 1))}
                      className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white font-bold w-28 focus:outline-hidden focus:border-amber-500"
                    />
                    <span className="text-xs text-slate-400">
                      {durationDays >= 7 && activeScheme === 'lepasKunci' ? '(Paket Mingguan Aktif)' : 'Hari'}
                    </span>
                  </div>
                </div>

                {activeScheme === 'allIn' && (
                  <div>
                    <label className="text-xs text-slate-300 font-bold block mb-1.5">
                      Rute Paket All-In
                    </label>
                    <select
                      value={allInRoute}
                      onChange={(e) => setAllInRoute(e.target.value as any)}
                      className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white font-medium w-full focus:outline-hidden focus:border-amber-500"
                    >
                      <option value="dalamKota">Dalam Kota (Sidoarjo & Surabaya PP)</option>
                      <option value="malangBromo">Luar Kota (Juanda - Malang / Batu / Bromo)</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Inclusions summary for current scheme */}
              <div className="mt-5 p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-300 space-y-1">
                <span className="font-bold text-amber-400 block mb-1">Benefit Paket Terpilih:</span>
                {activeScheme === 'lepasKunci' && (
                  <p>✓ Pemakaian 24 jam penuh per hari • Bebas kilometer Jawa Timur • Antar-jemput unit ke Bandara Juanda</p>
                )}
                {activeScheme === 'mobilDriver' && (
                  <p>✓ Driver ramah & berpengalaman • Durasi layanan 12 jam/hari • Driver hafal jalur alternatif Sidoarjo & Surabaya</p>
                )}
                {activeScheme === 'allIn' && (
                  <p>✓ Bebas Pusing! Mobil + Driver + BBM Penuh + Tol Trans Jawa PP + Tiket Parkir Wisata/Bandara termasuk!</p>
                )}
              </div>
            </div>

            {/* Total Calculation & CTA (5 Cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-800 to-slate-850 p-6 rounded-2xl border border-slate-700 flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                  Estimasi Total Biaya
                </span>
                <div className="text-2xl sm:text-3xl font-black text-amber-400 mt-2">
                  {formatRupiah(calculateEstimate())}
                </div>
                <div className="text-xs text-slate-300 mt-2">
                  Untuk <span className="text-white font-bold">{durationDays} Hari</span> armada <span className="text-white font-bold">{selectedCar.name}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-700/80">
                <a
                  href={getReservationWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Pesan via WhatsApp</span>
                </a>
                <p className="text-[11px] text-slate-400 text-center mt-2">
                  Respon instan 24 Jam • Diterima langsung oleh Admin BosHoliday Trans
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* Syarat & Ketentuan Singkat Profesional BosHoliday */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <span>Syarat &amp; Ketentuan Sewa</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Aturan sewa profesional demi kenyamanan, keselamatan, dan kejelasan hukum kedua belah pihak.
            </p>
          </div>

          <div className="space-y-3">
            {RENTAL_TERMS.map((term, idx) => {
              const isOpen = openTermsIdx === idx;
              return (
                <div
                  key={idx}
                  className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-slate-900"
                >
                  <button
                    onClick={() => setOpenTermsIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-left font-bold text-sm text-slate-800 dark:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <span>{term.title}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800">
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                        {term.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <span className="text-amber-600 dark:text-amber-400 font-bold shrink-0 mt-0.5">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
