'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SEO_ARTICLES } from '@/lib/articles';
import { Clock, ArrowRight } from 'lucide-react';

export function ArticlesSection() {
  return (
    <section id="panduan-perjalanan" className="py-12 sm:py-16 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Panduan Rute Sidoarjo, Juanda &amp; Tips Pilih Armada
          </h2>
          <p className="mt-2.5 text-slate-600 dark:text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
            Berbagi pengalaman langsung dari jalanan seputar titik jemput Bandara Juanda, kondisi rute Sidoarjo–Surabaya, sampai persiapan liburan rombongan ke Malang dan Bromo.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEO_ARTICLES.map((article, idx) => (
            <Link
              key={article.slug}
              href={`/artikel/${article.slug}`}
              className={`group rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-800/90 hover:border-amber-400 dark:hover:border-amber-500/60 hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <Image
                    src={article.coverImage}
                    alt={article.coverAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-black text-slate-900 dark:text-white text-base leading-snug group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-400">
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
