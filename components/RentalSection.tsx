'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  RENTAL_FLEET, 
  RENTAL_TERMS, 
  RentalCar 
} from '@/lib/data';
import { 
  Car, 
  Key, 
  UserCheck, 
  Fuel, 
  ShieldCheck, 
  FileText, 
  Send, 
  SlidersHorizontal, 
  Check, 
  Luggage, 
  Users, 
  Zap, 
  ChevronDown, 
  ChevronUp,
  RotateCcw
} from 'lucide-react';

export function RentalSection() {
  const [activeScheme, setActiveScheme] = useState<'lepasKunci' | 'mobilDriver' | 'allIn'>('mobilDriver');
  const [selectedCarId, setSelectedCarId] = useState<string>('innova-reborn');
  const [durationDays, setDurationDays] = useState<number>(1);
  const [allInRoute, setAllInRoute] = useState<'dalamKota' | 'malangBromo'>('malangBromo');
  const [openTermsIdx, setOpenTermsIdx] = useState<number | null>(null);

  // Allow custom price overrides so the business owner can adjust placeholders directly!
  const [customRates, setCustomRates] = useState<Record<string, { lepasKunciHarian: number; lepasKunciMingguan: number; driver: number; allInKota: number; allInMalang: number }>>({
    'innova-reborn': { lepasKunciHarian: 600000, lepasKunciMingguan: 3900000, driver: 800000, allInKota: 1100000, allInMalang: 1550000 },
    'innova-zenix': { lepasKunciHarian: 750000, lepasKunciMingguan: 4800000, driver: 950000, allInKota: 1250000, allInMalang: 1750000 },
    'byd-m6': { lepasKunciHarian: 700000, lepasKunciMingguan: 4500000, driver: 900000, allInKota: 1150000, allInMalang: 1650000 },
    'hiace-commuter': { lepasKunciHarian: 950000, lepasKunciMingguan: 6200000, driver: 1150000, allInKota: 1500000, allInMalang: 2100000 },
    'alphard-vip': { lepasKunciHarian: 2200000, lepasKunciMingguan: 14000000, driver: 2500000, allInKota: 2900000, allInMalang: 3600000 },
    'isuzu-elf': { lepasKunciHarian: 1050000, lepasKunciMingguan: 6800000, driver: 1250000, allInKota: 1650000, allInMalang: 2250000 }
  });

  const [isEditingPrices, setIsEditingPrices] = useState<boolean>(false);

  const selectedCar = RENTAL_FLEET.find((c) => c.id === selectedCarId) || RENTAL_FLEET[0];
  const activeCarRates = customRates[selectedCar.id] || {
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
    <section id="rental-mobil" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-amber-100 text-amber-800 mb-3 uppercase tracking-wider">
            <Car className="w-3.5 h-3.5" /> BosHoliday Trans
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Paket Rental Mobil &amp; Skema Harga Fleksibel
          </h2>
          <p className="mt-2.5 text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
            Pilihan armada prima untuk operasional harian, perjalanan dinas kantor di Surabaya-Sidoarjo, jemputan VIP Bandara Juanda, hingga wisata Bromo &amp; Malang.
          </p>
        </div>

        {/* 3 Rental Schemes Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-5xl mx-auto mb-8">
          <button
            onClick={() => setActiveScheme('lepasKunci')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeScheme === 'lepasKunci'
                ? 'bg-amber-500 text-white border-amber-600 shadow-lg shadow-amber-500/20'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Key className="w-4 h-4" />
              <span className="font-black text-sm">1. Lepas Kunci</span>
            </div>
            <p className={`text-xs ${activeScheme === 'lepasKunci' ? 'text-amber-100' : 'text-slate-500'}`}>
              Harian 24 Jam & Mingguan. Bebas rute dengan privasi maksimal.
            </p>
          </button>

          <button
            onClick={() => setActiveScheme('mobilDriver')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeScheme === 'mobilDriver'
                ? 'bg-amber-500 text-white border-amber-600 shadow-lg shadow-amber-500/20'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <UserCheck className="w-4 h-4" />
              <span className="font-black text-sm">2. Mobil + Driver</span>
            </div>
            <p className={`text-xs ${activeScheme === 'mobilDriver' ? 'text-amber-100' : 'text-slate-500'}`}>
              Area Dalam Kota Sidoarjo & Surabaya (12 Jam / Per Hari).
            </p>
          </button>

          <button
            onClick={() => setActiveScheme('allIn')}
            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
              activeScheme === 'allIn'
                ? 'bg-amber-500 text-white border-amber-600 shadow-lg shadow-amber-500/20'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Fuel className="w-4 h-4" />
              <span className="font-black text-sm">3. Paket All-In</span>
            </div>
            <p className={`text-xs ${activeScheme === 'allIn' ? 'text-amber-100' : 'text-slate-500'}`}>
              Mobil + Driver + BBM + Tol + Parkir (Rute Juanda/Malang/Bromo).
            </p>
          </button>
        </div>

        {/* Business Owner Pricing Customizer Bar */}
        <div className="mb-8 p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
            <SlidersHorizontal className="w-4 h-4 text-amber-700" />
            <span>Mode Pemilik Bisnis: Sesuaikan atau isi angka harga placeholder [Rp XX.XXX] di bawah ini secara instan:</span>
          </div>
          <button
            onClick={() => setIsEditingPrices(!isEditingPrices)}
            className="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white shadow-xs transition-all cursor-pointer"
          >
            {isEditingPrices ? 'Selesai Edit Tarif' : 'Ubah Tarif Placeholder'}
          </button>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {RENTAL_FLEET.map((car) => {
            const isSelected = selectedCar.id === car.id;
            const rates = customRates[car.id] || {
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
                    ? 'bg-amber-50/40 border-amber-500 shadow-xl ring-2 ring-amber-500/20'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div>
                  {/* Car Image */}
                  <div className="relative h-44 rounded-xl overflow-hidden bg-slate-100 mb-4 border border-slate-100">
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

                  <h3 className="font-black text-slate-900 text-base leading-tight">
                    {car.name}
                  </h3>
                  <div className="text-xs text-slate-500 mt-1">{car.transmission}</div>

                  {/* Specs */}
                  <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-slate-600 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-600" />
                      <span>{car.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Luggage className="w-3.5 h-3.5 text-amber-600" />
                      <span>{car.luggage}</span>
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="mt-3 space-y-1">
                    {car.features.slice(0, 2).map((feat, i) => (
                      <div key={i} className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price display & editor */}
                  <div className="mt-5 pt-3 border-t border-slate-100">
                    {isEditingPrices ? (
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Tarif ({activeScheme}):</label>
                        <input
                          type="number"
                          step="25000"
                          value={
                            activeScheme === 'lepasKunci'
                              ? rates.lepasKunciHarian
                              : activeScheme === 'mobilDriver'
                              ? rates.driver
                              : allInRoute === 'dalamKota' ? rates.allInKota : rates.allInMalang
                          }
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setCustomRates((prev) => ({
                              ...prev,
                              [car.id]: {
                                ...rates,
                                ...(activeScheme === 'lepasKunci' ? { lepasKunciHarian: val } : {}),
                                ...(activeScheme === 'mobilDriver' ? { driver: val } : {}),
                                ...(activeScheme === 'allIn' && allInRoute === 'dalamKota' ? { allInKota: val } : {}),
                                ...(activeScheme === 'allIn' && allInRoute === 'malangBromo' ? { allInMalang: val } : {}),
                              }
                            }));
                          }}
                          className="w-full text-xs font-mono font-bold px-2 py-1 bg-white border border-amber-400 rounded-md focus:outline-hidden"
                        />
                      </div>
                    ) : (
                      <>
                        <div className="text-[11px] text-slate-400 font-medium">Mulai Dari</div>
                        <div className="text-lg font-black text-amber-600">
                          {formatRupiah(displayedPrice)}
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium">{displayedLabel}</div>
                      </>
                    )}
                  </div>
                </div>

                <button
                  className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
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
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-3">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> Kalkulator Estimasi Tarif Sewa
              </div>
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
                  <p>✓ Driver ramah & berpengalaman • Jam operasional 12 jam/hari • Driver hafal jalur tikus Sidoarjo & Surabaya</p>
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
                  Total Estimasi Investasi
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
                  <span>Kunci Jadwal & Pesan via WhatsApp</span>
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
            <h3 className="text-xl font-black text-slate-900 flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-600" />
              <span>Syarat & Ketentuan Sewa (S&K) BosHoliday Trans</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Aturan sewa profesional demi kenyamanan, keselamatan, dan kejelasan hukum kedua belah pihak.
            </p>
          </div>

          <div className="space-y-3">
            {RENTAL_TERMS.map((term, idx) => {
              const isOpen = openTermsIdx === idx;
              return (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50"
                >
                  <button
                    onClick={() => setOpenTermsIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-left font-bold text-sm text-slate-800 hover:bg-slate-100/70 transition-colors cursor-pointer"
                  >
                    <span>{term.title}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 bg-white border-t border-slate-100">
                      <ul className="space-y-2 text-xs text-slate-600">
                        {term.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <span className="text-amber-600 font-bold shrink-0 mt-0.5">•</span>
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
