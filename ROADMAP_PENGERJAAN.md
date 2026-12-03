# ROADMAP PENGERJAAN & AUDIT TEKNIS — WEB BEM PNJ 2026 (KABINET SIMPUL PERUBAHAN)

Dokumen ini menjadi panduan utama lintas sesi/chat untuk menyelesaikan pengisian data asli, perbaikan bug teknis, serta penyeragaman desain website **BEM PNJ 2026 — Kabinet Simpul Perubahan** (`Laravel 12 Stateless API + React 19 + Tailwind CSS v4`).

---

## 1. Keputusan & Aturan Global (WAJIB DIIKUTI SEMUA TAHAP)

1. **Sumber Foto Dokumentasi & Artikel:**
   - Seluruh foto galeri dokumentasi kegiatan, background seksi kegiatan/agenda, dan thumbnail artikel berita/kajian/event **HANYA menggunakan foto dokumentasi asli dari folder `FORKA/Dokumentasi` di Google Drive** (`Pra-Forka`, `Forka 1`, `Forka 2`, `Forka 3`, `Forka 4`). Jangan gunakan foto stok Unsplash lagi.
2. **Penyimpanan Gambar dari Google Drive:**
   - Semua foto yang diambil dari Google Drive (baik foto dokumentasi `FORKA` maupun 114 foto diri `Mahasiswa Berprestasi`) **wajib diunduh ke lokal, dikompres ke format ringan (WebP / JPG teroptimasi, maks ~150–300 KB per foto)**, dan disimpan di dalam proyek lokal (mis. `public/images/forka/`, `public/images/prestasi/`, atau `resources/js/assets/`) agar loading cepat dan tidak terkena blokir embed/cookie Google Drive.
3. **Penanganan Tab "Info Magang" (`/student-links`):**
   - Karena data *Lowongan Magang* di Google Drive saat ini masih kosong (`0` baris), **tetap tampilkan tab Info Magang** di halaman publik `/student-links` dengan dukungan tabel database (`internships`) + API + CRUD Admin penuh, serta tampilkan *empty state* yang rapi (*"Belum ada lowongan magang saat ini"*). Jangan tampilkan data dummy/fiktif.
4. **Penanganan 3 Gambar Bidang Kemahasiswaan (`resources/js/assets/images/kemas/`):**
   - File `kabid-kemas.png`, `dept-advok.png`, dan `dept-pnk.png` saat ini masih berupa *screenshot* Instagram. **Rapikan/crop otomatis elemen UI Instagram** (tombol panah slide `>` di kanan, titik indikator carousel di bawah, ikon tag akun di kiri bawah, serta rapikan area header bila perlu) dan optimalkan ukurannya.
5. **Kontak Resmi & Media Sosial BEM PNJ:**
   - **WhatsApp Resmi (Ruang Advokasi / Kontak):** `081386336243` (`https://wa.me/6281386336243`)
   - **Email Resmi:** `contact.bempnj@gmail.com`
   - **Alamat Sekretariat:** `Gedung Administrasi Jurusan, Kampus Baru UI Depok 16425`
   - **Instagram Resmi:** `@bempnj` (`https://www.instagram.com/bempnj/`)
   - **Ikon Medsos Lain (Twitter/X, YouTube, dll.):** Sembunyikan ikon medsos di Footer yang belum memiliki URL resmi (jangan biarkan `href="#"`).
6. **Keamanan File Arsip di Root Proyek:**
   - **JANGAN MENGHAPUS** file `.zip` (`vendor.zip`, `public.zip`, `node_modules.zip`, `app.zip`, `bootstrap.zip`, `config.zip`, `database.zip`, `routes.zip`, `storage.zip`, `tests.zip`, `resources/js/assets/images.zip`) maupun `node_update.msi` di proyek. Cukup pastikan pola `*.zip` dan `*.msi` masuk ke `.gitignore` agar tidak mengganggu Git.
