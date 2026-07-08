# PRD: Stride Landing Page & Admin CMS

**Version:** 1.0  
**Date:** 2026-07-08  
**Status:** Draft for Review  
**Author:** Product Team  

---

## 1. Overview

Dokumen ini mendefinisikan kebutuhan produk untuk **Landing Page Stride** beserta **Admin Dashboard** yang memungkinkan tim operasional mengubah konten landing page secara dinamis tanpa perlu deploy ulang.

Stride adalah marketplace 1-on-1 coaching yang menghubungkan mentee dengan mentor praktisi untuk menyelesaikan masalah teknis yang spesifik, urgent, dan praktis. Landing page ini adalah pintu masuk utama untuk calon pengguna (mentee maupun mentor) dan menjadi representasi pertama dari value proposition Stride.

---

## 2. Goals

### Business Goals
- Mengkonversi pengunjung menjadi pendaftar akun (mentee atau mentor).
- Membangun kepercayaan terhadap kualitas mentor dan proses coaching.
- Mendorong mentor baru untuk mendaftar sebagai supply awal marketplace.
- Mendukung target 25 completed sessions dalam 30 hari pertama.

### User Goals
- **Calon Mentee**: Memahami dengan cepat bahwa Stride bisa menyelesaikan masalah spesifik mereka, bukan sekadar kursus biasa.
- **Calon Mentor**: Memahami manfaat dan kemudahan bergabung sebagai mentor di Stride.
- **Admin/Ops**: Mengubah konten landing page (hero text, featured mentors, statistik, testimonial) tanpa bantuan developer.

---

## 3. Target Audience

| Segment | Karakteristik | Primary CTA |
|---|---|---|
| Calon Mentee | Mahasiswa/fresh grad yang stuck, butuh solusi cepat | "Temukan Mentor Sekarang" |
| Calon Mentor | Praktisi berpengalaman yang ingin berbagi skill dan mendapat income | "Daftar Sebagai Mentor" |
| Pengunjung Umum | Belum tahu Stride, sedang menjelajah | Educate → Convert |

---

## 4. Landing Page Anatomy

Landing page terdiri dari **12 section anatomy** yang disusun secara strategis berdasarkan konversi funnel AIDA (Awareness → Interest → Desire → Action).

---

### 4.1 Section 1 — Navigation Bar (Sticky Header)

**Tujuan:** Navigasi utama dan anchor aksi utama selalu terlihat di setiap scroll.

**Elemen:**
- Logo Stride (kiri)
- Menu navigasi: `Cara Kerja` · `Mentor` · `Harga` · `Testimoni` · `FAQ`
- CTA Button: `Masuk` (outline) dan `Daftar Gratis` (primary filled)
- Hamburger menu untuk mobile

**Perilaku:**
- Sticky saat di-scroll ke bawah
- Background berubah menjadi solid (semi-transparan glass morphism) setelah scroll 80px
- Active state pada menu saat section yang bersangkutan sedang visible (scroll spy)

**Admin Controllable:**
- Teks CTA button (`Daftar Gratis` → bisa diubah)
- Link menu (bisa ditambah/dikurangi)
- Tampilkan/sembunyikan banner pengumuman di atas navbar

---

### 4.2 Section 2 — Hero Section

**Tujuan:** Komunikasikan value proposition utama secara instan. Mentee harus langsung paham dalam 5 detik.

**Elemen:**
- **Headline** (H1): Teks besar yang mendeskripsikan pain point dan solusi. Contoh: _"Stuck di Coding Problem? Temukan Mentor Praktisi untuk Sesi 1-on-1 yang Menyelesaikan Masalahmu."_
- **Sub-headline**: Kalimat pendukung yang memperjelas konteks. Contoh: _"Bukan kursus panjang. Bukan YouTube tutorial. Sesi langsung dengan mentor yang benar-benar paham masalahmu."_
- **Primary CTA Button**: `Temukan Mentor Sekarang` → redirect ke halaman search/listing
- **Secondary CTA**: `Daftar Jadi Mentor →` → redirect ke halaman signup mentor
- **Social Proof Micro-copy**: Contoh: _"Bergabung dengan 500+ mentee yang sudah menyelesaikan sesi mereka"_
- **Hero Visual**: Ilustrasi atau foto dinamis yang menggambarkan sesi coaching 1-on-1 (video call, screen sharing)
- **Animated Badge**: Label floating seperti "Sesi mulai dari Rp 75.000", "Respons < 2 Jam"

