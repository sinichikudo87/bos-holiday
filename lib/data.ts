export interface TourPackage {
  id: string;
  name: string;
  subtitle: string;
  duration: string;
  badge: string;
  targetMarket: string;
  targetMarketDesc: string;
  pickupPoint: string;
  destinations: string[];
  itinerary: {
    time: string;
    activity: string;
    notes: string;
  }[];
  inclusive: string[];
  exclusive: string[];
  estimatedPrice: string;
  recommendedArmada: string;
  highlightImage: string;
}

export interface RentalCar {
  id: string;
  name: string;
  transmission: string;
  capacity: string;
  luggage: string;
  fuelType: string;
  image: string;
  prices: {
    lepasKunciHarian: number;
    lepasKunciMingguan: number;
    mobilDriverDalamKota: number;
    allInDalamKota: number;
    allInMalangBromo: number;
  };
  features: string[];
}

export interface SeoKeyword {
  keyword: string;
  category: 'Transaksi' | 'Informasi' | 'Rute Populer Juanda';
  searchIntent: string;
  recommendedPage: string;
  priority: 'Tinggi' | 'Sedang' | 'Prioritas Utama';
}

export interface FleetGalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'Bandara Juanda' | 'Tour Wisata' | 'Armada VIP' | 'EV & Modern';
  image: string;
  caption: string;
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'half-day-tlocor',
    name: 'BosHoliday Half-Day: Jelajah Delta Kilat',
    subtitle: 'Sensasi Eksotis Bahari Tlocor, Susur Sungai Pulau Sarinah & Kuliner Khas Delta',
    duration: '± 5 - 6 Jam (07.30 - 13.00 WIB)',
    badge: 'Paling Pas untuk Transit Juanda & Weekend Ringan',
    targetMarket: 'Keluarga Kecil, Pelancong Transit Juanda, Traveler Santai',
    targetMarketDesc: 'Cocok bagi wisatawan yang memiliki sela waktu beberapa jam di Bandara Juanda/Stasiun Sidoarjo atau ingin liburan singkat yang menyegarkan tanpa lelah.',
    pickupPoint: 'Bandara Juanda (T1/T2), Stasiun Sidoarjo, atau Hotel Area Sidoarjo/Surabaya Selatan',
    destinations: [
      'Dermaga Wisata Bahari Tlocor (Kecamatan Jabon)',
      'Susur Sungai Porong Naik Perahu Tradisional',
      'Pulau Sarinah / Lusi (Pulau reklamasi endapan lumpur yang menghijau)',
      'Sentra Kuliner Kupang Lontong & Bandeng Bakar Asap'
    ],
    itinerary: [
      { time: '07.30 - 08.00', activity: 'Penjemputan Peserta', notes: 'Driver BosHoliday standby di Bandara Juanda / Stasiun / Hotel dengan armada dingin dan bersih.' },
      { time: '08.00 - 08.45', activity: 'Perjalanan menuju Wisata Bahari Tlocor (Jabon)', notes: 'Melewati jalur arteri Porong dengan pemandangan tambak pesisir Sidoarjo.' },
      { time: '08.45 - 09.00', activity: 'Boarding Perahu Wisata Tlocor', notes: 'Briefing keselamatan, pemakaian life jacket, dan persiapan kamera.' },
      { time: '09.00 - 10.30', activity: 'Eksplorasi Pulau Sarinah (Pulau Lusi)', notes: 'Mengunjungi fenomena geologi hijau di tengah muara, tracking mangrove, dan spot foto panorama delta.' },
      { time: '10.30 - 11.15', activity: 'Susur Muara Kembali ke Dermaga Tlocor', notes: 'Menikmati hembusan angin muara dan aktivitas nelayan tambak lokal.' },
      { time: '11.15 - 12.30', activity: 'Wisata Kuliner Khas Sidoarjo', notes: 'Makan siang Lontong Kupang Remas legendaris + Sate Kerang + Es Kelapa Muda / Bandeng Asap.' },
      { time: '12.30 - 13.00', activity: 'Drop-off Kembali ke Bandara Juanda / Stasiun', notes: 'Perjalanan santai diantar tepat waktu untuk jadwal penerbangan atau kereta lanjutan.' }
    ],
    inclusive: [
      'Mobil ber-AC bersih + Driver profesional BosHoliday',
      'BBM (Bahan Bakar Minyak) selama tur',
      'Sewa Perahu Wisata PP ke Pulau Sarinah + Life Jacket',
      'Tiket masuk dermaga & retribusi wisata',
      'Air mineral botol dingin & snack khas',
      'Biaya parkir di seluruh destinasi'
    ],
    exclusive: [
      'Biaya makan siang pribadi/kuliner tambahan',
      'Pengeluaran belanja pribadi / oleh-oleh',
      'Tipping sukarela untuk driver/crew perahu (tidak wajib)'
    ],
    estimatedPrice: 'Rp 275.000 - Rp 350.000 / pax (Min. 4-5 pax)',
    recommendedArmada: 'Toyota All New Avanza / Toyota Innova Reborn',
    highlightImage: 'https://picsum.photos/seed/tlocor-sidoarjo/800/600'
  },
  {
    id: 'full-day-heritage-craft',
    name: 'BosHoliday Full-Day: Wonderful Sidoarjo Heritage & Industry',
    subtitle: 'Napak Tilas Sejarah Majapahit, Fenomena Geowisata Lusi & Sentra Kerajinan Kulit Dunia',
    duration: '± 10 Jam (08.00 - 18.00 WIB)',
    badge: 'Best Seller Gathering & Rombongan',
    targetMarket: 'Instansi / Perusahaan, Rombongan Keluarga Besar, Komunitas / Studi Banding',
    targetMarketDesc: 'Dirancang lengkap menggabungkan wisata sejarah kuno, wisata edukasi mitigasi bencana geologi, dan belanja kerajinan kulit ekspor di Tanggulangin.',
    pickupPoint: 'Bandara Juanda, Hotel Sidoarjo/Surabaya, atau Titik Kantor Penjemputan',
    destinations: [
      'Candi Pari & Candi Sumur (Warisan Megah Abad ke-14 Majapahit)',
      'Kawasan Geowisata Lumpur Lapindo (Pusat Edukasi Geologi & Titik Pantau)',
      'Sentra Kerajinan Kulit & Tas Tanggulangin (Pusat Produk Kulit Asli)',
      'Sentra Oleh-Oleh Kerupuk Ikan & Petis Khas Sidoarjo Ny. Siok / Toko Mitra'
    ],
    itinerary: [
      { time: '08.00 - 08.45', activity: 'Morning Pick-up & Welcoming', notes: 'Penjemputan di Juanda / Hotel, perkenalan driver & tour guide BosHoliday, pembagian snack box.' },
      { time: '08.45 - 10.15', activity: 'Kunjungan Sejarah Candi Pari & Candi Sumur (Porong)', notes: 'Eksplorasi arsitektur bata merah khas Champa-Majapahit, sesi foto cagar budaya yang terawat indah.' },
      { time: '10.15 - 12.00', activity: 'Wisata Edukasi Geopark Lumpur Lapindo', notes: 'Menaiki tanggul pengaman, melihat monumen patung manusia lumpur, serta mendengarkan penjelasan sejarah geologis dari pemandu lokal.' },
      { time: '12.00 - 13.30', activity: 'Makan Siang Resto Bandeng Bakar Tempo Doeloe', notes: 'Menikmati aneka olahan Ikan Bandeng tanpa duri, Ikan Patin asam manis, dan lalapan segar khas Jawa Timur.' },
      { time: '13.30 - 16.00', activity: 'Shopping Spree Sentra Tas & Koper Kulit Tanggulangin', notes: 'Belanja langsung di showroom pengrajin lokal: jaket kulit, tas kerja, sepatu kulit asli, dan aksesoris berkualitas ekspor dengan harga produsen.' },
      { time: '16.00 - 17.15', activity: 'Borong Oleh-Oleh Ikonik Sidoarjo', notes: 'Membeli Kerupuk Udang asli Sidoarjo, Petis Udang super, Telur Asin bakar, dan Bandeng Asap Juanda.' },
      { time: '17.15 - 18.00', activity: 'Pengantaran Pulang (Drop-Off Juanda / Hotel)', notes: 'Perjalanan kembali dengan aman dan nyaman bersama armada BosHoliday Trans.' }
    ],
    inclusive: [
      'Armada nyaman ber-AC (Avanza / Innova / HiAce sesuai jumlah rombongan)',
      'Driver berpengalaman + BBM + Parkir + Tiket Tol Sidoarjo-Surabaya',
      'Tiket masuk Candi Pari, Candi Sumur, dan Retribusi Tanggul Lapindo',
      'Pemandu lokal berlisensi (untuk grup > 10 pax)',
      'Welcome snack box + Air mineral dingin tak terbatas selama tur',
      'Asuransi perjalanan wisata dasar'
    ],
    exclusive: [
      'Biaya makan siang & makan malam',
      'Ojek tanggul (opsional bagi peserta yang tidak ingin jalan kaki di tanggul)',
      'Belanja kerajinan kulit dan oleh-oleh pribadi'
    ],
    estimatedPrice: 'Rp 350.000 - Rp 450.000 / pax (Min. 5-10 pax)',
    recommendedArmada: 'Toyota HiAce Commuter / Premio (12-14 seat) atau Innova Reborn',
    highlightImage: 'https://picsum.photos/seed/candi-pari/800/600'
  },
  {
    id: 'culinary-culture',
    name: 'BosHoliday Jelajah Rasa & Budaya Sidoarjo',
    subtitle: 'Petualangan Gastronomi Delta: Dari Kupang Legendaris, Olahan Bandeng Juanda hingga Akulturasi Klenteng Tua',
    duration: '± 7.5 Jam (09.00 - 16.30 WIB)',
    badge: 'Favorit Foodies & Konten Kreator',
    targetMarket: 'Pecinta Kuliner (Foodies), Anak Muda / Gen-Z, Konten Kreator Wisata, Traveler Budaya',
    targetMarketDesc: 'Khusus untuk pemburu rasa otentik yang ingin mengecap kuliner khas Sidoarjo yang tidak ditemukan di kota lain sembari mengabadikan visual estetis arsitektur bersejarah.',
    pickupPoint: 'Bandara Juanda, Stasiun Sidoarjo, atau Stasiun Gubeng/Wonokromo',
    destinations: [
      'Klenteng Tertua Tjie Hok Kiong (Bangunan Ikonik Sejak 1800-an)',
      'Spot Kuliner Lontong Kupang & Sate Kerang Bumbu Petis',
      'Sentra Pembuatan Telur Asin & Asap Kebonsari Candi',
      'Candi Dermo (Candi Gerbang Kuno di Wonoayu)',
      'Pusat Olahan Ikan Bandeng & Otak-otak Bandeng Asap Juanda'
    ],
    itinerary: [
      { time: '09.00 - 09.30', activity: 'Penjemputan & Morning Ice Breaking', notes: 'Penjemputan di titik temu Juanda/Sidoarjo dengan sambutan hangat crew BosHoliday.' },
      { time: '09.30 - 10.30', activity: 'Kunjungan Arsitektur Klenteng Tjie Hok Kiong', notes: 'Mengagumi detail ornamen naga, sejarah pecinan Sidoarjo, dan spot foto vintage bernilai seni tinggi.' },
      { time: '10.30 - 12.00', activity: 'Gastronomi Stop 1: Kupang Lontong & Sate Kerang', notes: 'Mencicipi kuliner khas kerang kupang dengan kuah kaldu petis gurih dipadukan perasan jeruk nipis dan sate kerang.' },
      { time: '12.00 - 13.30', activity: 'Workshop Edukasi Kampung Telur Asin Kebonsari', notes: 'Melihat langsung proses pembuatan telur asin asap dan telur asin oven dengan aneka rasa rempah tradisional.' },
      { time: '13.30 - 15.00', activity: 'Kunjungan Cagar Budaya Candi Dermo (Wonoayu)', notes: 'Eksplorasi candi berwujud gapura paduraksa peninggalan Adipati Terung era peralihan Majapahit-Demak.' },
      { time: '15.00 - 16.30', activity: 'Gastronomi Stop 2 & Belanja Bandeng Juanda', notes: 'Mencicipi Es Degan Siwalan segar dan berbelanja Bandeng Asap, Otak-Otak Bandeng basah/kering langsung dari produsen dekat Juanda.' },
      { time: '16.30', activity: 'Drop-off Penutupan', notes: 'Pengantaran peserta ke Bandara Juanda tepat waktu dengan bagasi oleh-oleh tersimpan rapi di mobil.' }
    ],
    inclusive: [
      'Transportasi mobil AC premium BosHoliday + Driver',
      'BBM & Parkir area kuliner',
      'Voucher 1 porsi Kupang Lontong + Es Kelapa Muda / Siwalan',
      'Welcome tester telur asin khas Kebonsari',
      'Air mineral botol & tisu basah pembersih tangan',
      'Dokumentasi foto perjalanan santai oleh crew'
    ],
    exclusive: [
      'Belanja oleh-oleh pribadi tambahan',
      'Menu kuliner di luar paket tester yang disediakan'
    ],
    estimatedPrice: 'Rp 290.000 - Rp 380.000 / pax (Min. 3-4 pax)',
    recommendedArmada: 'Toyota All New Avanza / Toyota Veloz / Calya',
    highlightImage: 'https://picsum.photos/seed/sidoarjo-food/800/600'
  }
];