7. **Tips Akses CLI Google Drive (`gdrive`) & Google Sheets (`gsheets`):**
   - Gunakan skill `gdrive` dan `gsheets` (akun sudah terhubung).
   - Untuk menghindari `RATE_LIMIT_EXCEEDED` dari kuota proyek bersama Google Drive API, jalankan maksimal **1–2 perintah `gdrive` secara berurutan/paralel per giliran** (atau beri jeda singkat jika mengunduh banyak file melalui script batch dengan *retry/backoff*). Untuk spreadsheet, utamakan `gsheets readonly read-all <ID> --markdown-links --json`.

---

## 2. Peta ID Google Drive (Arsip Kabinet Simpul Perubahan 2026 — Dept. P&K)

- **Root Folder (`KABINET SIMPUL PERUBAHAN 2026`):** `10bcLIc5IpdgI_O_ar1f0YAaQeaeCzuq4`
- **Brief & Referensi Desain Web (`SIGAP PNJ` — `1sBiMhQuI4Hr_VGYs_q_YeIuBI2TrsTcK`):**
  - Google Doc **Brief Website BEM**: `1Cfo-YtjzWTf3I09gTXF0tRPtBsexjaLCrdjsSxIisVs`
  - Folder **Referensi Website BEM**: `1b8SfkJ-z_h0HOiePqZ6HZ0eLiWlkT-gz` (`Overview`: `1AHqnuFIUwdDKa5AajwLIRpr98pM_CZnp`, `FEB UGM`: `1Yjnc7EpNHgjvMFeWY-jvLbZ2dcFu3kzi`, `FEB UI`: `1ZsNTzdP0zCntd0yvHM7s6TuzEwSezgqt`, `UNAIR`: `1P_AD9c8SQVB3r-KK3dFdBi75fdpQ4ic5`)
- **Data Mahasiswa Berprestasi (`PRESTASI/Mahasiswa Berprestasi` — `1Y0sbyfDLUTz2GAHu4bKxTjBH108JZP43`):**
  - Spreadsheet **Pendataan Mahasiswa Berprestasi** (115 baris: 72 Individu, 43 Kelompok; **114 baris setuju publikasi BEM PNJ** lengkap dengan ID file foto diri GDrive): `1cubg-wzXu784q21HIKLvZkzbKSUupAkL_uIbSFGP8lE`
  - Folder File Responses Foto/Sertifikat: `1fEVCQVHJqtDM5MvKDlCe2o8kns8EGhMx2yem407zlCwNoL2F3O78X2CvlOYxF42R1cXJb44v`
- **Data Beasiswa & Lomba (`PRESTASI/Pusat Informasi` — `1AoMU5CCJDHYoFV_rbswzv7eg4xJ1dOUe`):**
  - Spreadsheet **Pusat Informasi** (Tab `Beasiswa`: 11 item asli; Tab `Lomba`: 15 item asli; Tab `Lowongan Magang`: kosong): `1PbIp4Jtc6DG0Qa2pCuNgGvRF_LJNpCAR8cxyy1DcYy0`
- **Dokumen Resmi untuk Pusat Unduhan (`documents`):**
  - PDF **AD-ART IKM PNJ (Amendemen 2020)**: `1P8jShlgq13qZE1H5t3JhNud4brf-iB67`
  - PDF **Kajian GBHK BEM PNJ Periode 2026**: `1OiPxfGsAG4Rg97UZD2peYAfO56AFqqay`
  - PDF **RD FINAL FORKA**: `1ZFEOr3Iicn_FonVQVITKp7OBarQR55ef`
  - Folder **Panduan PKM 2026** (13 PDF resmi skema PKM + Panduan Full `10uITp_AWWV8DvDYrecH-kbJmzC9Q56ue`): `1rhfLzWvd0urx5MqkMj6alP4_-dInZpHX`
  - Folder **Template PKM 2026**: `1dsywwfbzBLZoN61MAzhmgaMPbqVHPNvM`
  - Google Doc **GRAND DESIGN PENA**: `10xUxt1EcosQmLs9KzIIrEVN4_thd5J5uy_juVsektZw`
  - Google Doc **KAK PENA 2026**: `1X2rAHitAXLnb_acyE23p6wHr81RdFp6PDmP7KcOOaeo`