**Admin Controllable:**
- Headline text
- Sub-headline text
- Teks CTA button (primary dan secondary)
- Link tujuan CTA
- Social proof micro-copy (angka dan teks)
- URL gambar/video hero
- Tampilkan/sembunyikan animated badge
- Teks dan nilai badge (e.g., harga, waktu respons)

---

### 4.3 Section 3 — Problem Statement / Pain Point Section

**Tujuan:** Membangun empati dengan cara menceritakan masalah nyata yang dialami target user.

**Elemen:**
- **Section Title**: _"Pernah Mengalami Ini?"_
- **Pain Point Cards** (3–4 kartu dengan ikon): 
  - _"Deadline thesis besok, bug tidak kunjung selesai."_
  - _"Sudah nonton 10 tutorial, masih stuck juga."_
  - _"Interview besok lusa, belum siap sama sekali."_
  - _"Stack baru di kantor, tidak ada yang bisa diajak diskusi."_
- **Transition Copy**: _"Stride hadir untuk momen-momen ini."_

**Admin Controllable:**
- Section title
- Jumlah pain point card (min 2, max 6)
- Teks tiap card dan ikon/emoji yang digunakan
- Transition copy

---

### 4.4 Section 4 — How It Works (Cara Kerja)

**Tujuan:** Menurunkan keraguan dengan menjelaskan proses yang simpel dan jelas.

**Elemen:**
- **Section Title**: _"Cara Kerja Stride"_
- **Step Cards** (numbered, horizontal atau vertical): Minimum 4 langkah:
  1. `Cari Mentor` — Ketik skill atau masalahmu, temukan mentor yang tepat
  2. `Pilih & Booking` — Pilih jadwal, tulis catatan masalah, lakukan pembayaran
  3. `Sesi 1-on-1` — Mentor accept dan kirim link meeting (Google Meet/Zoom)
  4. `Terima Laporan` — Setelah sesi, dapatkan Digital Learning Report dari mentor
- **Visual Connector**: Garis atau arrow penghubung antar step
- **CTA di bawah steps**: `Mulai Sekarang →`

**Admin Controllable:**
- Section title
- Jumlah langkah (min 3, max 6)
- Judul dan deskripsi tiap langkah
- Ikon tiap langkah
- Teks CTA

---

### 4.5 Section 5 — Featured Mentors (Mentor Showcase)

**Tujuan:** Membangun kepercayaan dengan menampilkan mentor nyata yang sudah onboard.

**Elemen:**
- **Section Title**: _"Mentor Pilihan Stride"_
- **Section Sub-title**: _"Praktisi berpengalaman siap membantu masalahmu"_
- **Mentor Cards** (carousel atau grid, 3–6 card): Setiap card berisi:
  - Foto profil mentor
  - Nama mentor
  - Expertise / Skill utama (chip/badge)
  - Bio singkat (1–2 kalimat)
  - Rating bintang (jika tersedia)
  - Harga mulai dari (price starting point)
  - CTA `Lihat Profil →`
- **Load More / "Lihat Semua Mentor"** link ke halaman listing

**Admin Controllable:**
- Section title dan sub-title
- Daftar mentor yang ditampilkan (dipilih secara manual dari list mentor approved)
- Urutan tampilan mentor
- Jumlah mentor yang ditampilkan (3–6)
- Layout: grid atau carousel
- Tampilkan/sembunyikan rating

---

### 4.6 Section 6 — Social Proof / Statistik

