export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

export interface SeoArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  keywords: string[];
  relatedLinks: { label: string; href: string }[];
  sections: ArticleSection[];
}

export const SEO_ARTICLES: SeoArticle[] = [
  {
    slug: 'jemputan-bandara-juanda-t1-t2',
    title: 'Tips Penjemputan di Bandara Juanda T1 & T2 Biar Nggak Bingung Cari Mobil',
    excerpt:
      'Beda jalur keluar Terminal 1 dan Terminal 2 Juanda sering bikin penumpang baru muter-muter sambil bawa koper. Ini panduan singkat titik temu dan trik menghindari macet arah Waru atau Aloha.',
    category: 'Panduan Bandara',
    readTime: '4 menit baca',
    publishedAt: '2026-11-28',
    author: 'Tim Operasional BosHoliday',
    coverImage: '/assets/fleet/innova-zenix-juanda.webp',
    coverAlt: 'Innova Zenix BosHoliday standby di area penjemputan Bandara Juanda',
    keywords: [
      'sewa mobil juanda',
      'sewa mobil sedati sidoarjo',
      'sewa mobil waru sidoarjo',
      'antar jemput bandara juanda',
      'rental mobil juanda innova zenix',
    ],
    relatedLinks: [
      { label: 'Sewa Mobil Juanda', href: '/sewa-mobil/juanda' },
      { label: 'Sewa Mobil Sedati Sidoarjo', href: '/sewa-mobil/sedati-sidoarjo' },
      { label: 'Sewa Mobil Waru Sidoarjo', href: '/sewa-mobil/waru-sidoarjo' },
    ],
    sections: [
      {
        paragraphs: [
          'Kalau baru pertama kali mendarat di Bandara Internasional Juanda, hal yang paling sering bikin capek justru bukan penerbangannya, melainkan momen setelah ambil bagasi. Banyak penumpang mengira Terminal 1 dan Terminal 2 berada di satu gedung yang sama, padahal jaraknya cukup jauh dan akses jalannya memutar lewat kawasan Sedati.',
          'Karena garasi operasional kami berada di sekitar Waru dan Sedati, pengemudi kami hampir setiap hari keluar-masuk dua terminal ini. Biasanya mobil sudah diarahkan standby 20 sampai 30 menit sebelum jadwal pesawat menyentuh landasan.',
        ],
      },
      {
        heading: 'Titik Temu Paling Praktis di Terminal 1 vs Terminal 2',
        paragraphs: [
          'Untuk penerbangan domestik seperti Lion Air, Batik Air, Citilink, atau Super Air Jet yang turun di Terminal 1, area depan pintu kedatangan sering padat terutama di jam pulang kerja antara pukul 16.00 sampai 20.00 WIB. Supaya Anda tidak menunggu lama di pinggir jalan, biasanya driver kami parkir dekat area lobi parkir atau langsung merapat ke lajur penjemputan begitu koper Anda keluar dari conveyor.',
          'Sementara di Terminal 2 yang melayani penerbangan internasional serta beberapa rute Garuda Indonesia dan AirAsia, suasananya jauh lebih lengang. Anda cukup keluar melewati pintu kedatangan utama, dan driver sudah menunggu di drop zone sambil membawa papan nama jika memang diminta sebelumnya.',
        ],
      },
      {
        heading: 'Awas Jam Macet Bundaran Aloha, Gedangan, dan Bungurasih',
        paragraphs: [
          'Dari Juanda menuju arah Surabaya kota atau pusat Sidoarjo, titik yang perlu diperhitungkan adalah sekitar Bundaran Aloha, pertigaan Gedangan, serta akses menuju Bungurasih dan Tol Waru. Kalau jadwal mendarat bertepatan dengan jam berangkat kerja pagi atau sore, jalur arteri Juanda menuju Waru sering merayap.',
          'Kalau tujuannya ke Surabaya Barat atau Gresik, driver biasanya langsung mengarahkan lewat Tol Juanda–Waru agar waktu tempuh tetap 30–40 menit. Sebaliknya, kalau hanya menuju area Sedati, Wedoro, atau Gedangan, lewat jalur dalam kampung sekitar Semambung dan Betro malah sering lebih cepat.',
        ],
      },
      {
        heading: 'Sesuaikan Kapasitas Bagasi Sebelum Pilih Unit',
        paragraphs: [
          'Satu hal kecil yang kerap terlewat: jumlah penumpang vs jumlah koper. Empat orang dewasa dengan empat koper kabin ukuran 24 inci masih masuk nyaman di Avanza, Xenia, atau Xpander. Tapi kalau rombongan membawa koper bagasi besar atau kardus oleh-oleh tambahan, jauh lebih lega naik Innova Reborn atau Innova Zenix supaya baris kedua tidak penuh barang.',
        ],
      },
    ],
  },
  {
    slug: 'pilih-hiace-atau-elf-long-rombongan',
    title: 'Rombongan 12 sampai 19 Orang dari Sidoarjo: Enaknya Pakai HiAce Premio, Commuter, atau Isuzu Elf Long?',
    excerpt:
      'Sama-sama muat banyak orang, tapi karakter suspensi, ruang bagasi, dan akses masuk jalan sempitnya beda jauh. Simak pertimbangan nyatanya sebelum pesan buat keluarga besar atau kantor.',
    category: 'Tips Rombongan',
    readTime: '5 menit baca',
    publishedAt: '2026-11-25',
    author: 'Rudi Santoso — Koordinator Armada',
    coverImage: '/assets/fleet/hiace-innova-museum-angkut.webp',
    coverAlt: 'Toyota HiAce Premio dan Innova Reborn BosHoliday saat mengantar rombongan wisata di Batu',
    keywords: [
      'sewa mobil sidoarjo hiace premio',
      'sewa mobil surabaya hiace commuter',
      'sewa mobil sidoarjo elf long',
      'sewa mobil krian sidoarjo elf long',
      'sewa mobil sidoarjo sprinter',
    ],
    relatedLinks: [
      { label: 'Sewa HiAce Premio Sidoarjo', href: '/sewa-mobil/sidoarjo-hiace-premio' },
      { label: 'Sewa Elf Long Sidoarjo', href: '/sewa-mobil/sidoarjo-elf-long' },
      { label: 'Sewa HiAce Commuter Surabaya', href: '/sewa-mobil/surabaya-hiace-commuter' },
    ],
    sections: [
      {
        paragraphs: [
          'Saat mengurus acara outing kantor, ziarah keluarga, atau rombongan pengantin di sekitar Sidoarjo dan Surabaya, pertanyaan yang paling sering masuk ke admin kami selalu berputar di dua pilihan: mending ambil Toyota HiAce atau Isuzu Elf Long sekalian?',
          'Di atas kertas memang cuma selisih beberapa kursi, tetapi kalau sudah dipakai menempuh perjalanan luar kota seperti Kota Batu, Bromo, atau Bali, pengalaman duduk penumpangnya cukup berbeda.',
        ],
      },
      {
        heading: 'Kapan HiAce Commuter atau Premio Lebih Tepat?',
        paragraphs: [
          'Kalau peserta berjumlah 10 sampai 14 orang dan banyak membawa tamu kantor, orang tua, atau anak kecil, HiAce hampir selalu jadi pilihan paling aman. Bantingan suspensinya lebih empuk dibanding minibus konvensional, posisi duduknya tidak terlalu tinggi, dan suara mesin di kabin depan maupun belakang relatif senyap.',
          'Khusus HiAce Premio, kabinnya terasa lebih lebar dengan bonet mesin di depan sehingga ruang kaki baris pertama sampai belakang lebih lega. Untuk perjalanan Surabaya–Malang lewat Tol Pandaan, penumpang masih bisa ngobrol santai atau tidur nyenyak tanpa terasa limbung.',
        ],
      },
      {
        heading: 'Kapan Isuzu Elf Long atau Elf Short Jadi Juara?',
        paragraphs: [
          'Begitu jumlah rombongan menembus 16 hingga 19 orang, menyewa dua mobil kecil sering malah repot di jalan karena iring-iringan gampang terpisah di lampu merah Gedangan atau pintu tol. Di sini Isuzu Elf Long jauh lebih masuk akal secara biaya maupun koordinasi.',
          'Tenaga mesin dieselnya juga terkenal bandel melibas tanjakan panjang menuju kawasan wisata Coban, Pujon, atau jalur Probolinggo–Bromo. Sementara kalau pesertanya cuma 11–13 orang dengan anggaran yang ingin lebih hemat, Elf Short bisa jadi jalan tengah tanpa harus menyewa unit yang terlalu panjang.',
        ],
      },
      {
        heading: 'Jangan Lupa Hitung Ruang Koper',
        paragraphs: [
          'Jika kapasitas kursi terisi penuh 100 persen—misalnya 19 orang naik Elf Long atau 14 orang naik HiAce dengan masing-masing membawa koper besar—ruang bagasi belakang biasanya langsung penuh. Dalam kondisi seperti itu, banyak klien kami dari instansi memilih menaikkan barang ke satu unit tambahan atau menyewa kombinasi HiAce + satu Innova/Avanza pendamping.',
        ],
      },
    ],
  },
  {
    slug: 'rute-wisata-sehari-sidoarjo-tlocor-candi-pari',
    title: 'Seharian Keliling Sidoarjo Tanpa Bolak-Balik Jalan: Dari Tlocor, Candi Pari, sampai Belanja Tanggulangin',
    excerpt:
      'Banyak orang luar kota mengira Sidoarjo cuma kota lewat ke Malang. Padahal kalau urutannya pas dari pagi, Anda bisa susur sungai Pulau Sarinah sampai berburu kuliner kupang dalam satu hari.',
    category: 'Wisata Sidoarjo',
    readTime: '5 menit baca',
    publishedAt: '2026-11-22',
    author: 'Nadia Putri — Tim Tour BosHoliday',
    coverImage: '/assets/fleet/alphard-innova-hotel.webp',
    coverAlt: 'Armada BosHoliday siap melayani perjalanan wisata dan tamu hotel di Sidoarjo Surabaya',
    keywords: [
      'paket wisata sidoarjo',
      'wisata bahari tlocor sidoarjo',
      'candi pari sidoarjo',
      'sewa mobil sidoarjo',
      'sewa mobil taman sidoarjo',
    ],
    relatedLinks: [
      { label: 'Sewa Mobil Sidoarjo', href: '/sewa-mobil/sidoarjo' },
      { label: 'Sewa Avanza Sidoarjo', href: '/sewa-mobil/sidoarjo-avanza' },
      { label: 'Sewa Mobil Taman Sidoarjo', href: '/sewa-mobil/taman-sidoarjo' },
    ],
    sections: [
      {
        paragraphs: [
          'Sidoarjo punya tempat wisata yang sebetulnya saling berdekatan di sisi selatan, tepatnya di koridor Porong, Jabon, dan Tanggulangin. Masalahnya, kalau berangkat dari arah Juanda atau Surabaya tidak diatur urutannya, waktu habis hanya untuk berputar di jalur arteri Porong yang padat truk.',
          'Dari pengalaman mengantar tamu luar kota—baik rombongan keluarga maupun tamu dinas yang punya waktu luang sehari—urutan berangkat paling nyaman justru dimulai paling pagi ke arah timur dulu, baru bergeser ke barat menjelang sore.',
        ],
      },
      {
        heading: 'Pagi di Dermaga Tlocor Sebelum Matahari Terlalu Terik',
        paragraphs: [
          'Usahakan tiba di Dermaga Wisata Bahari Tlocor, Jabon sekitar pukul 08.30 WIB. Naik perahu menyusuri muara Sungai Porong menuju Pulau Sarinah (Pulau Lusi) jauh lebih adem di pagi hari. Angin tambaknya masih segar dan pencahayaan di jalur tracking mangrove juga bagus buat foto keluarga.',
          'Sekitar pukul 11.00 WIB perahu sudah merapat kembali ke dermaga, pas dengan jam perut mulai lapar. Dari sini Anda tinggal geser mencari makan siang Lontong Kupang dan sate kerang atau mampir ke warung bandeng bakar tanpa duri di sekitar jalan raya Candi–Sidoarjo.',
        ],
      },
      {
        heading: 'Siang ke Candi Pari, Tanggul Lapindo, lalu Tanggulangin',
        paragraphs: [
          'Selepas makan siang, rute paling efisien adalah mengarah ke Candi Pari dan Candi Sumur di Porong. Bangunan bata merah peninggalan era Majapahit ini lokasinya cukup teduh dan halamannya tertata rapi. Setelah puas melihat kawasan sejarah, perjalanan bisa disambung ke titik pantau tanggul Lumpur Lapindo.',
          'Terakhir, baru tutup sore harinya di sentra kerajinan kulit Tanggulangin. Kenapa ditaruh di ujung? Supaya tas kulit, jaket, sepatu, serta oleh-oleh kerupuk udang dan bandeng asap langsung masuk bagasi mobil dan tidak kepanasan seharian selama Anda jalan-jalan.',
        ],
      },
    ],
  },
  {
    slug: 'lepas-kunci-atau-pakai-sopir-sidoarjo-surabaya',
    title: 'Sewa Mobil Lepas Kunci vs Pakai Sopir di Sidoarjo & Surabaya: Mana yang Lebih Masuk Akal?',
    excerpt:
      'Kadang harga lepas kunci memang terlihat lebih murah di awal, tapi belum tentu paling irit kalau jadwal Anda padat di Surabaya Timur–Barat atau keluar masuk Tol Waru.',
    category: 'Tips Sewa Mobil',
    readTime: '4 menit baca',
    publishedAt: '2026-11-18',
    author: 'Tim Operasional BosHoliday',
    coverImage: '/assets/fleet/byd-m6-ev.webp',
    coverAlt: 'Unit BYD M6 Electric MPV BosHoliday di pool operasional Sidoarjo',
    keywords: [
      'sewa mobil sidoarjo',
      'sewa mobil surabaya avanza',
      'sewa mobil menanggal sidoarjo',
      'sewa mobil aloha sidoarjo',
      'sewa mobil gedangan sidoarjo',
    ],
    relatedLinks: [
      { label: 'Sewa Mobil Surabaya', href: '/sewa-mobil/surabaya' },
      { label: 'Sewa Xpander Sidoarjo', href: '/sewa-mobil/sidoarjo-xpander' },
      { label: 'Sewa Alphard New Surabaya', href: '/sewa-mobil/surabaya-alphard-new' },
    ],
    sections: [
      {
        paragraphs: [
          'Setiap penyewa punya kebutuhan berbeda. Ada yang memang nyaman menyetir sendiri karena ingin privasi penuh bersama pasangan atau keluarga kecil, ada juga yang sengaja datang ke Surabaya–Sidoarjo untuk urusan kerja dan tidak mau tenaganya habis di jalan.',
          'Sebelum menentukan ambil skema lepas kunci atau sekalian dengan sopir, ada baiknya menimbang kondisi lalu lintas harian antara Sidoarjo dan Surabaya.',
        ],
      },
      {
        heading: 'Kapan Lepas Kunci Jelas Lebih Enak?',
        paragraphs: [
          'Jika Anda pulang kampung ke Krian, Taman, atau Gedangan dan sudah hafal jalanan Sidoarjo, sewa lepas kunci 24 jam jelas lebih fleksibel. Mau keluar cari makan malam pukul 10 malam atau mampir ke rumah saudara mendadak tidak perlu memikirkan jam kerja driver.',
          'Syarat verifikasinya pun tidak ribet asal data diri lengkap: KTP asli, SIM A aktif, dokumen pendukung atau tiket pesawat pulang, serta deposit jaminan yang dikembalikan penuh setelah unit selesai dipakai tanpa kendala.',
        ],
      },
      {
        heading: 'Kapan Pakai Driver Justru Menghemat Waktu & Tenaga?',
        paragraphs: [
          'Lain cerita kalau agenda Anda berpindah-pindah titik rapat di Surabaya Pusat, Tunjungan, kawasan industri Rungkut SIER, lalu sorenya harus mengejar pesawat kembali ke Bandara Juanda. Parkir di pusat kota Surabaya sering penuh, dan salah ambil lajur di sekitar Bundaran Waru atau Flyover Aloha bisa membuang 20 menit berharga.',
          'Dengan memakai sopir lokal atau paket All-In, Anda tinggal duduk di kabin belakang sambil menyiapkan materi presentasi atau beristirahat, sementara urusan rute alternatif, saldo e-toll, dan cari tempat parkir ditangani driver kami.',
        ],
      },
    ],
  },
  {
    slug: 'persiapan-sewa-mobil-juanda-bromo-midnight',
    title: 'Mau Langsung ke Bromo Tengah Malam dari Bandara Juanda? Ini Patokan Jam & Mobil yang Cocok',
    excerpt:
      'Jadwal mendarat sore di Juanda lalu lanjut mengejar matahari terbit di Penanjakan sangat mungkin dilakukan tanpa menginap di hotel, asal pengaturan jam jalannya pas.',
    category: 'Rute Luar Kota',
    readTime: '4 menit baca',
    publishedAt: '2026-11-15',
    author: 'Rudi Santoso — Koordinator Armada',
    coverImage: '/assets/fleet/innova-reborn-hitam.webp',
    coverAlt: 'Toyota Kijang Innova Reborn Hitam BosHoliday andalan rute luar kota Bromo dan Malang',
    keywords: [
      'sewa mobil juanda fortuner',
      'sewa mobil juanda hiace premio',
      'sewa mobil bungurasih sidoarjo',
      'sewa mobil sidoarjo alphard transformer',
      'travel juanda bromo midnight',
    ],
    relatedLinks: [
      { label: 'Sewa Fortuner Juanda', href: '/sewa-mobil/juanda-fortuner' },
      { label: 'Sewa Mobil Bungurasih Sidoarjo', href: '/sewa-mobil/bungurasih-sidoarjo' },
      { label: 'Sewa HiAce Premio Juanda', href: '/sewa-mobil/juanda-hiace-premio' },
    ],
    sections: [
      {
        paragraphs: [
          'Rute tengah malam Bandara Juanda ke Gunung Bromo makin sering dipilih pekerja Jakarta atau luar pulau yang hanya punya libur akhir pekan. Pesawat mendarat Jumat sore atau malam, langsung jalan menuju kawasan Bromo, lihat sunrise, lalu Minggu sore sudah terbang pulang lagi.',
          'Supaya badan tidak rontok di perjalanan, kuncinya ada di jeda istirahat sebelum masuk tol dan pemilihan mobil yang suspensinya nyaman.',
        ],
      },
      {
        heading: 'Patokan Jam Jalan dari Sekitar Juanda & Sidoarjo',
        paragraphs: [
          'Dari Bandara Juanda atau area Waru–Sidoarjo menuju pos transit Jeep di Sukapura (Probolinggo) maupun Tosari (Pasuruan) lewat jalan tol memakan waktu sekitar 2,5 sampai 3 jam saat kondisi lalu lintas malam lancar. Karena Jeep Bromo biasanya mulai naik menuju Penanjakan pukul 03.00 WIB, waktu paling ideal berangkat dari Sidoarjo adalah pukul 23.00 hingga 23.30 WIB.',
          'Jika pesawat Anda tiba pukul 19.00 atau 20.00 WIB, kami selalu menyarankan tamu makan malam santai dulu di sekitar Sedati, Waru, atau pusat Sidoarjo sebelum berangkat. Jadi di dalam mobil nanti Anda bisa langsung tidur pulas sepanjang tol.',
        ],
      },
      {
        heading: 'Pilihan Armada yang Nyaman untuk Perjalanan Malam',
        paragraphs: [
          'Untuk 2 hingga 6 orang, Innova Reborn diesel, Innova Zenix, atau Toyota Fortuner paling sering dipesan karena kabinnya kedap dan tenaganya mantap saat menanjak sebelum titik oper Jeep. Sedangkan untuk rombongan 10–19 orang, HiAce Premio dan Isuzu Elf Long sudah terbiasa mengantar tamu hingga pos rest area Tosari atau Cemoro Lawang.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): SeoArticle | undefined {
  return SEO_ARTICLES.find((a) => a.slug === slug);
}
