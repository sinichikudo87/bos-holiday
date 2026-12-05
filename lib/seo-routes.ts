export interface SeoLocation {
  slug: string;
  name: string;
  keywordBase: string;
  descriptionNote: string;
}

export interface SeoVehicle {
  slug: string;
  name: string;
  keywordTerm: string;
  altKeywordTerms: string[];
  category: string;
  seats: string;
  transmission: string;
  image: string;
}

export const SEO_LOCATIONS: SeoLocation[] = [
  {
    slug: 'surabaya',
    name: 'Surabaya',
    keywordBase: 'sewa mobil surabaya',
    descriptionNote: 'Layanan antar-jemput cepat ke seluruh penjuru Surabaya Pusat, Timur, Barat, Selatan, Stasiun Gubeng, Pasar Turi, dan hotel bisnis.',
  },
  {
    slug: 'sidoarjo',
    name: 'Sidoarjo',
    keywordBase: 'sewa mobil sidoarjo',
    descriptionNote: 'Berbasis di pusat Sidoarjo dengan unit siap antar ke area Alun-Alun, Sidokumpul, Buduran, Candi, Porong, hingga kawasan industri.',
  },
  {
    slug: 'juanda',
    name: 'Bandara Juanda',
    keywordBase: 'sewa mobil juanda',
    descriptionNote: 'Penjemputan langsung tanpa ribet di Terminal 1 Domestik dan Terminal 2 Internasional Bandara Juanda 24 jam penuh.',
  },
  {
    slug: 'waru-sidoarjo',
    name: 'Waru Sidoarjo',
    keywordBase: 'sewa mobil waru sidoarjo',
    descriptionNote: 'Dekat dengan pool operasional BosHoliday di Waru Wedoro Candi, menjamin respon pengantaran unit paling cepat di area Waru dan sekitarnya.',
  },
  {
    slug: 'sedati-sidoarjo',
    name: 'Sedati Sidoarjo',
    keywordBase: 'sewa mobil sedati sidoarjo',
    descriptionNote: 'Melayani pengiriman armada dan penjemputan cepat di kawasan Sedati, Semambung, Betro, Cemandi, hingga akses arteri Bandara Juanda.',
  },
  {
    slug: 'menanggal-sidoarjo',
    name: 'Menanggal Sidoarjo',
    keywordBase: 'sewa mobil menanggal sidoarjo',
    descriptionNote: 'Akses strategis perbatasan Sidoarjo–Surabaya Selatan untuk kebutuhan mobil keluarga, perjalanan dinas, maupun antar-jemput bandara.',
  },
  {
    slug: 'taman-sidoarjo',
    name: 'Taman Sidoarjo',
    keywordBase: 'sewa mobil taman sidoarjo',
    descriptionNote: 'Penjemputan area Kecamatan Taman, Sepanjang, Geluran, Kletek, dan akses Tol Waru–Krian untuk mobilitas harian maupun luar kota.',
  },
  {
    slug: 'krian-sidoarjo',
    name: 'Krian Sidoarjo',
    keywordBase: 'sewa mobil krian sidoarjo',
    descriptionNote: 'Siap melayani penyewa perorangan, rombongan keluarga, dan operasional pabrik atau instansi di wilayah Krian, Balongbendo, dan Wonoayu.',
  },
  {
    slug: 'aloha-sidoarjo',
    name: 'Aloha Sidoarjo',
    keywordBase: 'sewa mobil aloha sidoarjo',
    descriptionNote: 'Titik akses utama Bundaran Aloha dan Flyover Aloha yang terhubung langsung ke Jalan Raya Juanda dan jalur protokol Surabaya–Sidoarjo.',
  },
  {
    slug: 'bungurasih-sidoarjo',
    name: 'Bungurasih Sidoarjo',
    keywordBase: 'sewa mobil bungurasih sidoarjo',
    descriptionNote: 'Penjemputan praktis di sekitar Terminal Purabaya Bungurasih, kawasan Medaeng, dan pintu gerbang masuk selatan Surabaya.',
  },
  {
    slug: 'gedangan-sidoarjo',
    name: 'Gedangan Sidoarjo',
    keywordBase: 'sewa mobil gedangan sidoarjo',
    descriptionNote: 'Pengiriman armada tepat waktu ke wilayah Gedangan, Bangah, Keboansikep, Sruni, dan kawasan pergudangan/perkantoran Sidoarjo.',
  },
];

