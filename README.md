# Web BEM PNJ 2026 - Kabinet Simpul Perubahan

Repository ini berisi kode sumber resmi untuk website BEM PNJ 2026 Kabinet **Simpul Perubahan**. Sistem ini dibangun menggunakan **Laravel 11** di sisi backend sebagai stateless API, dan **React (Vite) + Tailwind CSS + Framer Motion** di sisi frontend (Single Page Application).

---

## 🚀 Panduan Setup Lokal (Development)

Ikuti langkah-langkah di bawah ini untuk menjalankan project ini di komputer lokal Anda:

### 1. Persyaratan Sistem
Pastikan komputer Anda sudah terinstal:
- PHP >= 8.2 (dengan extension PDO, OpenSSL, MBString, XML, dll.)
- Composer (Dependency Manager PHP)
- Node.js >= 18 & npm
- Database (SQLite, MySQL, atau Laragon)

### 2. Kloning Repository
```bash
git clone https://github.com/username/repository-name.git
cd web-bem
```

### 3. Install Dependensi
**Backend (PHP):**
```bash
composer install
```

**Frontend (JavaScript):**
```bash
npm install
```

### 4. Konfigurasi Environment (`.env`)
Salin berkas `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Buka file `.env` yang baru dibuat dan sesuaikan pengaturannya:
- Atur database Anda (secara default menggunakan SQLite atau MySQL).
- Masukkan kredensial **Cloudinary** Anda untuk fitur upload gambar di admin panel:
  ```env
  CLOUDINARY_URL=cloudinary://...
  CLOUDINARY_CLOUD_NAME=...
  CLOUDINARY_API_KEY=...
  CLOUDINARY_API_SECRET=...
  ```

### 5. Generate Application Key
```bash
php artisan key:generate
```

### 6. Migrasi & Seeder Database
Jalankan migrasi tabel beserta data contoh awal (seperti akun admin default):
```bash
php artisan migrate --seed
```
*Catatan:* Akun administrator default yang dibuat oleh seeder adalah:
- **Email:** `test@example.com`
- **Password:** `password`

### 7. Jalankan Server Lokal
Untuk menjalankan project ini, Anda perlu menjalankan **dua server secara bersamaan**:

**Jalankan Laravel API Server:**
```bash
php artisan serve
```
*(Server backend akan berjalan di http://127.0.0.1:8000)*

**Jalankan Vite Dev Server (React):**
```bash
npm run dev
```
*(Server frontend akan berjalan di http://localhost:5173)*

Buka browser Anda dan akses **http://localhost:5173** (Vite Dev Server) untuk melihat aplikasinya secara interaktif dengan fitur Hot Module Replacement (HMR).

---

## 📦 Panduan Kompilasi & Produksi (Build)

Sebelum mendeploy aplikasi ke server hosting, jalankan kompilasi aset React ke versi produksi:
```bash
npm run build
```
Hasil kompilasi akan diletakkan secara otomatis di folder `public/build/`. Pastikan folder ini diikutsertakan saat proses deploy.

---

## ☁️ Panduan Deploy ke Shared Hosting (InfinityFree)

InfinityFree terkunci di DocumentRoot `/htdocs`, memblokir `PUT`/`PATCH`/`DELETE`, dan tidak menyediakan `symlink()`/SSH. Repositori ini sudah disiapkan untuk kondisi tersebut.

### 1. Build Aset & Siapkan Vendor Produksi
```bash
npm run build
```
Jalankan `composer install --no-dev --optimize-autoloader` pada **salinan proyek produksi** (jangan di proyek development agar paket dev tetap tersedia). Jangan upload `node_modules/`, `.git/`, `tests/`, `node_update.msi`, atau `resources/js/assets/images.zip`.

Pastikan `VITE_URL_APPS_SCRIPT` di `.env` lokal sudah terisi sebelum build (nilainya ikut ter-bundle dan dipakai form aspirasi). `VITE_API_URL` cukup `/api`; jika berisi URL localhost, build production otomatis memakai `/api`.

### 2. Packaging Otomatis
```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\prepare-infinityfree.ps1 -Force
```
Script akan memvalidasi ukuran `public/build/assets`, menyalin file wajib ke `dist-infinityfree/`, membuang log/cache lama, dan menghitung estimasi inode. Gunakan `-CheckOnly` untuk validasi tanpa menyalin.

### 3. Upload ke Hosting
Upload **isi** `dist-infinityfree/` ke `/htdocs` via FileZilla. Struktur akhir harus seperti `/htdocs/app`, `/htdocs/public`, `/htdocs/vendor`, `/htdocs/.htaccess`, dan seterusnya.

### 4. Konfigurasi `.env` di Server
Salin `.env.infinityfree.example` menjadi `.env` di `/htdocs`, lalu isi:
- `APP_KEY` (generate lokal: `php artisan key:generate --show`)
- `APP_URL=https://domain-anda.infinityfreeapp.com`
- Kredensial MySQL dari cPanel InfinityFree
- Kredensial Cloudinary
- `PKM_FULL_PDF_URL` bila memakai Google Drive

Root `.htaccess` sudah menangani redirect ke `public/`, proteksi file sensitif, dan `/storage/*` tanpa symlink.

### 5. Import Database MySQL
Export database lokal (`mysqldump`/phpMyAdmin) lalu import ke database InfinityFree. Tidak ada `php artisan migrate` di server.

Jika `panduan-pkm-2026-full.pdf` (12.2 MB) sudah terlanjur ada di database, update URL-nya lewat menu admin atau jalankan SQL:
```sql
UPDATE documents
SET file_url = 'https://drive.google.com/uc?export=download&id=FILE_ID'
WHERE file_url = '/docs/panduan-pkm-2026-full.pdf';
```
File PDF 12.2 MB tidak boleh diupload; script packaging otomatis mengecualikannya.

### 6. Hapus Berkas Default Hosting
Hapus `index2.html`, `default.php`, atau halaman bawaan lain di `/htdocs` agar tidak menutupi `.htaccess` Laravel.

> Catatan: `resources/js/lib/axios.js` otomatis mengubah `PUT`/`PATCH`/`DELETE` menjadi `POST` + `_method` + `X-HTTP-Method-Override`, jadi CRUD admin tetap berjalan di InfinityFree.

> **SSL & permission:** aktifkan SSL gratis InfinityFree dan akses situs via `https://` (template `.env` memakai `SESSION_SECURE_COOKIE=true`). Setelah upload, pastikan folder `storage/` dan `bootstrap/cache/` writable (umumnya 755 atau 775).

> **Opsional (repo):** `node_update.msi` dan `public/docs/panduan-pkm-2026-full.pdf` masih tracked di Git. Untuk mengurangi ukuran repo, jalankan `git rm --cached node_update.msi public/docs/panduan-pkm-2026-full.pdf` (file lokal tetap ada). Script packaging sudah mengecualikan keduanya.
