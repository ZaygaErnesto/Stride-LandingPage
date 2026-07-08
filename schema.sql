-- ==========================================
-- STRIDE LANDING PAGE & CMS SCHEMA (SUPABASE)
-- ==========================================

-- 1. DROP TABLES IF EXIST
DROP TABLE IF EXISTS landing_page_config CASCADE;
DROP TABLE IF EXISTS testimonials CASCADE;
DROP TABLE IF EXISTS faqs CASCADE;

-- 2. CREATE TABLES

-- Table: landing_page_config
CREATE TABLE landing_page_config (
  section_key   TEXT PRIMARY KEY,          -- 'navbar', 'hero', 'pain_points', etc.
  content_json  JSONB NOT NULL DEFAULT '{}',
  is_visible    BOOLEAN NOT NULL DEFAULT true,
  updated_at    TIMESTAMPTZ DEFAULT now()
);

-- Table: testimonials
CREATE TABLE testimonials (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  role_label  TEXT,
  quote       TEXT NOT NULL,
  avatar_url  TEXT,
  rating      INTEGER CHECK (rating BETWEEN 1 AND 5),
  skill_tag   TEXT,
  is_visible  BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- Table: faqs
CREATE TABLE faqs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question    TEXT NOT NULL,
  answer      TEXT NOT NULL,
  is_visible  BOOLEAN DEFAULT true,
  order_index INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- 3. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE landing_page_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

-- 4. CREATE POLICIES
-- Public Read Access (All)
CREATE POLICY "Public read landing_page_config" ON landing_page_config
  FOR SELECT TO anon, authenticated USING (is_visible = true);

CREATE POLICY "Public read testimonials" ON testimonials
  FOR SELECT TO anon, authenticated USING (is_visible = true);

CREATE POLICY "Public read faqs" ON faqs
  FOR SELECT TO anon, authenticated USING (is_visible = true);

-- Admin Full Access (Authenticated users only)
CREATE POLICY "Admin full access landing_page_config" ON landing_page_config
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Admin full access testimonials" ON testimonials
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Admin full access faqs" ON faqs
  FOR ALL TO authenticated USING (true);


-- 5. SEED DATA FOR LANDING_PAGE_CONFIG

-- Section 1: navbar
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'navbar',
  '{
    "cta_text": "Daftar Gratis",
    "cta_url": "/signup",
    "cta_outline_text": "Masuk",
    "cta_outline_url": "/login",
    "show_announcement": true,
    "announcement_text": "Sesi mentoring perdana Stride diskon 50%! Gunakan kode promo: PERDANA50",
    "menu_links": [
      {"label": "Cara Kerja", "url": "#how-it-works"},
      {"label": "Mentor", "url": "#featured-mentors"},
      {"label": "Testimoni", "url": "#testimonials"},
      {"label": "Kategori", "url": "#categories"},
      {"label": "FAQ", "url": "#faq"}
    ]
  }'::jsonb,
  true
);

-- Section 2: hero
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'hero',
  '{
    "headline": "Stuck di Coding Problem? Temukan Mentor Praktisi untuk Sesi 1-on-1",
    "sub_headline": "Bukan kursus panjang atau tutorial YouTube biasa. Sesi live debugging langsung dengan mentor berpengalaman yang memahami masalah spesifik Anda.",
    "cta_primary_text": "Temukan Mentor Sekarang",
    "cta_primary_url": "#featured-mentors",
    "cta_secondary_text": "Daftar Jadi Mentor →",
    "cta_secondary_url": "#mentor-cta",
    "social_proof_text": "Bergabung dengan 500+ mentee yang sukses keluar dari debugging hell",
    "hero_image_url": "",
    "show_badge": true,
    "badge_price": "Mulai Rp 75.000",
    "badge_response": "Respons < 2 Jam"
  }'::jsonb,
  true
);