export const RENTAL_FLEET: RentalCar[] = [
  {
    id: 'innova-reborn',
    name: 'Toyota All New Kijang Innova Reborn',
    transmission: 'Automatic Triptonic (Diesel 2.4)',
    capacity: '7 Penumpang Lapang',
    luggage: '4 - 5 Koper Besar',
    fuelType: 'Solar Dex / BioSolar',
    image: '/assets/fleet/innova-reborn-hitam.webp',
    prices: {
      lepasKunciHarian: 600000,
      lepasKunciMingguan: 3900000,
      mobilDriverDalamKota: 800000,
      allInDalamKota: 1100000,
      allInMalangBromo: 1550000
    },
    features: ['Captain Seat / Kursi Empuk', 'AC Triple Blower Dingin Maksimal', 'Torsi Kuat Rute Luar Kota/Bromo', 'Kenyamanan Standar VIP / Pejabat']
  },
  {
    id: 'innova-zenix',
    name: 'Toyota Kijang Innova Zenix',
    transmission: 'Automatic CVT (Generasi Terbaru)',
    capacity: '7 Penumpang Lapang',
    luggage: '4 - 5 Koper Besar',
    fuelType: 'Bensin / Hybrid Nyaman',
    image: '/assets/fleet/innova-zenix-juanda.webp',
    prices: {
      lepasKunciHarian: 750000,
      lepasKunciMingguan: 4800000,
      mobilDriverDalamKota: 950000,
      allInDalamKota: 1250000,
      allInMalangBromo: 1750000
    },
    features: ['Standby Gate Bandara Juanda', 'Kabin Luas & Senyap Modern', 'Suspensi Empuk TNGA', 'Cocok Tamu VIP & Keluarga']
  },
  {
    id: 'byd-m6',
    name: 'BYD M6 Electric MPV',
    transmission: 'Automatic Electric (Zero Emission)',
    capacity: '6 - 7 Penumpang',
    luggage: '3 - 4 Koper',
    fuelType: 'Full Listrik (EV Hemat)',
    image: '/assets/fleet/byd-m6-ev.webp',
    prices: {
      lepasKunciHarian: 700000,
      lepasKunciMingguan: 4500000,
      mobilDriverDalamKota: 900000,
      allInDalamKota: 1150000,
      allInMalangBromo: 1650000
    },
    features: ['Mobil Listrik Senyap & Halus', 'Panoramic Glass Roof Luas', 'Bebas Biaya BBM (Free Charging)', 'Ramah Lingkungan & Futuristik']
  },
  {
    id: 'hiace-commuter',
    name: 'Toyota HiAce Premio / Commuter',
    transmission: 'Manual / Automatic (Spesial Rombongan)',
    capacity: '12 - 15 Kursi Penumpang',
    luggage: 'Kapasitas Koper Luas',
    fuelType: 'Solar Tangguh',
    image: '/assets/fleet/hiace-premio-surabaya.webp',
    prices: {
      lepasKunciHarian: 950000,
      lepasKunciMingguan: 6200000,
      mobilDriverDalamKota: 1150000,
      allInDalamKota: 1500000,
      allInMalangBromo: 2100000
    },
    features: ['Kursi Reclining Luas', 'Android Smart TV / Audio Karaoke', 'Jalur Evakuasi & Pintu Geser Luas', 'Sangat Nyaman untuk Instansi & Wisata']
  },
  {
    id: 'alphard-vip',
    name: 'Toyota Alphard / Vellfire VIP',
    transmission: 'Automatic Executive',
    capacity: '6 Penumpang VIP',
    luggage: '4 Koper Besar',
    fuelType: 'Bensin Pertamax',
    image: '/assets/fleet/alphard-juanda.webp',
    prices: {
      lepasKunciHarian: 2200000,
      lepasKunciMingguan: 14000000,
      mobilDriverDalamKota: 2500000,
      allInDalamKota: 2900000,
      allInMalangBromo: 3600000
    },
    features: ['Pilot Seat Kulit Elektrik Premium', 'Sunroof & Ambient Lighting', 'Layanan Protokoler / Wedding / Direksi', 'Standby Eksklusif Bandara Juanda']
  },
  {
    id: 'isuzu-elf',
    name: 'Isuzu Elf Long Pariwisata',
    transmission: 'Manual (Spesial Rombongan Besar)',
    capacity: '17 - 19 Kursi Penumpang',
    luggage: 'Bagasi Rombongan Luas',
    fuelType: 'Solar Tangguh',
    image: '/assets/fleet/isuzu-elf-long.webp',
    prices: {
      lepasKunciHarian: 1050000,
      lepasKunciMingguan: 6800000,
      mobilDriverDalamKota: 1250000,
      allInDalamKota: 1650000,
      allInMalangBromo: 2250000
    },
    features: ['Kapasitas Jumbo 17-19 Seat', 'AC Ducting Dingin Merata', 'Audio / LCD Karaoke Perjalanan', 'Cocok Ziarah, Gathering & Outing']
  }
];

