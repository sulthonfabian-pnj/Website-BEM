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

## ☁️ Panduan Deploy ke Shared Hosting (Contoh: InfinityFree)

Jika Anda mendeploy ke shared hosting cPanel/InfinityFree dengan menaruh semua file langsung di folder **`htdocs/`**, ikuti langkah-langkah berikut:

### 1. Persiapan File ZIP Lokal
1. Hapus folder `node_modules/` (karena ukurannya sangat besar dan melampaui batas inode hosting).
2. Jalankan perintah optimasi Composer lokal:
   ```bash
   composer install --no-dev --optimize-autoloader
   ```
3. Kompres seluruh file project ke dalam file ZIP (kecualikan installer `.msi` atau `.zip` yang tidak terpakai).

### 2. Ekstrak Berkas di Hosting
Unggah berkas ZIP tersebut ke folder `htdocs/` utama di cPanel/InfinityFree Anda, lalu ekstrak. Pastikan struktur foldernya berada langsung di root `htdocs/` (misalnya: `/htdocs/app`, `/htdocs/bootstrap`, `/htdocs/public`, dll.).

### 3. Konfigurasi Redireksi `.htaccess` di Folder `htdocs/`
Karena titik masuk aplikasi Laravel berada di `/htdocs/public/index.php`, buat berkas **`.htaccess`** langsung di dalam folder **`htdocs/`** (satu level dengan folder `app`, `bootstrap`, dll.) dan tambahkan kode berikut untuk mengarahkan seluruh lalu lintas data ke folder `public/` secara transparan:

```apache
<IfModule mod_rewrite.c>
    RewriteEngine On
    
    # Mengarahkan seluruh traffic masuk ke folder public/
    RewriteCond %{REQUEST_URI} !^/public/
    RewriteRule ^(.*)$ public/$1 [L]
</IfModule>
```

### 4. Konfigurasi Produksi `.env` di Hosting
Edit berkas `.env` yang ada di server hosting Anda dan sesuaikan:
- `APP_ENV=production` dan `APP_DEBUG=false`.
- `APP_URL=https://nama-domain-anda.com`.
- Masukkan kredensial database MySQL hosting Anda (sesuaikan database host, username, database name, dan password dari cPanel).

### 5. Hapus Berkas Default Hosting
Hapus berkas bawaan hosting seperti `index2.html` atau `default.php` yang ada di dalam `htdocs/` agar tidak memblokir jalannya file `.htaccess` Laravel.