- **Data RKAT, Pengurus, & Timeline Kegiatan:**
  - Spreadsheet **RKAT_BID KEMAHASISWAAN** (Tab `COVER`, `RKAT_P&K`, ` RKAT_ADVOKASI` — berisi detail proker/agenda + daftar nama Kadep, BPH, & Staf P&K dan Advokasi): `1S9om0KKbQuOCqiyMhaZlet-PpCN7_K63JPuynspvWOk`
  - Spreadsheet **Timeline FORKA** (Jadwal & topik FGD 4 sesi Forka bersama HMJ): `1y6le2A3BGZwSFPPoaFLKgbsR-3B1rJlAmnhmf9skmyM`
  - Spreadsheet **Timeline CERDAS** (Hari Besar Nasional & jadwal kolaborasi konten 7 HMJ): `1pNIdzKTx4iGqvYCxATVkOM__jcn1WoKSZ5kbUb2UhRE`
- **Sumber Foto Dokumentasi Resmi (`FORKA/Dokumentasi` — `1E4ZbA-ex1tc6FucH8BpXwV31jbTPwzLJ`):**
  - `Pra-Forka`: `1JRZvFDzuvcgnvgE79p4CuxrC0__o5hq0`
  - `Forka 1` (banyak foto kamera DSLR `IMG_6995.jpg`–`IMG_7020.jpg` & WA): `1RYXNiwvqqGlKumavRth9CfTJx7w1fYwa`
  - `Forka 2`: `1GZVy6Ta4B-WRYGXss5QborNIaGu1nET-`
  - `Forka 3`: `1Q5ODSraLnuSVpj85rb4zZm-d3SDHyGWW`
  - `Forka 4`: `14S9cFK22FpGZNsZR8GYWFNuNvRsxtRNn`

---

## 3. Rincian Pengerjaan 5 Tahap (Per Chat)

### TAHAP 1 (Chat 1): Pondasi Desain Sistem, Tipografi, Navigasi Global & Optimasi Aset Lokal
**Tujuan:** Menyeragamkan identitas visual se-website, mengaktifkan font yang selama ini gagal ter-load, merapikan Navbar/Footer/404, dan mengoptimalkan aset gambar lokal.

1. **Tipografi & Tailwind v4 Theme (`resources/views/welcome.blade.php` & `resources/js/index.css`):**
   - Import Google Fonts **`Syne` (weights 600, 700, 800)** dan **`DM Sans` (weights 400, 500, 600, 700)** di `resources/views/welcome.blade.php` serta set `<title>` & meta description resmi BEM PNJ 2026 Kabinet Simpul Perubahan.
   - Daftarkan `@theme` di `resources/js/index.css` untuk `--font-syne: "Syne", sans-serif;`, `--font-dm: "DM Sans", sans-serif;`, serta token warna utama:
     - Navy Utama: `#01002A`
     - Biru Aksen: `#5399EF`
     - Emas Aksen: `#f9d506`
     - Background Terang: `#f8fafc`
2. **Favicon & Pembersihan File Template/Duplikat:**
   - Ganti `public/favicon.svg` (masih ikon petir Vite) dan `public/favicon.ico` (0 byte) dengan logo resmi BEM PNJ (`resources/js/assets/images/logo.png`).
   - Hapus 17 file logo duplikat `* 1.png` di `resources/js/assets/images/logo/` (`Advok 1.png`, `Bendum 1.png`, dst.) serta SVG bawaan template Vite yang tidak dipakai (`public/icons.svg`, `resources/js/assets/react.svg`, `resources/js/assets/vite.svg`). *(Ingat: JANGAN hapus file `.zip` dan `.msi`, cukup tambahkan `/*.zip`, `/resources/js/assets/images.zip`, dan `/*.msi` ke `.gitignore`).*
   - Satukan library notifikasi toast (hapus duplikasi `react-toastify` di `RuangAdvok.jsx` dan gunakan `react-hot-toast` yang sudah dipasang global di `App.jsx`).
