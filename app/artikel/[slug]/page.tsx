import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Clock,
  Phone,
  MapPin,
  ArrowRight,
  Car,
} from 'lucide-react';
import { SEO_ARTICLES, getArticleBySlug } from '@/lib/articles';
import { SITE_URL } from '@/lib/site-url';
import { ThemeToggle } from '@/components/ThemeToggle';

export async function generateStaticParams() {
  return SEO_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const siteUrl = SITE_URL;
  const url = `${siteUrl}/artikel/${article.slug}`;

  return {
    title: `${article.title} | BosHoliday`,
    description: article.excerpt,
    keywords: article.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      siteName: 'BosHoliday',
      locale: 'id_ID',
      type: 'article',
      publishedTime: article.publishedAt,
      images: [
        {
          url: article.coverImage,
          width: 1200,
          height: 630,
          alt: article.coverAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: [article.coverImage],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const otherArticles = SEO_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const waHref = `https://wa.me/6281299019942?text=${encodeURIComponent(
    `Halo Admin BosHoliday, saya baru baca artikel "${article.title}". Mau tanya jadwal armada atau paket yang tersedia.`
  )}`;

  const siteUrl = SITE_URL;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: `${siteUrl}${article.coverImage}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Organization',
      name: 'BosHoliday',
    },
    publisher: {
      '@type': 'Organization',
      name: 'BosHoliday',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/assets/logo-bosholiday.webp`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/artikel/${article.slug}`,
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#panduan-perjalanan"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <article className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          {/* Cover Photo */}
          <div className="relative h-56 sm:h-80 w-full bg-slate-900">
            <Image
              src={article.coverImage}
              alt={article.coverAlt}
              fill
              className="object-cover"
              priority
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="p-6 sm:p-10">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-4">
              <span className="text-amber-700 dark:text-amber-400 font-extrabold text-[11px] uppercase tracking-wider">
                {article.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {article.readTime}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
              {article.title}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed border-l-4 border-amber-500 pl-4 bg-amber-50/40 dark:bg-amber-500/10 py-2 rounded-r-lg">
              {article.excerpt}
            </p>

            {/* Article Body */}
            <div className="mt-8 space-y-7 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {article.sections.map((section, idx) => (
                <section key={idx} className="space-y-3">
                  {section.heading && (
                    <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white pt-2">
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </section>
              ))}
            </div>

            {/* Related Local Service Links */}
            <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Layanan Terkait Area Sidoarjo &amp; Surabaya</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {article.relatedLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-500/20 text-slate-800 dark:text-slate-200 hover:text-amber-900 dark:hover:text-amber-300 text-xs font-bold transition-colors"
                  >
                    <Car className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Direct CTA Box */}
            <div className="mt-8 p-6 rounded-2xl bg-slate-900 dark:bg-slate-800/90 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-800 dark:border-slate-700">
              <div>
                <h3 className="font-black text-base sm:text-lg">
                  Butuh Mobil atau Paket Tour di Sidoarjo &amp; Juanda?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Konsultasikan jam jemput dan jumlah penumpang langsung dengan admin kami — gratis antar-jemput Bandara Juanda.
                </p>
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl shadow-lg shadow-emerald-600/25 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Chat WhatsApp +62 812-9901-9942</span>
              </a>
            </div>
          </div>
        </article>

        {/* Other Articles */}
        <section className="mt-10">
          <h2 className="text-lg font-black text-slate-900 dark:text-white mb-4">
            Baca Juga Catatan Perjalanan Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                href={`/artikel/${other.slug}`}
                className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                    {other.category}
                  </span>
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-sm mt-1 leading-snug line-clamp-2">
                    {other.title}
                  </h3>
                </div>
                <div className="mt-3 text-xs font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                  <span>Baca</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