export const SEO_VEHICLES: SeoVehicle[] = [
  {
    slug: 'avanza',
    name: 'Toyota Avanza',
    keywordTerm: 'avanza',
    altKeywordTerms: ['all new avanza'],
    category: 'MPV Keluarga Ekonomis',
    seats: '7 Penumpang',
    transmission: 'Manual / Automatic',
    image: '/assets/fleet/innova-reborn-hitam.webp',
  },
  {
    slug: 'xenia',
    name: 'Daihatsu Xenia',
    keywordTerm: 'xenia',
    altKeywordTerms: ['all new xenia'],
    category: 'MPV Harian Irit BBM',
    seats: '7 Penumpang',
    transmission: 'Manual / Automatic',
    image: '/assets/fleet/innova-reborn-hitam.webp',
  },
  {
    slug: 'xpander',
    name: 'Mitsubishi Xpander',
    keywordTerm: 'xpander',
    altKeywordTerms: ['expander'],
    category: 'MPV Modern & Nyaman',
    seats: '7 Penumpang',
    transmission: 'Automatic / Manual',
    image: '/assets/fleet/innova-zenix-juanda.webp',
  },
  {
    slug: 'ertiga',
    name: 'Suzuki Ertiga',
    keywordTerm: 'ertiga',
    altKeywordTerms: ['suzuki ertiga'],
    category: 'MPV Keluarga Nyaman',
    seats: '7 Penumpang',
    transmission: 'Manual / Automatic',
    image: '/assets/fleet/byd-m6-ev.webp',
  },
  {
    slug: 'alphard-new',
    name: 'Toyota Alphard New',
    keywordTerm: 'alphard new',
    altKeywordTerms: ['alpard new'],
    category: 'Executive VIP MPV',
    seats: '6 Penumpang VIP',
    transmission: 'Automatic Executive',
    image: '/assets/fleet/alphard-juanda.webp',
  },
  {
    slug: 'alphard-transformer',
    name: 'Toyota Alphard Transformer',
    keywordTerm: 'alphard transformer',
    altKeywordTerms: ['alpard tranformer', 'alphard tranformer'],
    category: 'Executive VIP / Wedding',
    seats: '6 Penumpang VIP',
    transmission: 'Automatic Executive',
    image: '/assets/fleet/alphard-innova-hotel.webp',
  },
  {
    slug: 'sprinter',
    name: 'Mercedes-Benz Sprinter',
    keywordTerm: 'sprinter',
    altKeywordTerms: ['mercedes sprinter'],
    category: 'Luxury VIP Minibus',
    seats: '12 - 15 Penumpang VIP',
    transmission: 'Automatic Luxury',
    image: '/assets/fleet/hiace-premio-surabaya.webp',
  },
  {
    slug: 'fortuner',
    name: 'Toyota Fortuner',
    keywordTerm: 'fortuner',
    altKeywordTerms: ['fortuner vrz', 'fortuner gr'],
    category: 'SUV Eksekutif & Dinas',
    seats: '7 Penumpang',
    transmission: 'Automatic Diesel',
    image: '/assets/fleet/innova-reborn-hitam.webp',
  },
  {
    slug: 'hilux',
    name: 'Toyota Hilux',
    keywordTerm: 'hilux',
    altKeywordTerms: ['hilux double cabin'],
    category: 'Double Cabin / Operasional Proyek',
    seats: '5 Penumpang',
    transmission: 'Manual / Automatic 4x4',
    image: '/assets/fleet/innova-reborn-hitam.webp',
  },
  {
    slug: 'hiace-commuter',
    name: 'Toyota HiAce Commuter',
    keywordTerm: 'hiace commuter',
    altKeywordTerms: ['hiace comuter'],
    category: 'Minibus Rombongan Wisata',
    seats: '14 - 15 Penumpang',
    transmission: 'Manual Diesel',
    image: '/assets/fleet/hiace-innova-museum-angkut.webp',
  },
  {
    slug: 'hiace-premio',
    name: 'Toyota HiAce Premio',
    keywordTerm: 'hiace premio',
    altKeywordTerms: ['hiece premio'],
    category: 'Minibus Eksekutif Rombongan',
    seats: '12 - 14 Penumpang',
    transmission: 'Manual Diesel',
    image: '/assets/fleet/hiace-premio-surabaya.webp',
  },
  {
    slug: 'elf-long',
    name: 'Isuzu Elf Long',
    keywordTerm: 'elf long',
    altKeywordTerms: ['isuzu elf long'],
    category: 'Microbus Rombongan Besar',
    seats: '17 - 19 Penumpang',
    transmission: 'Manual Diesel',
    image: '/assets/fleet/isuzu-elf-long.webp',
  },
  {
    slug: 'elf-short',
    name: 'Isuzu Elf Short',
    keywordTerm: 'elf short',
    altKeywordTerms: ['isuzu elf short'],
    category: 'Microbus Rombongan',
    seats: '11 - 14 Penumpang',
    transmission: 'Manual Diesel',
    image: '/assets/fleet/isuzu-elf-long.webp',
  },
  {
    slug: 'blindvan',
    name: 'Blindvan / Mobil Box Niaga',
    keywordTerm: 'blindvan',
    altKeywordTerms: ['gran max blindvan'],
    category: 'Armada Logistik & Kargo',
    seats: '2 Penumpang + Kargo Luas',
    transmission: 'Manual',
    image: '/assets/fleet/hiace-premio-surabaya.webp',
  },
];

export interface ParsedSeoSlug {
  type: 'area' | 'area-vehicle';
  location: SeoLocation;
  vehicle?: SeoVehicle;
  slug: string;
}

export function getAllSeoSlugs(): string[] {
  const slugs: string[] = [];
  for (const loc of SEO_LOCATIONS) {
    slugs.push(loc.slug);
    for (const veh of SEO_VEHICLES) {
      slugs.push(`${loc.slug}-${veh.slug}`);
    }
  }
  return slugs;
}

export function parseSeoSlug(slug: string): ParsedSeoSlug | null {
  const directLocation = SEO_LOCATIONS.find((l) => l.slug === slug);
  if (directLocation) {
    return {
      type: 'area',
      location: directLocation,
      slug,
    };
  }

  for (const loc of SEO_LOCATIONS) {
    const prefix = `${loc.slug}-`;
    if (slug.startsWith(prefix)) {
      const vehSlug = slug.slice(prefix.length);
      const veh = SEO_VEHICLES.find((v) => v.slug === vehSlug);
      if (veh) {
        return {
          type: 'area-vehicle',
          location: loc,
          vehicle: veh,
          slug,
        };
      }
    }
  }

  return null;
}

export function getAllKeywordStrings(): string[] {
  const keywords: string[] = [];
  for (const loc of SEO_LOCATIONS) {
    keywords.push(loc.keywordBase);
    for (const veh of SEO_VEHICLES) {
      keywords.push(`${loc.keywordBase} ${veh.keywordTerm}`);
      for (const alt of veh.altKeywordTerms) {
        keywords.push(`${loc.keywordBase} ${alt}`);
      }
    }
  }
  return keywords;
}