**Tujuan:** Membangun kepercayaan dengan angka konkret tentang platform.

**Elemen:**
- **Section Title** (opsional): _"Dipercaya oleh Ribuan Pelajar"_
- **Stat Cards** (3–4 angka besar):
  - Jumlah mentor aktif (e.g., `50+ Mentor Aktif`)
  - Jumlah sesi selesai (e.g., `200+ Sesi Selesai`)
  - Rata-rata rating mentor (e.g., `4.8★ Rating Rata-rata`)
  - Jumlah skill tersedia (e.g., `30+ Topik Skill`)
- **Animasi**: Angka counter animasi saat section masuk viewport

**Admin Controllable:**
- Section title (tampilkan/sembunyikan)
- Label dan nilai tiap statistik (bebas diubah manual)
- Jumlah statistik (3–4)
- Tampilkan/sembunyikan section ini

---

### 4.7 Section 7 — Testimonials (Social Proof Kualitatif)

**Tujuan:** Memberikan bukti sosial dari pengguna nyata.

**Elemen:**
- **Section Title**: _"Apa Kata Mereka?"_
- **Testimonial Cards** (carousel, 3–6 card): Tiap card berisi:
  - Avatar/foto user
  - Nama user (bisa inisial untuk privasi)
  - Jabatan/status (e.g., "Mahasiswa Teknik Informatika", "Junior Backend Developer")
  - Kutipan testimonial
  - Rating bintang (1–5)
  - Skill/topik yang dibahas dalam sesi (chip badge)
- **Navigation**: Arrows dan dots untuk carousel

**Admin Controllable:**
- Section title
- Tambah, edit, hapus testimonial card
- Urutan tampilan
- Nama, jabatan, kutipan, rating, avatar URL, chip skill
- Tampilkan/sembunyikan section

---

### 4.8 Section 8 — Use Cases / Skill Categories

**Tujuan:** Membantu calon mentee menemukan relevansi langsung dengan kebutuhannya.

**Elemen:**
- **Section Title**: _"Masalah Apa yang Bisa Dibantu?"_
- **Category Grid** (chip/card berbasis kategori): Min 8 skill/topik, contoh:
  - React · Next.js · Express.js · PostgreSQL · Laravel · REST API · Portfolio Review · Interview Prep · Python · Docker · Git · Machine Learning
- **CTA per kategori**: Klik chip → redirect ke halaman search dengan query prefill
- **CTA utama di bawah**: `Lihat Semua Topik →`

**Admin Controllable:**
- Section title
- Daftar kategori/chip (tambah, edit, hapus, urutan)
- Warna per kategori (opsional)
- Link target per kategori
- Teks CTA utama

---

### 4.9 Section 9 — Mentor CTA (For Mentor Recruitment)

**Tujuan:** Meyakinkan calon mentor untuk bergabung sebagai supply platform.

**Elemen:**
- **Layout**: Split section (kiri: copy, kanan: visual/ilustrasi)
- **Badge/Tag**: `Khusus untuk Mentor`
- **Headline**: _"Jadikan Keahlianmu Sumber Penghasilan Tambahan"_
- **Sub-headline**: Penjelasan singkat manfaat jadi mentor di Stride
- **Benefit List** (3–4 poin dengan ikon):
  - _"Set harga sesimu sendiri"_
  - _"Jadwal fleksibel sesuai waktumu"_
  - _"Bantu seseorang dan buat dampak nyata"_
  - _"Proses pendaftaran mudah dan cepat"_
- **CTA Button**: `Daftar Jadi Mentor Sekarang →`
- **Catatan kecil**: _"Pendaftaran gratis. Profil direview oleh tim kami sebelum live."_

**Admin Controllable:**
- Headline dan sub-headline
- Daftar benefit (tambah/edit/hapus, min 2 max 6)
- Teks dan link CTA button
- Catatan kecil di bawah CTA
- URL visual/ilustrasi

---

### 4.10 Section 10 — FAQ (Frequently Asked Questions)