export const FLEET_GALLERY: FleetGalleryItem[] = [
  {
    id: 'gal-zenix-juanda',
    title: 'Innova Zenix Jemputan Bandara Juanda',
    location: 'Bandara Internasional Juanda, Sedati, Sidoarjo',
    category: 'Bandara Juanda',
    image: '/assets/fleet/innova-zenix-juanda.webp',
    caption: 'Unit Toyota Kijang Innova Zenix Putih standby langsung di area kedatangan Bandara Juanda.'
  },
  {
    id: 'gal-hiace-museum-angkut',
    title: 'HiAce Premio & Innova Tour Batu Malang',
    location: 'Museum Angkut, Kota Batu – Malang',
    category: 'Tour Wisata',
    image: '/assets/fleet/hiace-innova-museum-angkut.webp',
    caption: 'Dokumentasi perjalanan rombongan wisata BosHoliday rute Juanda – Malang – Museum Angkut Batu.'
  },
  {
    id: 'gal-alphard-hotel',
    title: 'Alphard & Innova Reborn Layanan VIP Hotel',
    location: 'Lobby Hotel Area Surabaya & Sidoarjo',
    category: 'Armada VIP',
    image: '/assets/fleet/alphard-innova-hotel.webp',
    caption: 'Duet armada eksekutif Toyota Alphard dan Innova Reborn untuk tamu korporat dan acara resmi.'
  },
  {
    id: 'gal-hiace-surabaya',
    title: 'Toyota HiAce Premio Putih Siap Berangkat',
    location: 'Jl. Ahmad Yani, Surabaya – Sidoarjo',
    category: 'Tour Wisata',
    image: '/assets/fleet/hiace-premio-surabaya.webp',
    caption: 'Toyota HiAce Premio berkapasitas besar, kabin bersih, siap menjemput rombongan dinas & keluarga.'
  },
  {
    id: 'gal-byd-m6',
    title: 'BYD M6 Electric MPV (Armada Ramah Lingkungan)',
    location: 'Pool Operasional BosHoliday Sidoarjo – Surabaya',
    category: 'EV & Modern',
    image: '/assets/fleet/byd-m6-ev.webp',
    caption: 'Pilihan armada mobil listrik terbaru BYD M6 dengan kabin senyap dan kenyamanan modern.'
  },
  {
    id: 'gal-alphard-juanda',
    title: 'Toyota Alphard VIP Standby Semambung Juanda',
    location: 'Jl. Raya Bandara Juanda, Semambung, Sidoarjo',
    category: 'Bandara Juanda',
    image: '/assets/fleet/alphard-juanda.webp',
    caption: 'Armada premium Toyota Alphard selalu siap dekat Bandara Juanda untuk penjemputan VVIP.'
  },
  {
    id: 'gal-innova-hitam',
    title: 'Toyota Kijang Innova Reborn Hitam Elegan',
    location: 'Operasional Kunjungan Dinas & Antar Kota',
    category: 'Armada VIP',
    image: '/assets/fleet/innova-reborn-hitam.webp',
    caption: 'Innova Reborn hitam terawat mengilap, andalan perjalanan dinas eksekutif & wisata keluarga.'
  },
  {
    id: 'gal-isuzu-elf',
    title: 'Isuzu Elf Long Pariwisata Rombongan Besar',
    location: 'Pool Operasional BosHoliday Sidoarjo – Juanda',
    category: 'Tour Wisata',
    image: '/assets/fleet/isuzu-elf-long.webp',
    caption: 'Unit Isuzu Elf Long berkapasitas hingga 19 penumpang untuk rombongan wisata keluarga besar, outing kantor, dan ziarah.'
  }
];