3. **Optimasi Gambar Lokal & Crop Screenshot IG:**
   - Kompres `resources/js/assets/images/logo/filosofi-logo.jpg` (**17,8 MB!**) menjadi ukuran web optimal (< 500 KB, tetap tajam saat di-zoom di modal) dan kompres poster pengurus di `resources/js/assets/images/{ketua-wakil,bpi,biro,pp,rkm,kominfo}/` agar ringan.
   - Rapikan/crop elemen UI screenshot Instagram (panah kanan `>`, titik carousel bawah, ikon tag user kiri bawah) pada `resources/js/assets/images/kemas/{kabid-kemas.png,dept-advok.png,dept-pnk.png}`.
4. **Navbar, Search Trigger, Footer & Halaman 404:**
   - `resources/js/components/Navbar.jsx`: Tampilkan tombol ikon Search (desktop & mobile) yang memanggil `onSearchOpen` (selain shortcut `Ctrl+K`).
   - `resources/js/components/Footer.jsx`: Gunakan `<Link to>` React Router (bukan `<a href>` yang memicu reload penuh), perbaiki link *"Tentang BEM PNJ"* ke `/#about` (tambahkan `id="about"` di `About.jsx`), ganti alamat & email resmi (`contact.bempnj@gmail.com`, `081386336243`, Gedung Administrasi Jurusan Kampus Baru UI Depok 16425), pasang link Instagram `https://www.instagram.com/bempnj/`, dan sembunyikan ikon medsos yang belum ada URL-nya.
   - Buat halaman `NotFoundPage` (`*` route di `resources/js/App.jsx`) dengan desain konsisten `#01002A` + tombol kembali ke Beranda, serta redirect `/admin` ke `/admin/dashboard`.
   -Sinkronkan `.env.example` agar mencantumkan placeholder `VITE_API_URL`, `VITE_URL_APPS_SCRIPT`, dan `CLOUDINARY_*` (tanpa membocorkan secret).

---

### TAHAP 2 (Chat 2): Backend API, Perbaikan Bug Kritis, Skema Tabel Baru & Seeding Data Asli GDrive
**Tujuan:** Menyelesaikan seluruh kebutuhan database & REST API serta mengisi database `sigap_api` dengan data nyata dari Google Drive.

1. **Perbaikan Bug Backend & Keamanan:**
   - `app/Http/Controllers/Api/SearchController.php`: Hapus query `->orWhere('content', ...)` yang menyebabkan **SQL Error 500** (ganti dengan pencarian ke `title`, `excerpt`, dan `whereHas('content', ...)` pada `post_contents`, serta hanya kembalikan post berstatus `'Published'`). Tambahkan juga hasil pencarian dari `documents`, `scholarships`, `competitions`, dan `achievements` bila relevan.
   - `app/Repositories/PostRepository.php` & `app/Http/Controllers/Api/PostController.php`: Pastikan request publik hanya bisa melihat post dengan `status = 'Published'`, sedangkan request admin terautentikasi (mis. dengan query `?scope=admin` atau route admin/auth check) bisa melihat semua status (`Draft`, `Published`, `Archived`).
   - `app/Http/Resources/PostListResource.php`: Sertakan field `excerpt` (selain `short_description`) dan `link` agar Featured Post di Beranda & Halaman Berita menampilkan ringkasan asli.
   - `app/Services/UserService.php` & `database/seeders/DatabaseSeeder.php`: Standarkan casing role `'SuperAdmin'` / `'Admin'` dan wajibkan pengecekan `$currentUser->role === 'SuperAdmin'` pada `updateUser()` dan `deleteUser()` agar `Admin` biasa tidak bisa menaikkan role sendiri atau menghapus user lain.