**Tujuan:** Menghilangkan keraguan dan objeksi umum sebelum konversi.

**Elemen:**
- **Section Title**: _"Pertanyaan yang Sering Ditanyakan"_
- **Accordion List** (min 6 FAQ): Contoh pertanyaan:
  - _"Bagaimana cara memilih mentor yang tepat?"_
  - _"Berapa lama durasi sesi?"_
  - _"Apakah bisa refund jika mentor menolak?"_
  - _"Bagaimana meeting dilakukan?"_
  - _"Apa itu Digital Learning Report?"_
  - _"Apakah saya harus bayar dulu sebelum mentor accept?"_
- **Perilaku Accordion**: Expand/collapse per item, satu item buka sekaligus

**Admin Controllable:**
- Section title
- Tambah, edit, hapus FAQ item
- Urutan FAQ
- Tampilkan/sembunyikan section

---

### 4.11 Section 11 — Final CTA / Call to Action Banner

**Tujuan:** Konversi terakhir untuk pengunjung yang sudah scroll hingga bawah halaman.

**Elemen:**
- **Full-width CTA Banner** dengan background gradient/solid warna brand
- **Headline**: _"Siap Selesaikan Masalahmu Hari Ini?"_
- **Sub-copy**: _"Temukan mentor yang tepat dan booking sesi dalam hitungan menit."_
- **Primary CTA**: `Cari Mentor Sekarang` → halaman search
- **Secondary CTA**: `Pelajari Cara Kerja ↑` → scroll ke section how it works

**Admin Controllable:**
- Headline text
- Sub-copy text
- Teks dan link primary CTA
- Teks dan link secondary CTA
- Warna background banner

---

### 4.12 Section 12 — Footer

**Tujuan:** Navigasi sekunder, kredibilitas legal, dan link sosial media.

**Elemen:**
- **Logo + tagline singkat** (kolom kiri)
- **Link Navigasi** (kolom tengah): Cara Kerja · Cari Mentor · Jadi Mentor · Tentang Kami
- **Link Legal** (kolom kanan): Syarat & Ketentuan · Kebijakan Privasi · Hubungi Kami
- **Social Media Icons**: Instagram · LinkedIn · Twitter/X
- **Copyright text**: `© 2026 Stride. All rights reserved.`

**Admin Controllable:**
- Tagline singkat
- Link navigasi (label dan URL)
- Link sosial media (URL masing-masing)
- Email/nomor kontak
- Copyright text

---

## 5. Admin Dashboard (Landing Page CMS)

### 5.1 Tujuan Admin Dashboard

Admin Dashboard memungkinkan tim Stride mengubah konten landing page secara real-time tanpa perlu deployment ulang atau mengubah kode. Perubahan langsung ter-reflect di landing page.

### 5.2 Akses dan Autentikasi

- Halaman admin hanya dapat diakses oleh user dengan role `admin`
- URL: `/admin/landing-page` (atau sub-domain terpisah `/cms`)
- Menggunakan autentikasi yang sama dengan sistem Stride (JWT/session)
- Tidak ada akses publik ke dashboard ini

### 5.3 Struktur Admin Dashboard

#### 5.3.1 Sidebar Navigasi Admin

```
Landing Page CMS
├── Overview (Preview)
├── Navbar
├── Hero Section
├── Pain Points
├── How It Works
├── Featured Mentors
├── Statistics
├── Testimonials
├── Skill Categories
├── Mentor CTA
├── FAQ
├── Final CTA Banner
└── Footer
```

#### 5.3.2 Fitur Global

- **Live Preview Panel**: Panel kanan menampilkan preview landing page secara real-time saat admin mengedit
- **Save Draft**: Menyimpan perubahan tanpa publish
- **Publish**: Mempublish perubahan ke landing page live
- **Discard Changes**: Membatalkan semua perubahan yang belum di-save
- **Version History**: Melihat dan rollback ke versi sebelumnya (min 10 versi terakhir)
- **Section Toggle**: Tampilkan/sembunyikan section tertentu di landing page tanpa menghapus kontennya

