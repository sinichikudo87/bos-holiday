import type { Metadata } from 'next';
import './globals.css';
import { getAllKeywordStrings, SEO_LOCATIONS, SEO_VEHICLES } from '@/lib/seo-routes';
import { SITE_URL } from '@/lib/site-url';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = SITE_URL;

  return {
    metadataBase: new URL(siteUrl),
    title: 'BosHoliday - Tour Wisata & Rental Mobil Sidoarjo Juanda',
    description:
      'Rental Mobil Sidoarjo Surabaya & Antar Jemput Bandara Juanda 24 Jam bersama BosHoliday. Tersedia paket Tour Bahari Tlocor, Candi Pari & Bromo.',
  keywords: [
    'rental mobil sidoarjo',
    'sewa mobil bandara juanda',
    'rental mobil juanda murah',
    'paket wisata sidoarjo',
    'wisata bahari tlocor sidoarjo',
    'sewa innova reborn sidoarjo',
    'sewa hiace sidoarjo surabaya',
    'sewa elf long sidoarjo',
    'travel juanda malang batu',
    'BosHoliday',
    'BosHoliday trans',
    ...getAllKeywordStrings(),
  ],
  authors: [{ name: 'BosHoliday Indonesia' }],
  creator: 'BosHoliday Sidoarjo',
  publisher: 'BosHoliday',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: 'BosHoliday - Tour Wisata & Rental Mobil Sidoarjo Juanda',
    description:
      'Partner perjalanan terpercaya di Sidoarjo, Surabaya & Bandara Juanda. Tersedia paket tour wisata, sewa lepas kunci, driver, dan All-In.',
    url: siteUrl,
    siteName: 'BosHoliday',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: '/assets/fleet/innova-zenix-juanda.webp',
        width: 1200,
        height: 630,
        alt: 'BosHoliday Tour Wisata dan Rental Mobil Sidoarjo Juanda',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BosHoliday - Tour Wisata & Rental Mobil Sidoarjo Juanda',
    description:
      'Rental Mobil & Paket Tour Sidoarjo Juanda dengan armada bersih, driver ramah, dan free antar-jemput Bandara Juanda.',
    images: ['/assets/fleet/innova-zenix-juanda.webp'],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=3', sizes: 'any' },
      { url: '/icon.png?v=3', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico?v=3',
    apple: '/apple-touch-icon.png?v=3',
  },
  verification: {
    google: 'InRCsrY2ktuObAVuA-08sV5UIi9hPKjAxDEPzlnKAqo',
  },
  };
}

