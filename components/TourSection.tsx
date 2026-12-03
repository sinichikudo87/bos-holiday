'use client';

import React, { useState, useRef } from 'react';
import { 
  TOUR_PACKAGES, 
  TourPackage 
} from '@/lib/data';
import { 
  Clock, 
  MapPin, 
  Users, 
  Check, 
  X, 
  Car, 
  Calendar, 
  Send, 
  Copy, 
  CheckCheck,
  ChevronRight,
  Compass
} from 'lucide-react';

export function TourSection() {
  const [selectedPackage, setSelectedPackage] = useState<TourPackage>(TOUR_PACKAGES[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const handleSelectPackage = (pkg: TourPackage, scrollToDetail = false) => {
    setSelectedPackage(pkg);
    if (scrollToDetail) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const handleCopyItinerary = (pkg: TourPackage) => {
    let text = `*${pkg.name}*\n${pkg.subtitle}\nDurasi: ${pkg.duration}\nTarget: ${pkg.targetMarket}\n\n*ITINERARY:* \n`;
    pkg.itinerary.forEach((item) => {
      text += `• ${item.time}: ${item.activity} (${item.notes})\n`;
    });
    text += `\n*Fasilitas Termasuk (Inclusive):*\n`;
    pkg.inclusive.forEach((inc) => (text += `✓ ${inc}\n`));
    text += `\n*Tidak Termasuk (Exclusive):*\n`;
    pkg.exclusive.forEach((exc) => (text += `✗ ${exc}\n`));
    text += `\n*Estimasi Harga:* ${pkg.estimatedPrice}\n*Info Pemesanan BosHoliday:* 0812-9901-9942`;

    navigator.clipboard.writeText(text);
    setCopiedId(pkg.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const getWhatsAppBookUrl = (pkg: TourPackage) => {
    const text = `Halo Admin BosHoliday Tour! Saya tertarik memesan paket wisata: *${pkg.name}* (${pkg.duration}). Mohon informasi ketersediaan tanggal dan detail penjemputan. Terima kasih!`;
    return `https://wa.me/6281299019942?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="paket-wisata" className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-amber-100 text-amber-800 mb-3 uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" /> BosHoliday Tour
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Pilihan Paket Wisata Eksklusif Sidoarjo
          </h2>
          <p className="mt-2.5 text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
            Rasakan pesona otentik Kabupaten Delta dengan penjemputan utama dari Bandara Juanda, Stasiun Sidoarjo, maupun Hotel. Rute terencana, bebas lelah, dan penuh wawasan.
          </p>
        </div>

        {/* 3 Package Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {TOUR_PACKAGES.map((pkg) => {
            const isSelected = selectedPackage.id === pkg.id;
            return (
              <div
                key={pkg.id}
                onClick={() => handleSelectPackage(pkg, true)}
                className={`cursor-pointer rounded-2xl p-5 transition-all text-left border relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-amber-500 shadow-xl shadow-amber-500/10 ring-2 ring-amber-500/30'
                    : 'bg-white/80 border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60">
                      {pkg.badge}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-600" /> {pkg.duration.split('(')[0]}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 mt-2 line-clamp-1">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {pkg.subtitle}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
                    <div className="flex items-center gap-1.5 font-medium text-slate-700">
                      <Users className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="truncate">Target: {pkg.targetMarket}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Car className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">Armada: {pkg.recommendedArmada}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between pt-3 border-t border-slate-100">
                  <div>
                    <span className="text-[11px] text-slate-400 block font-medium">Estimasi Biaya</span>
                    <span className="text-xs font-extrabold text-amber-600">{pkg.estimatedPrice}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectPackage(pkg, true);
                    }}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-xs'
                        : 'bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-800'
                    }`}
                  >
                    <span>Detail</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Package Detailed Breakdown */}
        <div
          id="tour-detail-panel"
          ref={detailRef}
          className="scroll-mt-28 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden"
        >
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-amber-500 text-slate-950 font-black text-xs px-3 py-0.5 rounded-full uppercase">
                    Paket Terpilih
                  </span>
                  <span className="text-slate-300 text-xs flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" /> Durasi: {selectedPackage.duration}
                  </span>
                </div>
                <h3 className="text-lg sm:text-2xl font-black text-white tracking-tight">
                  {selectedPackage.name}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
                  {selectedPackage.subtitle}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-amber-300">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Titik Jemput: {selectedPackage.pickupPoint}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleCopyItinerary(selectedPackage)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center gap-2 transition-all cursor-pointer"
                >
                  {copiedId === selectedPackage.id ? (
                    <>
                      <CheckCheck className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">Itinerary Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin Itinerary</span>
                    </>
                  )}
                </button>

                <a
                  href={getWhatsAppBookUrl(selectedPackage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md shadow-emerald-600/30 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Pesan Paket via WA</span>
                </a>
              </div>
            </div>
          </div>

          {/* Package Body: Itinerary & Inclusions */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Jam demi Jam Itinerary (7 Cols) */}
            <div className="lg:col-span-7">
              <h4 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span>Rundown & Itinerary Jam demi Jam (Juanda / Sidoarjo)</span>
              </h4>

              <div className="relative pl-6 sm:pl-8 border-l-2 border-amber-200 space-y-6">
                {selectedPackage.itinerary.map((item, idx) => (
                  <div key={idx} className="relative group">
                    {/* Stepper Dot */}
                    <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-white border-2 border-amber-500 flex items-center justify-center text-[10px] font-black text-amber-600 shadow-xs">
                      {idx + 1}
                    </div>

                    <div className="bg-slate-50 group-hover:bg-amber-50/50 p-4 rounded-xl border border-slate-100 group-hover:border-amber-200 transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded-md font-mono">
                          {item.time}
                        </span>
                      </div>
                      <h5 className="font-extrabold text-slate-800 text-sm sm:text-base">
                        {item.activity}
                      </h5>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {item.notes}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Destinasi Utama Summary */}
              <div className="mt-8 p-4 rounded-2xl bg-amber-50/80 border border-amber-200">
                <h5 className="text-xs font-black text-amber-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-700" /> Destinasi Utama yang Dikunjungi
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {selectedPackage.destinations.map((dest, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{dest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Target Pasar & Inclusive/Exclusive (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Target Market Card */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2 mb-2 text-amber-700 font-extrabold text-xs uppercase tracking-wider">
                  <Users className="w-4 h-4" /> Rekomendasi Target Pasar
                </div>
                <div className="font-black text-slate-900 text-base">
                  {selectedPackage.targetMarket}
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {selectedPackage.targetMarketDesc}
                </p>
              </div>

              {/* Inclusive Checklist */}
              <div className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-200/80">
                <h5 className="text-xs font-extrabold text-emerald-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" /> Fasilitas Termasuk (Inclusive)
                </h5>
                <ul className="space-y-2 text-xs text-emerald-950 font-medium">
                  {selectedPackage.inclusive.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exclusive Checklist */}
              <div className="bg-rose-50/50 p-5 rounded-2xl border border-rose-200/70">
                <h5 className="text-xs font-extrabold text-rose-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <X className="w-4 h-4 text-rose-600" /> Tidak Termasuk (Exclusive)
                </h5>
                <ul className="space-y-2 text-xs text-rose-950 font-medium">
                  {selectedPackage.exclusive.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <X className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Booking Callout */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-500/20">
                <div className="text-xs text-amber-100 font-semibold uppercase">Estimasi Investasi Tour</div>
                <div className="text-xl sm:text-2xl font-black mt-1">
                  {selectedPackage.estimatedPrice}
                </div>
                <p className="text-xs text-amber-100 mt-1">
                  *Harga fleksibel mengikuti kuota peserta & request khusus instansi.
                </p>
                <a
                  href={getWhatsAppBookUrl(selectedPackage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full bg-white text-slate-900 hover:bg-amber-50 font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Klaim Diskon Rombongan BosHoliday</span>
                </a>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