-- Section 3: pain_points
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'pain_points',
  '{
    "title": "Pernah Mengalami Ini?",
    "transition_copy": "Stride hadir untuk momen-momen kritis ini. Kami menghubungkan Anda secara instan dengan praktisi yang sudah melewati masalah tersebut.",
    "cards": [
      {
        "icon": "⏰",
        "title": "Deadline Besok Pagi",
        "description": "Thesis atau tugas kantor harus selesai besok, tapi bug aneh belum terpecahkan selama berjam-jam."
      },
      {
        "icon": "📺",
        "title": "Stuck Setelah 10 Tutorial",
        "description": "Sudah menonton video tutorial dan membaca dokumentasi, tapi implementasi di codebase Anda tetap error."
      },
      {
        "icon": "💼",
        "title": "Persiapan Interview Mepet",
        "description": "Interview teknis tinggal 2 hari lagi, butuh mock interview dan review portofolio oleh ahlinya."
      },
      {
        "icon": "🚀",
        "title": "Stack Baru di Kantor",
        "description": "Perusahaan migrasi ke teknologi baru (misal Docker/Kubernetes) dan tidak ada senior tempat Anda bertanya."
      }
    ]
  }'::jsonb,
  true
);

-- Section 4: how_it_works
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'how_it_works',
  '{
    "title": "Cara Kerja Stride",
    "cta_text": "Mulai Sekarang →",
    "cta_url": "#featured-mentors",
    "steps": [
      {
        "icon": "Search",
        "title": "Cari Mentor",
        "description": "Ketik teknologi atau masalah spesifik Anda. Sistem kami akan menyaring mentor praktisi yang paling relevan."
      },
      {
        "icon": "Calendar",
        "title": "Pilih & Booking",
        "description": "Pilih jadwal luang mentor, unggah deskripsi singkat atau error log Anda, lalu lakukan pembayaran instan."
      },
      {
        "icon": "Video",
        "title": "Sesi 1-on-1 Live",
        "description": "Lakukan video call (Google Meet/Zoom) untuk remote debugging, pair programming, atau konsultasi terarah."
      },
      {
        "icon": "FileText",
        "title": "Laporan Belajar",
        "description": "Dapatkan Digital Learning Report pasca-sesi dari mentor berisi link rekaman, catatan solusi, dan materi referensi."
      }
    ]
  }'::jsonb,
  true
);

-- Section 5: featured_mentors
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'featured_mentors',
  '{
    "title": "Mentor Pilihan Stride",
    "subtitle": "Praktisi dari top tech companies siap mendampingi Anda melewati rintangan teknis.",
    "cta_all_text": "Lihat Semua Mentor",
    "cta_all_url": "#",
    "mentors": [
      {
        "name": "Budi Santoso",
        "avatar_url": "",
        "role_label": "Senior Backend Eng @ Tokopedia",
        "bio": "Spesialisasi di Node.js, PostgreSQL scaling, dan arsitektur microservices. Siap membantu troubleshooting API lambat.",
        "skills": ["Node.js", "PostgreSQL", "Redis", "Docker"],
        "rating": 5,
        "price": "Rp 90.000/sesi"
      },
      {
        "name": "Siti Rahma",
        "avatar_url": "",
        "role_label": "Tech Lead @ Gojek",
        "bio": "Berpengalaman 6 tahun mengoptimalkan aplikasi React/Next.js. Ahli dalam merapikan state management dan performa UI.",
        "skills": ["React", "Next.js", "TypeScript", "Tailwind"],
        "rating": 5,
        "price": "Rp 120.000/sesi"
      },
      {
        "name": "Alex Wijaya",
        "avatar_url": "",
        "role_label": "DevOps Engineer @ DANA",
        "bio": "Senang menjinakkan Docker Compose, CI/CD pipeline error, dan deployment AWS. Mari buat deployment Anda mulus.",
        "skills": ["Docker", "AWS", "GitHub Actions", "CI/CD"],
        "rating": 4.9,
        "price": "Rp 100.000/sesi"
      }
    ]
  }'::jsonb,
  true
);