2. **Migrasi, Model, Resource & Endpoint API Baru:**
   - **`competitions` (Info Lomba):** `id` (UUID), `title`, `category` (bidang lomba), `scale` (`Nasional`/`Internasional`/dll.), `participant_type` (`Individu`/`Tim`/`Individu/Tim`), `provider`, `description` (nullable), `apply_url`, `status` (`Buka`/`Tutup`), `deadline` (date, nullable), `created_by`, `updated_by`, `timestamps`. Endpoint: `GET /api/competitions` (+ `/{id}`) publik & `POST/PUT/DELETE` di bawah `auth:sanctum`.
   - **`internships` (Info Magang):** `id` (UUID), `title` (posisi), `company` (perusahaan), `work_system` (`Onsite`/`Remote`/`Hybrid`), `location` (nullable), `description` (nullable), `apply_url`, `status` (`Buka`/`Tutup`), `deadline` (date, nullable), `created_by`, `updated_by`, `timestamps`. Endpoint: `GET /api/internships` (+ `/{id}`) publik & `POST/PUT/DELETE` di bawah `auth:sanctum`.
   - **`achievements` (Prestasi Mahasiswa):** `id` (UUID), `student_name` (nama individu / daftar anggota tim), `nim` (nullable), `jurusan`, `prodi` (nullable), `team_category` (`Individu`/`Kelompok`), `achievement_type` (`Akademik`/`Non-Akademik`), `competition_name`, `award` (capaian/juara), `achieved_at` (date, nullable), `description` (nullable), `photo_url` (lokal/Cloudinary), `created_by`, `updated_by`, `timestamps`. Endpoint: `GET /api/achievements` (+ `/{id}`, dukung filter `search`, `jurusan`, `team_category`, `achievement_type`, `sort`, `per_page`) publik & `POST/PUT/DELETE` di bawah `auth:sanctum`.
   - **`GET /api/admin/stats` (Protected):** Endpoint ringkasan statistik real-time untuk Admin Dashboard (jumlah total per tabel, tren/distribusi kategori post & prestasi per jurusan, dan aktivitas terbaru).
3. **Ekstraksi, Unduh Aset & Seeding Data Asli GDrive (`database/seeders/`):**
   - **Prestasi Mahasiswa (`achievements`):** Ekstrak **114 entri yang menyetujui publikasi** dari Spreadsheet `1cubg-wzXu784q21HIKLvZkzbKSUupAkL_uIbSFGP8lE` (tangani kolom Individu vs Kelompok dengan rapi, normalkan nama Jurusan PNJ & tanggal `DD/MM/YYYY`), unduh foto diri dari link GDrive masing-masing (untuk kelompok ambil foto utama/pertama yang valid, sediakan fallback avatar rapi bila ada file GDrive yang tidak bisa diakses), kompres ke WebP/JPG di `public/images/prestasi/`, lalu masukkan ke seeder JSON/PHP.
   - **Info Beasiswa (`scholarships`) & Info Lomba (`competitions`):** Ekstrak **11 beasiswa asli** dan **15 lomba asli** dari Spreadsheet `1PbIp4Jtc6DG0Qa2pCuNgGvRF_LJNpCAR8cxyy1DcYy0` (perbaiki typo tahun `10126 -> 2026` pada Morph 2026, lewati baris kosong, sesuaikan status `Buka`/`Tutup`).
   - **Pusat Unduhan (`documents`):** Unduh PDF resmi dari GDrive ke `public/docs/` (AD-ART IKM PNJ, Kajian GBHK BEM PNJ 2026, RD Final FORKA, Panduan Lengkap & Per-Skema PKM 2026, serta export PDF Grand Design PENA & KAK PENA 2026) dan seed URL lokal `/docs/...` yang benar-benar bisa diunduh.
   - **Tautan Akademik (`portal_links`):** Lengkapi tautan resmi mahasiswa PNJ (SIAKAD/Academia PNJ, E-Learning PNJ, Perpustakaan Digital PNJ, Website Resmi PNJ, Kemahasiswaan PNJ, Kalender Akademik, Wisuda PNJ, serta Form Pendataan Mahasiswa Berprestasi BEM PNJ).
   - Unduh juga **15–20 foto dokumentasi terbaik dari folder `FORKA/Dokumentasi`** (`Pra-Forka`, `Forka 1`–`Forka 4`), kompres ke WebP/JPG di `public/images/forka/` untuk siap dipakai oleh Artikel Post (Tahap 3) serta Galeri Landing Page & Struktur Organisasi (Tahap 4).