export const RENTAL_TERMS = [
  {
    title: 'Ketentuan Lepas Kunci (Self Drive)',
    points: [
      'Penyewa wajib menyerahkan dokumen asli jaminan (KTP elektronik asli penyewa & kartu identitas sekunder seperti SIM C / NPWP / ID Card Perusahaan / Tiket Pesawat Pulang).',
      'Menunjukkan Surat Izin Mengemudi (SIM A) yang masih berlaku sah.',
      'Deposit jaminan keamanan (security deposit) sebesar Rp 500.000 (dikembalikan 100% setelah unit kembali dalam kondisi utuh dan nihil tilang elektronik ETLE).',
      'Hitungan sewa harian adalah per 24 jam terhitung dari serah terima kendaraan.',
      'Unit dilarang dipindahtangankan, digadaikan, atau digunakan untuk kegiatan melanggar hukum.'
    ]
  },
  {
    title: 'Ketentuan Mobil + Driver (Area Sidoarjo & Surabaya)',
    points: [
      'Durasi pemakaian harian adalah 12 jam atau maksimal hingga pukul 23.00 WIB pada hari yang sama.',
      'Harga paket sudah mencakup jasa driver profesional BosHoliday.',
      'Belum termasuk BBM, tol, parkir, dan uang makan driver (disarankan Rp 50.000/hari atau disiapkan oleh penyewa).',
      'Overtime driver dikenakan tarif wajar Rp 35.000 - Rp 50.000 / jam jika melebihi batas waktu sewa.'
    ]
  },
  {
    title: 'Ketentuan Paket All-Inclusive (Luar Kota / Bromo / Malang)',
    points: [
      'Sudah mencakup: Mobil ber-AC prima + Driver ramah + BBM rute sesuai pesanan + Tiket Tol PP + Biaya Parkir tempat wisata.',
      'Tidak ada biaya tersembunyi (No Hidden Fee) untuk rute yang telah disepakati di awal invoice.',
      'Penjemputan gratis (Free Pick-Up) di seluruh area Bandara Internasional Juanda (Terminal 1 & Terminal 2) serta pusat kota Sidoarjo.',
      'Khusus rute Bromo, durasi pemakaian mencakup perjalanan Midnight Sunrise Tour hingga kembali ke Sidoarjo/Surabaya.'
    ]
  }
];