#### 5.3.3 Editor Per Section

Setiap section memiliki form editor tersendiri. Tipe field yang digunakan:

| Tipe Field | Digunakan Untuk |
|---|---|
| Text Input | Headline, label, tagline pendek |
| Rich Text / Textarea | Deskripsi panjang, sub-headline, testimonial |
| Image URL / Upload | Avatar, hero image, ilustrasi |
| Toggle/Switch | Tampilkan / sembunyikan section atau elemen |
| Number Input | Nilai statistik, jumlah card yang ditampilkan |
| Color Picker | Warna background, warna badge |
| Link Input | URL CTA, URL sosial media |
| Sortable List | Urutan item (drag-and-drop reorder) |
| Multi-item Manager | Tambah / edit / hapus item dalam list (FAQ, testimonial, mentor card) |
| Select/Dropdown | Pilih mentor dari daftar approved mentor |

---

### 5.4 Data Model — Landing Page Content

Konten landing page disimpan di database sebagai JSON atau tabel terstruktur.

#### Tabel: `LandingPageConfig`

```
id               : UUID (PK)
section_key      : VARCHAR (e.g., "hero", "faq", "testimonials")
content_json     : JSONB  -- konten dinamis per section
is_visible       : BOOLEAN (default: true)
version          : INTEGER
published_at     : TIMESTAMP
updated_at       : TIMESTAMP
updated_by       : UUID (FK → User.id)
```

#### Tabel: `LandingPageVersion`

```
id               : UUID (PK)
section_key      : VARCHAR
content_json     : JSONB
version          : INTEGER
created_at       : TIMESTAMP
created_by       : UUID (FK → User.id)
```

#### Model: Testimonial

```
id               : UUID (PK)
avatar_url       : VARCHAR
name             : VARCHAR
role_label       : VARCHAR  (e.g., "Mahasiswa Informatika")
quote            : TEXT
rating           : INTEGER (1–5)
skill_tag        : VARCHAR
is_visible       : BOOLEAN
order_index      : INTEGER
created_at       : TIMESTAMP
```

#### Model: FAQ

```
id               : UUID (PK)
question         : TEXT
answer           : TEXT
is_visible       : BOOLEAN
order_index      : INTEGER
created_at       : TIMESTAMP
```

---

### 5.5 API Endpoints Admin CMS

Mengikuti konvensi `/api/v1/admin/landing-page`:

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/api/v1/admin/landing-page/sections` | Ambil semua config section |
| `GET` | `/api/v1/admin/landing-page/sections/:key` | Ambil config section tertentu |
| `PUT` | `/api/v1/admin/landing-page/sections/:key` | Update config section |
| `POST` | `/api/v1/admin/landing-page/publish` | Publish draft ke live |
| `GET` | `/api/v1/admin/landing-page/versions` | List version history |
| `POST` | `/api/v1/admin/landing-page/rollback/:versionId` | Rollback ke versi tertentu |
| `GET` | `/api/v1/admin/landing-page/testimonials` | List semua testimonial |
| `POST` | `/api/v1/admin/landing-page/testimonials` | Tambah testimonial baru |
| `PUT` | `/api/v1/admin/landing-page/testimonials/:id` | Edit testimonial |
| `DELETE` | `/api/v1/admin/landing-page/testimonials/:id` | Hapus testimonial |
| `PUT` | `/api/v1/admin/landing-page/testimonials/reorder` | Ubah urutan testimonial |
| `GET` | `/api/v1/admin/landing-page/faqs` | List semua FAQ |
| `POST` | `/api/v1/admin/landing-page/faqs` | Tambah FAQ baru |
| `PUT` | `/api/v1/admin/landing-page/faqs/:id` | Edit FAQ |
| `DELETE` | `/api/v1/admin/landing-page/faqs/:id` | Hapus FAQ |
| `PUT` | `/api/v1/admin/landing-page/faqs/reorder` | Ubah urutan FAQ |

**Public endpoint untuk landing page:**

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/api/v1/landing-page` | Ambil semua konten yang dipublish (public, no auth) |