---

### TAHAP 3 (Chat 3): Halaman Publik Dinamis (Prestasi, Pusat Layanan, Berita/Kajian/Event & Artikel Asli)
**Tujuan:** Menghapus 100% data palsu/mock di halaman publik dan menghubungkan seluruh halaman dinamis ke database asli dengan UX yang mulus.

1. **Halaman Prestasi Mahasiswa (`resources/js/pages/Prestasi/PrestasiPage.jsx`):**
   - Buat hook `useAchievements.js` dan hubungkan `PrestasiPage.jsx` ke `GET /api/achievements` (hapus `MOCK_PRESTASI_MAHASISWA`).
   - Tambahkan filter interaktif **Jurusan** (7 Jurusan PNJ), **Kategori** (`Semua`, `Individu`, `Kelompok`), serta **Jenis** (`Akademik`, `Non-Akademik`), ubah default `perPage` ke `9` atau `12` (opsi `9`, `18`, `36`), dan tampilkan kartu mahasiswa/tim dengan rapi (termasuk modal atau tampilan detail anggota kelompok bila diklik).
2. **Halaman Pusat Layanan & Informasi (`resources/js/pages/StudentLinks/StudentLinkPage.jsx`):**
   - Buat hook `useCompetitions.js` dan `useInternships.js`.
   - Hapus `MOCK_LOMBAS` dan `MOCK_MAGANGS`; hubungkan kelima tab (`links`, `documents`, `scholarships`, `competitions`, `internships`) sepenuhnya ke API database.
   - Tampilkan badge detail tambahan pada kartu Lomba (Bidang, Skala, Individu/Tim) dan *empty state* rapi pada tab Info Magang (*"Belum ada lowongan magang saat ini"*).
   - Perbaiki klik item di `SearchModal.jsx` agar hasil pencarian Link/Dokumen/Beasiswa/Lomba/Prestasi mengarah ke tujuan yang tepat.
3. **Halaman Berita, Kajian & Event (`PostPage.jsx`, `PostDetailPage.jsx`) & Seeding Artikel Asli:**
   - Hapus file `resources/js/data/mockPosts.js` dan seluruh referensinya di `PostPage.jsx` serta `PostDetailPage.jsx`.
   - Perbaiki bug filter kategori di `PostPage.jsx` (`value: "Event"`, bukan `"Events"`), tampilkan dropdown urutan (`Terbaru` / `Terlama`), dan pastikan `BlockNoteRender.jsx` merender konten dengan tipografi `DM Sans` + heading `Syne` yang nyaman dibaca.
   - Susun & seed **minimal 6–8 artikel asli berkualitas** ke tabel `posts` + `post_contents` menggunakan **struktur JSON BlockNote yang valid** dan thumbnail dari `public/images/forka/`:
     - Kategori `Orasi` (Kajian): *Rilis Kajian GBHK BEM PNJ Periode 2026* (dirangkum dari PDF Kajian GBHK).
     - Kategori `News` (Berita): Liputan *FORKA 1: Sinergi BEM & HMJ Bahas Persiapan Belmawa & Dosen Pembimbing*, *FORKA 2: Kolaborasi Penyebaran Informasi Lomba, Beasiswa & Magang Lintas Jurusan*, *FORKA 3: Diskusi Strategis Magang vs Kuliah & Pendanaan Kreatif Ormawa*, serta *Apresiasi Lebih dari 100 Capaian Mahasiswa Berprestasi PNJ 2026*.
     - Kategori `Event`: *Pekan Edukasi dan Penalaran (PENA) 2026: Kompetisi Ilmiah Nasional & Seminar Nasional* (dirangkum dari Grand Design & KAK PENA, September 2026 di Auditorium Perpustakaan PNJ) serta *FORKA 4 & Awarding Last Day P&K x HMJ se-PNJ*.

