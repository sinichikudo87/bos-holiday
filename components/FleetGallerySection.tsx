'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FLEET_GALLERY, FleetGalleryItem } from '@/lib/data';
import { Camera, MapPin, X, Maximize2, Send } from 'lucide-react';

export function FleetGallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [selectedItem, setSelectedItem] = useState<FleetGalleryItem | null>(null);

  const categories = ['Semua', 'Bandara Juanda', 'Tour Wisata', 'Armada VIP', 'EV & Modern'];

  const filteredItems =
    activeCategory === 'Semua'
      ? FLEET_GALLERY
      : FLEET_GALLERY.filter((item) => item.category === activeCategory);

  return (
    <section id="galeri-armada" className="py-12 sm:py-16 bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-3 uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5 text-amber-400" /> Dokumentasi Asli BosHoliday
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight">
            Galeri Armada Nyata &amp; Penjemputan Lapangan
          </h2>
          <p className="mt-2.5 text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
            Bukti unit asli BosHoliday yang bersih, terawat, dan aktif melayani penjemputan di Bandara Juanda, hotel Sidoarjo–Surabaya, hingga tur wisata Malang &amp; Batu.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-amber-500/60 transition-all cursor-pointer shadow-lg ${
                idx === 0 && filteredItems.length === 8 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className={`relative w-full overflow-hidden ${idx === 0 && filteredItems.length === 8 ? 'h-72 sm:h-80' : 'h-64 sm:h-72'}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {item.category}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-slate-900/70 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-1.5 text-[11px] text-amber-300 font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl"
          >
            <div className="relative w-full h-80 sm:h-[460px] bg-black">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white flex items-center justify-center border border-slate-700 cursor-pointer"
                aria-label="Tutup pratinjau"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedItem.location}</span>
                </div>
                <h4 className="text-lg font-black text-white">{selectedItem.title}</h4>
                <p className="text-xs text-slate-300 mt-1">{selectedItem.caption}</p>
              </div>
              <a
                href={`https://wa.me/6281299019942?text=${encodeURIComponent(`Halo BosHoliday, saya tertarik memesan armada seperti pada foto: ${selectedItem.title}. Mohon info jadwal tersedia.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg shadow-emerald-600/20 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Pesan Armada Ini</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
