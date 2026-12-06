'use client';

import React, { useState } from 'react';
import { 
  Plane, 
  Car, 
  MapPin, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Send, 
  Shield,
  Star
} from 'lucide-react';

interface HeroSectionProps {
  onExploreTours: () => void;
  onExploreRental: () => void;
}

export function HeroSection({ onExploreTours, onExploreRental }: HeroSectionProps) {
  const [serviceType, setServiceType] = useState<'rental' | 'tour'>('rental');
  const [pickupLocation, setPickupLocation] = useState('Bandara Juanda Terminal 1 (Kedatangan Domestik)');
  const [selectedDate, setSelectedDate] = useState('2026-10-25');
  const [carChoice, setCarChoice] = useState('Toyota Innova Reborn');
  const [tourChoice, setTourChoice] = useState('Half-Day Jelajah Delta Kilat');
  const [customerName, setCustomerName] = useState('');

  const generateWhatsAppUrl = () => {
    let text = `Halo Admin BosHoliday! Saya ingin melakukan reservasi:\n`;
    if (customerName) {
      text += `• Nama: ${customerName}\n`;
    }
    if (serviceType === 'rental') {
      text += `• Layanan: Rental Mobil BosHoliday Trans\n`;
      text += `• Pilihan Armada: ${carChoice}\n`;
      text += `• Lokasi Jemput: ${pickupLocation}\n`;
      text += `• Tanggal: ${selectedDate}\n`;
      text += `Mohon info ketersediaan unit dan penawaran terbaiknya. Terima kasih!`;
    } else {
      text += `• Layanan: Paket Wisata BosHoliday Tour\n`;
      text += `• Pilihan Paket: ${tourChoice}\n`;
      text += `• Titik Kumpul/Jemput: ${pickupLocation}\n`;
      text += `• Tanggal Tour: ${selectedDate}\n`;
      text += `Mohon info harga paket rombongan dan fasilitasnya. Terima kasih!`;
    }

    return `https://wa.me/6281299019942?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Decorative backdrop elements */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Hero Kicker */}
        <p className="text-center text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">
          Sidoarjo • Surabaya • Bandara Juanda
        </p>

        {/* Hero Headline */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-white leading-[1.2]">
            Jelajahi Pesona Delta &amp; Nikmati Rental Mobil Nyaman bersama{' '}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent">
              BosHoliday
            </span>
          </h1>
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Spesialis paket wisata otentik Kabupaten Sidoarjo (Bahari Tlocor, Candi Pari, Kuliner Kupang) dan rental mobil lepas kunci, supir, hingga All-In rute Bandara Juanda, Surabaya, Malang &amp; Bromo.
          </p>

          {/* Quick Action Buttons */}
          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onExploreRental}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Car className="w-4 h-4" /> Lihat Armada &amp; Harga Rental
            </button>
            <button
              onClick={onExploreTours}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm border border-slate-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-amber-400" /> 3 Paket Wisata Sidoarjo
            </button>
          </div>
        </div>

        {/* Interactive Fast Booking Engine */}
        <div className="max-w-6xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-7 text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-slate-800 transition-colors">
          
          {/* Service Selector Tabs */}
          <div className="flex flex-col sm:flex-row border-b border-slate-200 dark:border-slate-800 pb-4 mb-5 gap-2.5 sm:gap-3">
            <button
              onClick={() => setServiceType('rental')}
              className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                serviceType === 'rental'
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Car className="w-4 h-4 shrink-0" />
              <span>Rental Mobil</span>
            </button>

            <button
              onClick={() => setServiceType('tour')}
              className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                serviceType === 'tour'
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>Paket Tour Wisata</span>
            </button>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            
            {/* Lokasi Jemput */}
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5 whitespace-nowrap">
                <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Lokasi Penjemputan</span>
              </label>
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full h-11 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-xl px-3 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
              >
                <option value="Bandara Juanda Terminal 1 (Kedatangan Domestik)">Bandara Juanda T1</option>
                <option value="Bandara Juanda Terminal 2 (Internasional)">Bandara Juanda T2</option>
                <option value="Stasiun Sidoarjo Kota">Stasiun Sidoarjo Kota</option>
                <option value="Stasiun Gubeng / Wonokromo Surabaya">Stasiun Surabaya</option>
                <option value="Hotel di Sidoarjo / Surabaya">Hotel Sidoarjo / Surabaya</option>
                <option value="Alamat Rumah / Kantor Pemesan">Alamat Khusus (Rumah/Kantor)</option>
              </select>
            </div>

            {/* Tanggal Layanan */}
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5 whitespace-nowrap">
                <Calendar className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Tanggal Perjalanan</span>
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full h-11 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-xl px-3 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            {/* Pilihan Unit / Tour */}
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5 whitespace-nowrap">
                {serviceType === 'rental' ? <Car className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" /> : <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />}
                <span>{serviceType === 'rental' ? 'Pilihan Mobil' : 'Pilihan Paket Tour'}</span>
              </label>
              {serviceType === 'rental' ? (
                <select
                  value={carChoice}
                  onChange={(e) => setCarChoice(e.target.value)}
                  className="w-full h-11 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-xl px-3 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                >
                  <option value="Toyota Innova Reborn">Innova Reborn Diesel (VIP Nyaman)</option>
                  <option value="Toyota Kijang Innova Zenix">Innova Zenix (Modern &amp; Senyap)</option>
                  <option value="BYD M6 Electric MPV">BYD M6 EV (Mobil Listrik Hemat)</option>
                  <option value="Toyota HiAce Premio">Toyota HiAce (Rombongan 12-15 Seat)</option>
                  <option value="Isuzu Elf Long Pariwisata">Isuzu Elf Long (Rombongan 17-19 Seat)</option>
                  <option value="Toyota Alphard VIP">Toyota Alphard (Eksekutif VVIP)</option>
                </select>
              ) : (
                <select
                  value={tourChoice}
                  onChange={(e) => setTourChoice(e.target.value)}
                  className="w-full h-11 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-xl px-3 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
                >
                  <option value="Half-Day Jelajah Delta Kilat">Half-Day Tlocor &amp; Sarinah (5-6 Jam)</option>
                  <option value="Full-Day Wonderful Sidoarjo Heritage & Industry">Full-Day Candi &amp; Tanggulangin (10 Jam)</option>
                  <option value="Jelajah Rasa & Budaya Sidoarjo">Jelajah Kuliner &amp; Budaya Sidoarjo</option>
                </select>
              )}
            </div>

            {/* Nama Pemesan */}
            <div className="flex flex-col">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5 whitespace-nowrap">
                Nama / Instansi
              </label>
              <input
                type="text"
                placeholder="Contoh: Witak"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full h-11 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 rounded-xl px-3 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

          </div>

          {/* Submit to WhatsApp */}
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Konfirmasi Cepat Tanpa Antre
              </span>
              <span className="hidden sm:inline">•</span>
              <span>Bisa Request Jam Jemput Khusus</span>
            </div>

            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Cek Jadwal &amp; Pesan via WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Trust Badges */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-6xl mx-auto text-center">
          <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 sm:p-4 rounded-xl backdrop-blur-sm">
            <div className="text-amber-400 font-extrabold text-xl sm:text-2xl">24/7</div>
            <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-1">Standby Bandara Juanda</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 sm:p-4 rounded-xl backdrop-blur-sm">
            <div className="text-amber-400 font-extrabold text-xl sm:text-2xl flex items-center justify-center gap-1">
              4.9 <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-1">Kepuasan Pelanggan</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 sm:p-4 rounded-xl backdrop-blur-sm">
            <div className="text-amber-400 font-extrabold text-xl sm:text-2xl">100%</div>
            <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-1">Armada Bersih &amp; Prima</div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/60 p-3.5 sm:p-4 rounded-xl backdrop-blur-sm">
            <div className="text-amber-400 font-extrabold text-xl sm:text-2xl flex items-center justify-center gap-1">
              <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400 font-medium mt-1">Driver Berpengalaman</div>
          </div>
        </div>

      </div>
    </section>
  );
}