---

### 5.6 Authorization

- Semua endpoint `/api/v1/admin/landing-page/*` wajib middleware `authenticate` + `authorize('admin')`
- `GET /api/v1/landing-page` adalah public endpoint tanpa auth
- Admin tidak bisa mengakses endpoint ini dengan role `mentor` atau `mentee`

---

## 6. Content Schema Per Section (JSON)

### Hero Section

```json
{
  "headline": "Stuck di Coding Problem? Temukan Mentor Praktisi untuk Sesi 1-on-1",
  "sub_headline": "Bukan kursus panjang. Sesi langsung dengan mentor yang menyelesaikan masalahmu.",
  "cta_primary_text": "Temukan Mentor Sekarang",
  "cta_primary_url": "/search",
  "cta_secondary_text": "Daftar Jadi Mentor",
  "cta_secondary_url": "/signup?role=mentor",
  "social_proof_text": "Bergabung dengan 500+ mentee yang sudah menyelesaikan sesi mereka",
  "hero_image_url": "https://...",
  "badges": [
    { "text": "Mulai dari Rp 75.000", "visible": true },
    { "text": "Respons < 2 Jam", "visible": true }
  ]
}
```

### Statistics Section

```json
{
  "title": "Dipercaya oleh Ribuan Pelajar",
  "show_title": true,
  "stats": [
    { "label": "Mentor Aktif", "value": "50+", "visible": true },
    { "label": "Sesi Selesai", "value": "200+", "visible": true },
    { "label": "Rating Rata-rata", "value": "4.8★", "visible": true },
    { "label": "Topik Skill", "value": "30+", "visible": true }
  ]
}
```

---

## 7. Non-Functional Requirements

### Performance
- Landing page harus mencapai **LCP (Largest Contentful Paint) < 2.5 detik** pada koneksi 4G
- First page load harus mengambil konten dari cache/CDN jika memungkinkan
- Konten CMS di-cache, invalidasi cache terjadi saat admin publish perubahan

### SEO
- Setiap section menggunakan semantic HTML (`<section>`, `<h1>`, `<h2>`, dst.)
- Meta title dan description dapat dikonfigurasi via Admin Dashboard
- Open Graph tags untuk preview saat dibagikan di sosial media
- Sitemap dan robots.txt tersedia

### Responsiveness
- Landing page harus responsif untuk: Mobile (320px+), Tablet (768px+), Desktop (1280px+)
- Admin Dashboard minimal responsif untuk tablet dan desktop

### Accessibility
- Contrast ratio memenuhi WCAG AA
- Semua gambar memiliki `alt` text yang dapat dikonfigurasi
- Keyboard navigation berfungsi untuk semua interaksi (accordion FAQ, carousel, CTA)

### Security
- Admin Dashboard hanya dapat diakses dengan autentikasi valid
- Input di Admin Dashboard wajib di-sanitize untuk mencegah XSS
- API admin dilindungi rate limiting

---

## 8. Tech Stack Recommendation

### Frontend (Landing Page)
- **Framework**: Next.js (SSR/SSG untuk SEO optimal)
- **Styling**: Vanilla CSS / CSS Modules
- **Hosting**: Vercel
- **Font**: Inter atau Outfit dari Google Fonts

### Frontend (Admin Dashboard CMS)
- **Framework**: Next.js (halaman `/admin` dalam project yang sama)
- **Rich Text Editor**: TipTap atau react-quill (untuk field testimonial/FAQ)
- **Drag-and-drop Reorder**: dnd-kit

### Backend (API)
- Menggunakan backend Express.js yang sudah ada di repository Stride
- Tambah route group `/api/v1/admin/landing-page` dan `/api/v1/landing-page`
- Tambah model Prisma: `LandingPageConfig`, `LandingPageVersion`, `Testimonial`, `FAQ`

