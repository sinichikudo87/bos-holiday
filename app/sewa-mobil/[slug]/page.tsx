import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  MapPin,
  Car,
  Phone,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Plane,
  Users,
  Settings,
  ChevronRight,
} from 'lucide-react';
import {
  getAllSeoSlugs,
  parseSeoSlug,
  SEO_LOCATIONS,
  SEO_VEHICLES,
} from '@/lib/seo-routes';
import { SITE_URL } from '@/lib/site-url';
import { ThemeToggle } from '@/components/ThemeToggle';

export async function generateStaticParams() {
  return getAllSeoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseSeoSlug(slug);
  if (!parsed) {
    return {};
  }

  const siteUrl = SITE_URL;
  const { location, vehicle } = parsed;
  const pageUrl = `${siteUrl}/sewa-mobil/${slug}`;

  if (vehicle) {
    const title = `Sewa Mobil ${location.name} ${vehicle.name} - BosHoliday`;
    const description = `Layanan ${location.keywordBase} ${vehicle.keywordTerm} 24 jam bersama BosHoliday Trans. Armada ${vehicle.name} bersih, driver ramah, lepas kunci & All-In Juanda.`;
    const keywords = [
      `${location.keywordBase} ${vehicle.keywordTerm}`,
      ...vehicle.altKeywordTerms.map((alt) => `${location.keywordBase} ${alt}`),
      location.keywordBase,
      `rental mobil ${location.name.toLowerCase()} ${vehicle.keywordTerm}`,
      'BosHoliday Trans',
    ];

    return {
      title,
      description,
      keywords,
      alternates: { canonical: pageUrl },
      openGraph: {
        title,
        description,
        url: pageUrl,
        siteName: 'BosHoliday',
        locale: 'id_ID',
        type: 'website',
        images: [{ url: vehicle.image, width: 1200, height: 630, alt: title }],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [vehicle.image],
      },
    };
  }

  const title = `Sewa & Rental Mobil ${location.name} 24 Jam - BosHoliday`;
  const description = `Pusat ${location.keywordBase} terpercaya: Avanza, Xenia, Xpander, Innova, HiAce Commuter & Premio, Elf Long, Fortuner, Alphard. Gratis antar-jemput Juanda.`;
  const keywords = [
    location.keywordBase,
    `rental mobil ${location.name.toLowerCase()}`,
    ...SEO_VEHICLES.map((v) => `${location.keywordBase} ${v.keywordTerm}`),
    'BosHoliday',
  ];

  return {
    title,
    description,
    keywords,
    alternates: { canonical: pageUrl },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'BosHoliday',
      locale: 'id_ID',
      type: 'website',
      images: [
        {
          url: '/assets/fleet/innova-zenix-juanda.webp',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}

export default async function LocalSeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseSeoSlug(slug);
  if (!parsed) {
    notFound();
  }

  const { location, vehicle } = parsed;
  const headline = vehicle
    ? `Sewa Mobil ${location.name} ${vehicle.name}`
    : `Sewa Mobil ${location.name} & Sekitarnya`;

  const waMessage = vehicle
    ? `Halo Admin BosHoliday, saya ingin tanya tarif & ketersediaan ${location.keywordBase} ${vehicle.name}.`
    : `Halo Admin BosHoliday, saya butuh layanan ${location.keywordBase}. Mohon info unit yang tersedia.`;

  const waHref = `https://wa.me/6281299019942?text=${encodeURIComponent(waMessage)}`;

  const siteUrl = SITE_URL;

  const pageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: `${headline} - BosHoliday Trans`,
    url: `${siteUrl}/sewa-mobil/${slug}`,
    telephone: '+62-812-9901-9942',
    email: 'bosholiday10@gmail.com',
    areaServed: [location.name, 'Sidoarjo', 'Surabaya', 'Bandara Juanda'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Waru Wedoro Candi RT 2 RW 4',
      addressLocality: 'Sidoarjo',
      addressRegion: 'Jawa Timur',
      postalCode: '61256',
      addressCountry: 'ID',
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }}
      />

      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda BosHoliday</span>
          </Link>

          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* Hero Card */}
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" /> Area Layanan {location.name}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                {headline}
              </h1>
              <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
                {location.descriptionNote}{' '}
                {vehicle
                  ? `Tersedia unit ${vehicle.name} (${vehicle.seats}) terawat, bersih, dingin, dan siap jalan kapan saja untuk skema Lepas Kunci, Mobil + Driver, maupun All-In.`
                  : `Tersedia armada lengkap mulai dari MPV keluarga (Avanza, Xenia, Xpander, Ertiga), SUV (Fortuner, Hilux), VIP (Alphard New & Transformer), hingga rombongan (HiAce Commuter, HiAce Premio, Elf Long, Elf Short, Sprinter, dan Blindvan).`}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg shadow-emerald-600/25 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Booking {vehicle ? vehicle.name : location.name} Sekarang</span>
                </a>
                <Link
                  href="/#rental-mobil"
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all"
                >
                  <Car className="w-4 h-4 text-amber-400" />
                  <span>Lihat Kalkulator Tarif</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-slate-700 bg-slate-950">
                <Image
                  src={vehicle ? vehicle.image : '/assets/fleet/innova-zenix-juanda.webp'}
                  alt={headline}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {vehicle && (
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{vehicle.seats}</span>
                  </div>
                  <div className="bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{vehicle.transmission}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Keunggulan Layanan */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
            <Plane className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-2" />
            <h2 className="font-black text-slate-900 dark:text-white text-sm sm:text-base">
              Gratis Antar-Jemput Bandara Juanda
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Siap antar dan jemput ke Terminal 1 &amp; Terminal 2 Bandara Internasional Juanda maupun alamat Anda di {location.name}.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mb-2" />
            <h2 className="font-black text-slate-900 dark:text-white text-sm sm:text-base">
              Unit Bersih, Wangi &amp; Terawat
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Seluruh armada rutin servis berkala dan dibersihkan sebelum penyerahan demi kenyamanan perjalanan keluarga maupun dinas.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-2" />
            <h2 className="font-black text-slate-900 dark:text-white text-sm sm:text-base">
              Pilihan Skema Sewa Fleksibel
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Tersedia paket Lepas Kunci 24 jam, Mobil + Driver berpengalaman, serta paket All-In (BBM + Tol + Parkir).
            </p>
          </div>
        </section>

        {/* Pilihan Armada untuk Area Ini */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mb-2">
            Pilihan Armada Sewa Mobil Area {location.name}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5">
            Pilih jenis kendaraan yang sesuai dengan kebutuhan perjalanan Anda di wilayah {location.name}:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SEO_VEHICLES.map((v) => {
              const isCurrent = vehicle?.slug === v.slug;
              return (
                <Link
                  key={v.slug}
                  href={`/sewa-mobil/${location.slug}-${v.slug}`}
                  className={`p-3.5 rounded-xl border text-xs flex items-center justify-between transition-all ${
                    isCurrent
                      ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-500 text-amber-900 dark:text-amber-300 font-bold'
                      : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-400 dark:hover:border-amber-500 hover:bg-amber-50/40 dark:hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      Sewa {v.name} {location.name}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{v.seats}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Jangkauan Wilayah Lainnya */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mb-4">
            Wilayah Layanan Lainnya di Sidoarjo, Juanda &amp; Surabaya
          </h2>
          <div className="flex flex-wrap gap-2">
            {SEO_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/sewa-mobil/${vehicle ? `${loc.slug}-${vehicle.slug}` : loc.slug}`}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  loc.slug === location.slug
                    ? 'bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 border-slate-900 dark:border-amber-500'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:text-amber-700 dark:hover:text-amber-400'
                }`}
              >
                Sewa Mobil {loc.name}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
