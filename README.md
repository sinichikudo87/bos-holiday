# BosHoliday — Website Tour Wisata & Rental Mobil Sidoarjo Juanda

Website pemasaran resmi **BosHoliday**, penyedia layanan **Tour Wisata Sidoarjo (`BosHoliday Tour`)** dan **Rental Mobil Profesional (`BosHoliday Trans`)** yang melayani area Sidoarjo, Surabaya, serta penjemputan utama di **Bandara Internasional Juanda (Terminal 1 & Terminal 2)** hingga rute luar kota Malang, Batu, dan Bromo.

---

## Fitur Utama

1. **Formulir Pemesanan Cepat (Quick Booking)**
   - Pelanggan dapat memilih jenis layanan (Rental Mobil atau Paket Tour), titik penjemputan (Bandara Juanda T1/T2, Stasiun Sidoarjo/Surabaya, Hotel, atau alamat khusus), tanggal perjalanan, pilihan unit/paket, dan nama/instansi untuk langsung terhubung ke admin WhatsApp.

2. **Layanan Antar-Jemput Bandara Internasional Juanda**
   - Informasi lengkap titik jemput Terminal 1 (Domestik) dan Terminal 2 (Domestik & Internasional), dukungan siaga 24 jam, serta estimasi waktu tempuh rute populer dari Bandara Juanda.

3. **Paket Wisata Sidoarjo (`BosHoliday Tour`)**
   - 3 pilihan paket unggulan:
     - **Half-Day: Jelajah Delta Kilat** (Wisata Bahari Tlocor, Pulau Sarinah, Kuliner Kupang & Bandeng)
     - **Full-Day: Wonderful Sidoarjo Heritage & Industry** (Candi Pari, Lumpur Lapindo, Sentra Kerajinan Kulit Tanggulangin)
     - **Jelajah Rasa & Budaya Sidoarjo** (Klenteng Tjie Hok Kiong, Kupang Lontong, Telur Asin Kebonsari, Candi Dermo, Bandeng Asap)
   - Dilengkapi jadwal (*itinerary*) jam demi jam, daftar fasilitas *inclusive* & *exclusive*, tombol salin *itinerary*, dan tombol pemesanan WhatsApp.

4. **Rental Mobil & Kalkulator Estimasi Tarif (`BosHoliday Trans`)**
   - 3 skema sewa fleksibel: **Lepas Kunci (Harian/Mingguan)**, **Mobil + Driver (Sidoarjo & Surabaya)**, dan **Paket All-In (BBM + Tol + Parkir)**.
   - Pilihan armada nyata:
     - Toyota All New Kijang Innova Reborn
     - Toyota Kijang Innova Zenix
     - BYD M6 Electric MPV
     - Toyota HiAce Premio / Commuter
     - Toyota Alphard / Vellfire VIP
     - Isuzu Elf Long Pariwisata
   - Dilengkapi kalkulator estimasi biaya otomatis, pengubah tarif internal, dan ringkasan Syarat & Ketentuan (S&K).

5. **Galeri Armada Nyata & Dokumentasi Lapangan**
   - Menampilkan foto asli unit armada dan aktivitas penjemputan dengan filter kategori (`Bandara Juanda`, `Tour Wisata`, `Armada VIP`, `EV & Modern`) serta *lightbox* pratinjau.

6. **Materi Promosi & Broadcast**
   - Template promosi Instagram/Facebook dan pesan *broadcast* WhatsApp yang dapat dikustomisasi dan disalin langsung.

7. **Optimasi Mesin Pencari (SEO)**
   - Menggunakan Next.js App Router dengan metadata OpenGraph & Twitter Card untuk domain `https://sewamobilvip.com`, `robots.txt` (`/public/robots.txt`), `sitemap.xml` (`/public/sitemap.xml`), `sitemap.txt` (`/public/sitemap.txt`), halaman artikel, 165 halaman lokal area & armada, serta data terstruktur Schema.org JSON-LD (`TravelAgency` dan `AutoRental`).

---

## Teknologi yang Digunakan

- **Framework**: Next.js 15 (App Router)
- **Bahasa**: TypeScript & React 19
- **Styling**: Tailwind CSS v4
- **Ikon**: Lucide React
- **Optimasi Gambar**: `next/image` dengan aset gambar format `.webp`

---

## Struktur Proyek

```text
├── app/
│   ├── globals.css          # Konfigurasi gaya global Tailwind CSS
│   ├── layout.tsx           # Root layout, metadata SEO & Schema.org JSON-LD
│   └── page.tsx             # Halaman utama website BosHoliday
├── components/
│   ├── AirportTransferSection.tsx  # Seksi layanan antar-jemput Bandara Juanda
│   ├── CopywritingSection.tsx      # Seksi materi promosi media sosial & WA
│   ├── FleetGallerySection.tsx     # Galeri foto nyata armada & lightbox
│   ├── Footer.tsx                  # Footer kontak, navigasi & media sosial
│   ├── HeroSection.tsx             # Hero banner & form pemesanan cepat
│   ├── Navbar.tsx                  # Header navigasi responsif & tautan WA
│   ├── RentalSection.tsx           # Katalog rental mobil, kalkulator & S&K
│   └── TourSection.tsx             # Katalog paket wisata & detail itinerary
├── lib/
│   ├── data.ts              # Data paket wisata, armada, galeri, S&K & copywriting
│   └── utils.ts             # Fungsi utilitas
└── public/
    ├── robots.txt                  # Aturan crawler mesin pencari
    ├── sitemap.xml                 # Peta situs XML (171 URL)
    ├── sitemap.txt                 # Peta situs teks (171 URL)
    └── assets/
        ├── logo-bosholiday.webp    # Logo resmi BosHoliday
        └── fleet/                  # Foto armada format .webp
```

---

## Menjalankan Proyek Secara Lokal

1. **Instalasi dependensi**
   ```bash
   npm install
   ```

2. **Menjalankan server pengembangan**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

3. **Memeriksa lint & build produksi**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## Informasi & Kontak Resmi BosHoliday

- **Alamat**: Waru Wedoro Candi RT 2 RW 4, Sidoarjo, Jawa Timur
- **WhatsApp / Hotline**: `+62 812-9901-9942`
- **Email**: `bosholiday10@gmail.com`
- **Instagram**: [@bos_holiday](https://www.instagram.com/bos_holiday?utm_source=qr&jplx=aG5mam5sZjAxNXFz)
- **Facebook**: [BosHoliday Official](https://www.facebook.com/share/p/1AUkWpGJtC/)