---

### TAHAP 4 (Chat 4): Optimasi Landing Page & Halaman Struktur Organisasi / Profil Kabinet
**Tujuan:** Menyelaraskan Beranda dan seluruh halaman Struktur Organisasi dengan *Brief Website BEM*, foto asli FORKA, dan standar desain yang 100% konsisten.

1. **Landing Page (`resources/js/pages/LandingPage/`):**
   - `Hero.jsx`: Ganti background kartu Unsplash pada 4 Proker Utama dengan foto dokumentasi asli dari `public/images/forka/`, selaraskan tanggal & deskripsi Proker Utama agar 100% konsisten dengan halaman departemen (*Olimpiade Politeknik* Oktober 2026, *PNJ Mengabdi* 2026, *BORDER* 2026, *PENA* September 2026), dan aktifkan/rapikan statistik highlight BEM PNJ.
   - `About.jsx`: Tambahkan `id="about"`, perbaiki tombol *"Kabinet Simpul Perubahan"* agar mengarah ke `/struktur-organisasi` (bukan `#kabinet`), dan ganti 15 foto Unsplash pada **Dokumentasi Kegiatan BEM PNJ** dengan foto asli dari `public/images/forka/`. Sesuaikan desain hover galeri mengacu pada *Brief Website BEM* (overlay gradasi transparan pada ~1/3 bagian kartu yang menampilkan judul & deskripsi singkat kegiatan saat di-hover).
   - Tambahkan section ringkas **Highlight Layanan & Tautan Penting Mahasiswa** di Landing Page (mengacu pada *Brief Website BEM* poin Link Penting Highlights) yang mengarahkan mahasiswa ke Tautan Akademik, Unduhan PKM/AD-ART, Info Beasiswa/Lomba, dan Prestasi.
   - `Posts.jsx` & `RuangAdvok.jsx`: Seragamkan palet warna (ganti `#000097` / `#000033` ke sistem warna utama `#01002A`, `#5399EF`, `#f9d506`) dan ganti nomor WhatsApp di `RuangAdvok.jsx` ke nomor resmi `6281386336243`.
   - Hapus file komponen Landing Page yatim/tak terpakai yang berisi data dummy (`DepartmentsPreview.jsx`, `WorkPrograms.jsx`, `Events.jsx`).