---

## 9. Scope dan Prioritas Fitur

| Fitur | Prioritas | Keterangan |
|---|---|---|
| Landing page statis (12 section) | P0 | Core deliverable |
| Admin Dashboard – edit konten | P0 | Core deliverable |
| Publish / Discard perubahan | P0 | Wajib agar admin bisa kontrol kapan perubahan live |
| CRUD Testimonial di admin | P0 | Bisa diisi manual |
| CRUD FAQ di admin | P0 | Bisa diisi manual |
| Section visibility toggle | P0 | Fleksibilitas ops |
| Featured Mentor picker | P1 | Butuh integrasi dengan data mentor |
| Version history & rollback | P1 | Nice to have, safety net |
| Live preview real-time | P1 | Meningkatkan UX admin |
| SEO meta config via admin | P1 | Penting untuk growth |
| Image upload (bukan URL saja) | P2 | URL dulu untuk MVP |
| Multi-language support | P3 | Tidak di scope V1 |

---

## 10. Out of Scope V1

- A/B testing konten landing page
- Landing page per segmen (mentor vs mentee terpisah)
- Animasi kompleks berbasis scroll (parallax depth > 1 layer)
- Integrasi CRM / email capture form di landing page
- Blog atau content hub

---

## 11. Acceptance Criteria

### Landing Page

- [ ] Semua 12 section anatomy tersedia dan tampil dengan benar
- [ ] Landing page responsif di mobile, tablet, dan desktop
- [ ] CTA button mengarah ke URL yang benar
- [ ] FAQ accordion berfungsi
- [ ] Mentor carousel/grid menampilkan data mentor featured
- [ ] Statistik ditampilkan sesuai data dari admin
- [ ] Page load time < 3 detik pada jaringan standar
- [ ] Meta title dan description tersedia

### Admin Dashboard

- [ ] Admin bisa login dan mengakses `/admin/landing-page`
- [ ] Admin bisa edit teks Hero Section dan menyimpan
- [ ] Perubahan yang disimpan ter-reflect di landing page setelah publish
- [ ] Admin bisa menambah testimonial baru
- [ ] Admin bisa menghapus testimonial
- [ ] Admin bisa menambah FAQ baru
- [ ] Admin bisa mengubah urutan FAQ
- [ ] Admin bisa toggle visibility section
- [ ] Admin bisa rollback ke versi sebelumnya
- [ ] Mentor dengan role `mentee` atau `mentor` tidak bisa mengakses admin dashboard

---

## 12. Open Questions

1. **Featured Mentor Selection**: Apakah mentor yang tampil di landing page dipilih manual oleh admin dari list mentor approved, atau menggunakan logika otomatis (e.g., tertinggi rating, terbanyak booking)?
   - **Recommended**: Manual selection untuk V1, otomatis di Phase 2.

2. **Image Hosting**: Untuk V1, apakah image diterima via URL eksternal (admin paste URL) atau perlu upload langsung ke storage (Cloudinary, S3)?
   - **Recommended**: URL saja untuk V1, upload di Phase 2.

3. **Testimonial Source**: Apakah testimonial diambil dari review/booking yang sudah completed, atau diisi manual oleh admin sebagai kurated testimonial?
   - **Recommended**: Manual input untuk V1, karena sistem review masih opsional di MVP.

4. **Publish Mechanism**: Apakah perubahan konten langsung hidup saat di-save (optimistic), atau harus melalui tombol Publish secara eksplisit (safer)?
   - **Recommended**: Explicit publish untuk keamanan.

5. **Cache Invalidation**: Saat admin publish, bagaimana landing page di-refresh? SSR invalidation, CDN purge, atau polling?
   - **Recommended**: Revalidate on publish dengan Next.js ISR atau SSR fresh fetch.

---

*Dokumen ini adalah PRD untuk Landing Page Stride V1. Setiap perubahan scope harus didokumentasikan di versi baru dokumen ini.*