export const SEO_KEYWORDS: SeoKeyword[] = [
  { keyword: 'rental mobil sidoarjo', category: 'Transaksi', searchIntent: 'Pencarian langsung penyewaan mobil lokal di Sidoarjo', recommendedPage: '/rental-mobil-sidoarjo', priority: 'Prioritas Utama' },
  { keyword: 'sewa mobil bandara juanda', category: 'Transaksi', searchIntent: 'Wisatawan/pebisnis mencari kendaraan jemputan di Juanda', recommendedPage: '/antar-jemput-bandara-juanda', priority: 'Prioritas Utama' },
  { keyword: 'rental mobil juanda murah', category: 'Transaksi', searchIntent: 'Pencarian harga kompetitif rental mobil dekat Juanda', recommendedPage: '/rental-mobil-sidoarjo', priority: 'Prioritas Utama' },
  { keyword: 'sewa mobil lepas kunci sidoarjo', category: 'Transaksi', searchIntent: 'Pencari mobil self-drive tanpa sopir di Sidoarjo', recommendedPage: '/rental-mobil-sidoarjo/lepas-kunci', priority: 'Tinggi' },
  { keyword: 'rental mobil sidoarjo dengan driver', category: 'Transaksi', searchIntent: 'Penyewa yang butuh supir berpengalaman di Sidoarjo', recommendedPage: '/rental-mobil-sidoarjo/dengan-driver', priority: 'Tinggi' },
  { keyword: 'sewa innova reborn sidoarjo', category: 'Transaksi', searchIntent: 'Pencarian armada premium keluarga & instansi', recommendedPage: '/armada/innova-reborn-sidoarjo', priority: 'Tinggi' },
  { keyword: 'sewa hiace sidoarjo surabaya', category: 'Transaksi', searchIntent: 'Pencarian microbus untuk rombongan wisata/kantor', recommendedPage: '/armada/sewa-hiace-sidoarjo', priority: 'Tinggi' },
  { keyword: 'paket wisata sidoarjo', category: 'Informasi', searchIntent: 'Mencari paket tour dan itinerary liburan di Sidoarjo', recommendedPage: '/paket-wisata-sidoarjo', priority: 'Prioritas Utama' },
  { keyword: 'wisata bahari tlocor sidoarjo', category: 'Informasi', searchIntent: 'Informasi tiket, perahu, dan rute ke Pulau Lusi/Sarinah', recommendedPage: '/paket-wisata-sidoarjo/wisata-bahari-tlocor', priority: 'Tinggi' },
  { keyword: 'tempat wisata candi pari sidoarjo', category: 'Informasi', searchIntent: 'Eksplorasi destinasi sejarah cagar budaya Sidoarjo', recommendedPage: '/paket-wisata-sidoarjo/candi-pari', priority: 'Sedang' },
  { keyword: 'wisata lumpur lapindo porong', category: 'Informasi', searchIntent: 'Panduan berkunjung ke geowisata tanggul lumpur Lusi', recommendedPage: '/paket-wisata-sidoarjo/lumpur-lapindo', priority: 'Sedang' },
  { keyword: 'kuliner khas sidoarjo kupang lontong', category: 'Informasi', searchIntent: 'Pencarian kuliner otentik wajib coba saat ke Sidoarjo', recommendedPage: '/blog/rekomendasi-kuliner-khas-sidoarjo', priority: 'Sedang' },
  { keyword: 'travel juanda malang batu', category: 'Rute Populer Juanda', searchIntent: 'Layanan carter/rental langsung Juanda ke Malang Batu', recommendedPage: '/rute/juanda-malang-batu', priority: 'Prioritas Utama' },
  { keyword: 'sewa mobil juanda ke bromo midnight', category: 'Rute Populer Juanda', searchIntent: 'Paket rental mobil all-in penjemputan Juanda ke Bromo', recommendedPage: '/rute/juanda-bromo-midnight', priority: 'Prioritas Utama' },
  { keyword: 'antar jemput stasiun sidoarjo juanda', category: 'Rute Populer Juanda', searchIntent: 'Layanan transfer stasiun - bandara cepat & aman', recommendedPage: '/antar-jemput-bandara-juanda', priority: 'Tinggi' },
];

