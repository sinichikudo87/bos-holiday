'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SEO_ARTICLES } from '@/lib/articles';
import { BookOpen, Clock, ArrowRight, User } from 'lucide-react';

export function ArticlesSection() {
  return (
    <section id="panduan-perjalanan" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-amber-100 text-amber-800 mb-3 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" /> Catatan Perjalanan &amp; Tips Lapangan
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">
            Panduan Rute Sidoarjo, Juanda &amp; Tips Pilih Armada
          </h2>
          <p className="mt-2.5 text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
            Berbagi pengalaman langsung dari jalanan seputar titik jemput Bandara Juanda, kondisi rute Sidoarjo–Surabaya, sampai persiapan liburan rombongan ke Malang dan Bromo.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEO_ARTICLES.map((article, idx) => (
            <Link
              key={article.slug}
              href={`/artikel/${article.slug}`}
              className={`group rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-amber-400 hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={article.coverImage}
                    alt={article.coverAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      {article.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 truncate">
                      <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{article.author}</span>
                    </span>
                  </div>

                  <h3 className="font-black text-slate-900 text-base leading-snug group-hover:text-amber-700 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-amber-700">
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
