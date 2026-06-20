# Rencana Implementasi: Desain Latar Belakang Alternatif & Premium pada Seluruh Halaman

Rencana ini memaparkan langkah-langkah untuk menyempurnakan aspek visual (aesthetics) seluruh halaman website BEM PNJ dengan menerapkan latar belakang selang-seling (Dark-Light-Dark atau Soft Slate) serta kedalaman elemen (depth) menggunakan kartu putih mengambang, sesuai dengan masukan pengguna. Halaman ini juga memastikan tombol pencarian di pojok kanan atas navbar tetap bersih dan terhapus.

---

## User Review Required

> [!NOTE]
> Perubahan visual ini tidak mengubah struktur data atau logika fungsional sistem, melainkan hanya meningkatkan estetika warna, kontras, dan kedalaman tata letak agar situs tidak terkesan "terlalu putih polos".

---

## Proposed Changes

Kami akan menerapkan perubahan latar belakang bertingkat (multi-depth) pada beberapa komponen halaman berikut:

### 1. Halaman Beranda (Landing Page)
Penerapan warna selang-seling pada bagian beranda agar terlihat dinamis:
- **Hero Section**: Gelap (Dark Navy Gradient) - *Sudah Diterapkan*.
- **About Section**: Terang (Pure White).
- **Events Section**: Abu-Abu Lembut (Soft Slate `bg-[#f8fafc]`).
- **Posts Section**: Terang (Pure White).
- **RuangAdvok Section**: Gelap (Dark Navy Gradient `linear-gradient(135deg, #01002A 0%, #060d21 100%)`).

#### [MODIFY] [RuangAdvok.jsx](file:///C:/laragon/www/web-bem/resources/js/pages/LandingPage/RuangAdvok.jsx)
*   Mengubah warna latar belakang section utama dari `bg-white` ke gradasi Navy Gelap (`linear-gradient(135deg, #01002A 0%, #060d21 100%)`).
*   Mengubah warna teks judul `text-slate-900` menjadi `text-white`.
*   Mengubah warna teks deskripsi `text-slate-600` menjadi `text-blue-100/70`.
*   Menyesuaikan tombol kontak WhatsApp agar menggunakan gaya semi-transparan/glassmorphism (`bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20`).
*   Mempertahankan kotak formulir aspirasi (`lg:col-span-7 bg-white`) tetap berwarna putih bersih agar terlihat menonjol (*pop out*) dan mudah diisi oleh pengguna.

---

### 2. Portal Publikasi Berita & Kajian (News & Publication Hub)
Mengubah tampilan `/posts` dari putih polos menjadi portal berita premium.

#### [MODIFY] [PostPage.jsx](file:///C:/laragon/www/web-bem/resources/js/pages/Post/PostPage.jsx)
*   Mengubah latar belakang utama pembungkus halaman menjadi abu-abu lembut (`bg-[#f8fafc]`).
*   Menambahkan **Header Banner** berwarna Navy Gelap gradasi (`linear-gradient(135deg, #01002A 0%, #070e24 100%)`) pada bagian judul dan filter kategori berita.
*   Menyesuaikan kotak input pencarian berita agar serasi dengan header gelap (teks putih/kontras tinggi).
*   Mengubah background kartu berita (baik Featured Post maupun kartu kecil lainnya) agar menggunakan warna putih bersih (`bg-white`) dengan border tipis dan bayangan lembut agar terlihat mengambang di atas latar abu-abu.

#### [MODIFY] [PostDetailPage.jsx](file:///C:/laragon/www/web-bem/resources/js/pages/Post/PostDetailPage.jsx)
*   Mengubah latar belakang halaman detail artikel menjadi abu-abu lembut (`bg-[#f8fafc]`).
*   Membungkus konten utama artikel (`<article>`) ke dalam container kartu putih (`bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-100/50 p-6 md:p-10`) agar teks artikel lebih mudah dibaca dan memiliki kontras yang sangat baik.

---

### 3. Portal Layanan Mahasiswa & Info Beasiswa
Meningkatkan kedalaman visual halaman `/student-links` dan `/prestasi`.

#### [MODIFY] [StudentLinkPage.jsx](file:///C:/laragon/www/web-bem/resources/js/pages/StudentLinks/StudentLinkPage.jsx)
*   Mengubah latar belakang utama pembungkus halaman menjadi abu-abu lembut (`bg-[#f8fafc]`).
*   Mengubah bagian **Header Section** (judul portal, deskripsi, pencarian, dan tab menu) menjadi banner gradasi Navy Gelap yang elegan (`background: "linear-gradient(135deg, #01002A 0%, #070e24 100%)"`).
*   Menyesuaikan tombol-tombol tab menu di bawah header agar memiliki warna outline dan latar belakang kontras.
*   Mengubah grid pembungkus kartu agar menggunakan latar belakang abu-abu lembut dengan kartu-kartu tautan, dokumen, dan beasiswa tetap berwarna putih bersih (`bg-white`) agar memancarkan kesan bersih dan modern.

#### [MODIFY] [PrestasiPage.jsx](file:///C:/laragon/www/web-bem/resources/js/pages/Prestasi/PrestasiPage.jsx)
*   Mengubah latar belakang pembungkus halaman menjadi abu-abu lembut (`bg-[#f8fafc]`).
*   Membuat banner atas (Judul "Prestasi Mahasiswa", deskripsi, search, dan dropdown filter) menjadi Navy Gelap gradasi.
*   Memastikan kartu-kartu prestasi menggunakan warna putih bersih dengan bayangan lembut.

---

### 4. Halaman Struktur Organisasi
Mempercantik pembagian visual antara menu sidebar dengan konten detail departemen.

#### [MODIFY] [LayoutsOrganitation.jsx](file:///C:/laragon/www/web-bem/resources/js/pages/StrukturOrganisasi/LayoutsOrganitation.jsx)
*   Mengubah latar belakang layout halaman struktur organisasi menjadi abu-abu lembut (`bg-[#f8fafc]`).
*   Membungkus area konten utama (`<Outlet />`) ke dalam kartu putih mengambang (`bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8 min-h-[80vh]`). Ini akan memisahkan konten departemen secara kontras dengan sidebar menu.

---

## Verification Plan

### Automated Tests
- Menjalankan `npm run build` untuk memvalidasi tidak ada syntax error atau kesalahan kompilasi CSS/JS pada bundler Vite.

### Manual Verification
- Membuka halaman Beranda, Berita, Portal Layanan, Prestasi, dan Struktur Organisasi untuk memastikan transisi warna latar belakang selang-seling terlihat harmonis.
- Memastikan tombol search di pojok kanan atas tetap bersih dan tidak ada sisa elemen kosong.