export const COPYWRITING_SAMPLES = {
  socialMediaPost: {
    platform: 'Instagram & Facebook Feed',
    hook: '✈️ Baru mendarat di Juanda atau mau liburan asyik keliling Sidoarjo tanpa ribet mikir rute & macet?',
    body: `Kabar gembira buat kamu, sahabat traveler & pebisnis! Sekarang ada BosHoliday — partner resmi solusi perjalanan wisata dan rental mobil terpercaya di Sidoarjo & Surabaya!

Kenapa ratusan pelanggan memilih BosHoliday?
✨ Unit Armada Baru & Wangi (Calya, Avanza, Innova Reborn, HiAce Premio selalu dicuci steril sebelum jalan).
✨ Driver Ramah & Hafal Jalur Tikus (Bebas macet, tepat waktu jemput di Bandara Juanda).
✨ FREE Antar-Jemput Bandara Juanda (Terminal 1 & 2) & Stasiun Sidoarjo!
✨ Pilihan Fleksibel: Lepas Kunci harian/mingguan, Mobil+Driver, hingga Paket All-In Bebas Pusing (BBM + Tol + Parkir beres).
✨ Paket Wisata Spesial Sidoarjo: Susur perahu Wisata Bahari Tlocor Pulau Sarinah, Candi Pari Majapahit, Lumpur Lapindo, hingga berburu kerajinan kulit Tanggulangin!

🔥 PROMO BULAN INI: Dapatkan DISKON hingga 15% untuk booking armada Innova Reborn & HiAce rute Juanda-Malang/Bromo!

Yuk, pastikan perjalananmu aman, nyaman, dan berkesan bersama BosHoliday!`,
    cta: '📲 Klik link di bio atau WhatsApp admin kami di: 0812-9901-9942 (Fast Response 24 Jam)',
    hashtags: '#BosHoliday #RentalMobilSidoarjo #SewaMobilJuanda #SewaMobilSurabaya #WisataSidoarjo #RentalMobilMurahJuanda #InnovaRebornSidoarjo #SewaHiaceSidoarjo #WisataBahariTlocor #KulinerSidoarjo #BromoTourJuanda'
  },
  whatsappBroadcast: {
    title: 'Template Broadcast WhatsApp Promo BosHoliday',
    subject: 'Promo Eksklusif Jemputan Juanda & Tour Sidoarjo',
    message: `Halo Kak *[Nama Pelanggan]*, salam hangat dari *BosHoliday*! 🚗✨

Semoga aktivitas Kakak hari ini lancar dan menyenangkan ya.

Ada rencana perjalanan dinas ke Surabaya/Sidoarjo atau liburan bareng keluarga ke Malang & Bromo akhir pekan ini?

*BosHoliday* siap menemani mobilitas Kakak dengan penawaran spesial minggu ini:

✅ *Free Antar-Jemput di Bandara Internasional Juanda* (Tanpa biaya tambahan jemput!)
✅ *Diskon Spesial Rp 50.000* untuk sewa All-New Avanza & Innova Reborn (+Driver)
✅ *Armada Selalu Bersih, Dingin & Wangi* dengan Driver berpengalaman & santun
✅ *Paket Tour Sidoarjo* (Tlocor, Tanggulangin, Candi Pari) mulai Rp 275rb/pax!

Gunakan kode voucher: *BOSHEMAT* saat konfirmasi pemesanan.

📌 Slot unit akhir pekan terbatas ya Kak.
Boleh kami bantu cek ketersediaan mobil untuk tanggal berapa Kak?

Balas pesan ini untuk info tarif & booking instan, atau hubungi kami di:
📞 WhatsApp: https://wa.me/6281299019942?text=Halo%20Admin%20BosHoliday,%20saya%20mau%20klaim%20kode%20BOSHEMAT

Terima kasih dan semoga hari Kakak menyenangkan! 🙏😊
*BosHoliday – Perjalanan Nyaman, Liburan Berkesan!*`
  }
};