2. **Profil Kabinet & Struktur Organisasi (`resources/js/pages/StrukturOrganisasi/`):**
   - `ProfileKabinet.jsx`: Perbaiki proporsi tampilan poster `ketua-bem.jpg` dan `wakil-bem.jpg` agar tidak terpotong buruk (`aspect-[4/5]` / `object-contain` yang proporsional), dan perbaiki typo bahasa Inggris `"and"` menjadi `"dan"` pada teks Visi & Filosofi.
   - `Orgstructure.jsx` & `LayoutsOrganitation.jsx`: Samakan penamaan *"Departemen Hubungan Masyarakat"* di seluruh file, dan buat kotak Ketua/Wakil di bagan organisasi mengarah/scroll dengan halus ke bagian pimpinan di `ProfileKabinet.jsx`. Hapus file yatim `StructureSidebar.jsx` & `KetumWaketum.jsx`.
   - **Penyeragaman Layout Sub-halaman Biro/Badan & Bidang:** Samakan struktur kartu & wrapper pada `Bpi.jsx`, `Bendum.jsx`, dan `Sekertaris.jsx` agar seragam dengan `TemplateBidang.jsx` (hilangkan `<section className="py-12 md:py-20 bg-white min-h-screen">` kaku di dalam `#f8fafc`, seragamkan warna aksen `blue-800` ke `#01002A` / `#5399EF` / `#f9d506`, dan ganti background slider Unsplash dengan foto `public/images/forka/` atau pattern gradien elegan `#01002A`).
   - **Logo Sub-Departemen & Daftar Pengurus:** Pasang ke-10 logo departemen/divisi asli (`Advok.png`, `PNK.png`, `Polkas.png`, `Sosma.png`, `Seniora.png`, `Keroh.png`, `deskre.png`, `humas.png`, `PSDM.png`, `SPI.png`) pada masing-masing section departemen/divisi. Di `Kemas.jsx`, perbaiki typo `"gaerbang"` -> `"gerbang"` dan tampilkan struktur pengurus (Kepala Departemen, BPH, Staf) untuk **Departemen P&K** dan **Departemen Advokasi** sesuai data `RKAT_BID KEMAHASISWAAN`.

---

### TAHAP 5 (Chat 5): Penyempurnaan Admin Panel (SIGAP Portal) & Final QA Build
**Tujuan:** Menjadikan Admin Panel benar-benar fungsional untuk mengelola seluruh data website tanpa perlu menyentuh kode lagi.

1. **Admin Dashboard Real-Time (`resources/js/pages/admin/Dashboard.jsx`):**
   - Hubungkan `Dashboard.jsx` ke `GET /api/admin/stats` (hapus semua angka palsu `1,240 users` dan tabel dummy). Tampilkan kartu metrik nyata (Total Artikel/Kajian/Event, Total Mahasiswa Berprestasi, Total Beasiswa & Lomba Aktif, Total Dokumen & Tautan), grafik distribusi nyata (Recharts), dan daftar publikasi/data terbaru.
2. **Modul CRUD Admin Lengkap (`resources/js/pages/admin/` & `AdminLayout.jsx`):**
   - Perluas navigasi sidebar `AdminLayout.jsx` (selaraskan juga aksen desainnya dengan identitas SIGAP BEM PNJ) agar mencakup pengelolaan penuh untuk:
     1. **Kelola Publikasi (`Posts.jsx` & `PostForm.jsx`):** Tambahkan komponen **Pagination** yang hilang di `Posts.jsx`, pastikan admin melihat semua status (`Draft`, `Published`, `Archived`), dan ubah tombol aksi Edit/Hapus agar selalu terlihat di layar sentuh/mobile (jangan `opacity-0 group-hover:opacity-100` di mobile).
     2. **Kelola Prestasi Mahasiswa (`Achievements.jsx`):** Tabel + pencarian + filter jurusan + modal Create/Edit/Delete (dukung upload foto via Cloudinary atau input URL foto).
     3. **Pusat Layanan Mahasiswa (`StudentLinks.jsx` atau sub-menu terstruktur):** Sediakan tab/halaman CRUD Admin lengkap untuk ke-5 jenis layanan: **Tautan Akademik (`portal_links`)**, **Pusat Unduhan (`documents`)**, **Info Beasiswa (`scholarships`)**, **Info Lomba (`competitions`)**, dan **Info Magang (`internships`)**.
     4. **Kelola Pengguna (`User.jsx`):** Perbaiki pilihan dropdown Departemen agar sesuai dengan struktur Bidang/Biro/Departemen BEM PNJ 2026, dan selaraskan penanganan role `SuperAdmin` vs `Admin`.
3. **Final QA & Build Verification:**
   - Jalankan pengujian seluruh endpoint API, periksa tidak ada *broken import* atau *console error*, dan pastikan `npm run build` berjalan sukses tanpa error.