-- Section 6: statistics
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'statistics',
  '{
    "title": "Dipercaya oleh Ribuan Developer",
    "show_title": true,
    "stats": [
      {"label": "Mentor Aktif", "value": "50+"},
      {"label": "Sesi Selesai", "value": "200+"},
      {"label": "Rating Rata-rata", "value": "4.8★"},
      {"label": "Topik Skill", "value": "30+"}
    ]
  }'::jsonb,
  true
);

-- Section 7: testimonials_section
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'testimonials_section',
  '{
    "title": "Apa Kata Mereka?"
  }'::jsonb,
  true
);

-- Section 8: skill_categories
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'skill_categories',
  '{
    "title": "Masalah Apa yang Bisa Dibantu?",
    "cta_text": "Lihat Semua Topik",
    "cta_url": "#",
    "categories": [
      {"label": "React.js", "url": "#"},
      {"label": "Next.js", "url": "#"},
      {"label": "Express.js", "url": "#"},
      {"label": "PostgreSQL", "url": "#"},
      {"label": "Laravel", "url": "#"},
      {"label": "REST API", "url": "#"},
      {"label": "Docker", "url": "#"},
      {"label": "Git & GitHub", "url": "#"},
      {"label": "Python", "url": "#"},
      {"label": "Interview Prep", "url": "#"},
      {"label": "Review Portofolio", "url": "#"}
    ]
  }'::jsonb,
  true
);

-- Section 9: mentor_cta
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'mentor_cta',
  '{
    "badge": "Khusus untuk Mentor",
    "headline": "Jadikan Keahlianmu Sumber Penghasilan Tambahan",
    "sub_headline": "Bergabunglah sebagai mentor Stride. Bantu sesama developer memecahkan masalah mereka secara fleksibel sembari meningkatkan personal brand dan income Anda.",
    "cta_text": "Daftar Jadi Mentor Sekarang →",
    "cta_url": "/signup?role=mentor",
    "footnote": "Pendaftaran 100% gratis. Profil akan ditinjau oleh tim kami dalam 24 jam sebelum aktif.",
    "benefits": [
      "Tentukan tarif per sesi Anda sendiri",
      "Jadwal fleksibel (atur jam sibuk Anda)",
      "Bangun kredibilitas portofolio pengajaran",
      "Proses pencairan dana otomatis dan aman"
    ]
  }'::jsonb,
  true
);

-- Section 10: faq_section
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'faq_section',
  '{
    "title": "Pertanyaan yang Sering Ditanyakan"
  }'::jsonb,
  true
);

-- Section 11: final_cta
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'final_cta',
  '{
    "headline": "Siap Selesaikan Masalahmu Hari Ini?",
    "sub_copy": "Temukan mentor yang tepat, booking sesi Anda, dan mari selesaikan masalah Anda bersama-sama.",
    "cta_primary_text": "Cari Mentor Sekarang",
    "cta_primary_url": "#featured-mentors",
    "cta_secondary_text": "Pelajari Cara Kerja ↑",
    "cta_secondary_url": "#how-it-works"
  }'::jsonb,
  true
);

-- Section 12: footer
INSERT INTO landing_page_config (section_key, content_json, is_visible) VALUES (
  'footer',
  '{
    "tagline": "Stride menghubungkan mentee dengan mentor praktisi berpengalaman untuk bimbingan langsung, terarah, dan personal.",
    "email": "support@stride.id",
    "copyright": "© 2026 Stride. All rights reserved.",
    "nav_links": [
      {"label": "Cara Kerja", "url": "#how-it-works"},
      {"label": "Cari Mentor", "url": "#featured-mentors"},
      {"label": "Jadi Mentor", "url": "#mentor-cta"},
      {"label": "Tentang Kami", "url": "#"}
    ],
    "legal_links": [
      {"label": "Syarat & Ketentuan", "url": "#"},
      {"label": "Kebijakan Privasi", "url": "#"},
      {"label": "Hubungi Kami", "url": "#"}
    ],
    "social_links": [
      {"label": "LinkedIn", "url": "https://linkedin.com"},
      {"label": "Instagram", "url": "https://instagram.com"},
      {"label": "Twitter/X", "url": "https://x.com"}
    ]
  }'::jsonb,
  true
);