function buildJsonLdData(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        '@id': `${siteUrl}/#agency`,
        name: 'BosHoliday Tour Sidoarjo',
        alternateName: 'BosHoliday Wisata Delta',
        url: siteUrl,
        logo: `${siteUrl}/assets/logo-bosholiday.webp`,
        image: `${siteUrl}/assets/fleet/innova-zenix-juanda.webp`,
      description:
        'Penyedia paket wisata eksklusif di Kabupaten Sidoarjo, Wisata Bahari Tlocor, Pulau Sarinah, Candi Pari, Sentra Kuliner Bandeng & Kerajinan Tanggulangin, serta tur lanjutan Bromo Malang dengan penjemputan Bandara Juanda.',
      telephone: '+62-812-9901-9942',
      email: 'bosholiday10@gmail.com',
      sameAs: [
        'https://www.instagram.com/bos_holiday?utm_source=qr&jplx=aG5mam5sZjAxNXFz',
        'https://www.facebook.com/share/p/1AUkWpGJtC/',
      ],
      priceRange: 'Rp 275.000 - Rp 3.600.000',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Waru Wedoro Candi RT 2 RW 4',
        addressLocality: 'Sidoarjo',
        addressRegion: 'Jawa Timur',
        postalCode: '61256',
        addressCountry: 'ID',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -7.3596,
        longitude: 112.7484,
      },
      areaServed: [
        {
          '@type': 'City',
          name: 'Sidoarjo',
        },
        {
          '@type': 'City',
          name: 'Surabaya',
        },
        {
          '@type': 'Airport',
          name: 'Bandar Udara Internasional Juanda',
          iataCode: 'SUB',
        },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      ],
    },
    {
      '@type': 'AutoRental',
      '@id': `${siteUrl}/#autorental`,
      name: 'BosHoliday Trans - Rental Mobil Sidoarjo Juanda',
      alternateName: 'Sewa Mobil BosHoliday',
      url: siteUrl,
      logo: `${siteUrl}/assets/logo-bosholiday.webp`,
      image: `${siteUrl}/assets/fleet/hiace-innova-museum-angkut.webp`,
      description:
        'Layanan sewa dan rental mobil terlengkap di Sidoarjo, Surabaya, dan Bandara Internasional Juanda. Melayani paket Lepas Kunci, Mobil + Driver profesional, dan All-Inclusive rute Malang Batu Bromo.',
      telephone: '+62-812-9901-9942',
      email: 'bosholiday10@gmail.com',
      sameAs: [
        'https://www.instagram.com/bos_holiday?utm_source=qr&jplx=aG5mam5sZjAxNXFz',
        'https://www.facebook.com/share/p/1AUkWpGJtC/',
      ],
      priceRange: 'Rp 600.000 - Rp 3.600.000 / hari',
      paymentAccepted: 'Cash, Bank Transfer, QRIS',
      currenciesAccepted: 'IDR',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Waru Wedoro Candi RT 2 RW 4',
        addressLocality: 'Sidoarjo',
        addressRegion: 'Jawa Timur',
        postalCode: '61256',
        addressCountry: 'ID',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -7.3596,
        longitude: 112.7484,
      },
      areaServed: [
        ...SEO_LOCATIONS.map((loc) => loc.name),
        'Bandara Internasional Juanda',
        'Gresik',
        'Mojokerto',
        'Malang & Batu',
      ],
      makesOffer: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sewa Toyota All New Kijang Innova Reborn',
            serviceType: 'Rental Mobil',
            description: 'Automatic • Kapasitas 7 Penumpang',
          },
          price: '600000',
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sewa Toyota Kijang Innova Zenix',
            serviceType: 'Rental Mobil',
            description: 'Automatic CVT • Kapasitas 7 Penumpang',
          },
          price: '750000',
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sewa BYD M6 Electric MPV',
            serviceType: 'Rental Mobil',
            description: 'Automatic Electric • Kapasitas 7 Penumpang',
          },
          price: '700000',
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sewa Toyota HiAce Premio / Commuter',
            serviceType: 'Rental Mobil',
            description: 'Manual/Automatic • Kapasitas 15 Penumpang',
          },
          price: '950000',
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sewa Toyota Alphard / Vellfire VIP',
            serviceType: 'Rental Mobil',
            description: 'Automatic Executive • Kapasitas 6 Penumpang',
          },
          price: '2200000',
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sewa Isuzu Elf Long Pariwisata',
            serviceType: 'Rental Mobil',
            description: 'Manual • Kapasitas 19 Penumpang',
          },
          price: '1050000',
          priceCurrency: 'IDR',
          availability: 'https://schema.org/InStock',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Katalog Layanan Sewa Mobil BosHoliday',
        itemListElement: SEO_VEHICLES.filter((v) => v.slug !== 'elf-long').map((v) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: `Sewa ${v.name}`,
            serviceType: 'Rental Mobil',
            description: `${v.category} • ${v.transmission} • ${v.seats}`,
          },
        })),
      },
    },
  ],
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteUrl = SITE_URL;
  const jsonLdData = buildJsonLdData(siteUrl);

  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico?v=3" sizes="any" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon.png?v=3" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=3" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('bosholiday-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 antialiased selection:bg-amber-400 selection:text-slate-900 transition-colors" suppressHydrationWarning>
        {children}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