-- 6. SEED DATA FOR TESTIMONIALS
INSERT INTO testimonials (name, role_label, quote, rating, skill_tag, order_index, is_visible) VALUES (
  'Rian Hartono',
  'Mahasiswa S1 Informatika',
  'Stuck 3 hari di Docker compose error saat deploy project kuliah. Mentor di Stride langsung ngebantu nemu salah spasi di file yaml-nya dalam 15 menit. Penyelamat!',
  5,
  'Docker',
  0,
  true
);

INSERT INTO testimonials (name, role_label, quote, rating, skill_tag, order_index, is_visible) VALUES (
  'Dewi Sartika',
  'Junior Frontend Developer',
  'Sesi mock interview sama Tech Lead senior di sini ngebantu banget ngurangin grogi dan ngasih feedback langsung soal portofolio React saya. Recomended banget!',
  5,
  'React',
  1,
  true
);

INSERT INTO testimonials (name, role_label, quote, rating, skill_tag, order_index, is_visible) VALUES (
  'Feri Pratama',
  'Self-taught Learner',
  'Sempet bingung belajar Next.js App Router dari nol. Mentor Stride jelasin konsep routing & layout dengan sangat taktis dan dikasih tugas mini yang langsung nempel.',
  5,
  'Next.js',
  2,
  true
);


-- 7. SEED DATA FOR FAQS
INSERT INTO faqs (question, answer, order_index, is_visible) VALUES (
  'Bagaimana cara memilih mentor yang tepat?',
  'Anda bisa melakukan pencarian berdasarkan kata kunci skill atau masalah Anda. Periksa profil mentor, bidang keahlian, ulasan dari mentee sebelumnya, dan ketersediaan waktu mereka di Stride.',
  0,
  true
);

INSERT INTO faqs (question, answer, order_index, is_visible) VALUES (
  'Berapa lama durasi per sesi mentoring?',
  'Secara default, satu sesi mentoring terhitung selama 60 menit. Namun, Anda bisa memesan sesi ganda jika merasa masalah teknis Anda cukup kompleks dan membutuhkan waktu lebih lama.',
  1,
  true
);

INSERT INTO faqs (question, answer, order_index, is_visible) VALUES (
  'Apakah saya bisa mengajukan refund jika mentor membatalkan sesi?',
  'Tentu saja. Jika mentor membatalkan atau tidak hadir dalam sesi yang telah dijadwalkan tanpa pemberitahuan sebelumnya, dana Anda akan dikembalikan 100% secara utuh ke saldo Anda.',
  2,
  true
);

INSERT INTO faqs (question, answer, order_index, is_visible) VALUES (
  'Bagaimana video call sesi mentoring dilakukan?',
  'Setelah pemesanan disetujui oleh mentor, detail pesanan Anda akan menampilkan tombol link video meeting (Google Meet atau Zoom) yang disiapkan secara otomatis oleh platform.',
  3,
  true
);

INSERT INTO faqs (question, answer, order_index, is_visible) VALUES (
  'Apa itu Digital Learning Report?',
  'Digital Learning Report adalah rangkuman sesi yang dibuat mentor pasca-pertemuan. Berisi catatan kendala, file solusi codebase, link rekaman sesi, dan referensi bacaan untuk mentee.',
  4,
  true
);

INSERT INTO faqs (question, answer, order_index, is_visible) VALUES (
  'Apakah saya harus melakukan pembayaran di awal sebelum mentor menyetujui?',
  'Ya, dana dibayarkan di awal saat melakukan booking. Pembayaran ini ditahan secara aman oleh sistem Stride (Escrow) dan baru akan diteruskan ke mentor setelah sesi selesai dilakukan dan dikonfirmasi mentee.',
  5,
  true
);
