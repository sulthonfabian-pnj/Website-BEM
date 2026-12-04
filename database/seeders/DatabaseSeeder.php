<?php

namespace Database\Seeders;

use App\Models\Achievement;
use App\Models\Competition;
use App\Models\Document;
use App\Models\PortalLink;
use App\Models\Post;
use App\Models\PostContent;
use App\Models\Scholarship;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database with official BEM PNJ 2026 data.
     */
    public function run(): void
    {
        // 1. Standarkan role SuperAdmin (dan perbaiki akun lama jika pernah ter-seed 'superAdmin')
        $user = User::updateOrCreate(
            ['email' => 'test@example.com'],
            [
                'username' => 'admin_test',
                'password' => Hash::make('password'),
                'departemen' => 'Kementerian / Bidang Kemahasiswaan',
                'jabatan' => 'Super Admin SIGAP',
                'role' => 'SuperAdmin',
            ]
        );

        User::updateOrCreate(
            ['email' => 'contact.bempnj@gmail.com'],
            [
                'username' => 'bempnj_official',
                'password' => Hash::make('bempnj2026'),
                'departemen' => 'Badan Pengurus Inti',
                'jabatan' => 'Admin Utama BEM PNJ',
                'role' => 'SuperAdmin',
            ]
        );

        // 2. Seed Portal Links Akademik & Kemahasiswaan Resmi PNJ
        PortalLink::query()->delete();
        $links = [
            [
                'title' => 'SIAKAD / Academia PNJ',
                'url' => 'https://academia.pnj.ac.id',
                'description' => 'Sistem Informasi Akademik terpadu Politeknik Negeri Jakarta untuk pengisian KRS, KHS, presensi perkuliahan, dan administrasi akademik mahasiswa.',
            ],
            [
                'title' => 'E-Learning PNJ',
                'url' => 'https://elearning.pnj.ac.id',
                'description' => 'Learning Management System (LMS) resmi Politeknik Negeri Jakarta untuk perkuliahan daring, materi ajar, penugasan, dan ujian.',
            ],
            [
                'title' => 'Website Resmi Politeknik Negeri Jakarta',
                'url' => 'https://www.pnj.ac.id',
                'description' => 'Portal informasi utama institusi Politeknik Negeri Jakarta, berita kampus, pengumuman resmi, dan profil jurusan.',
            ],
            [
                'title' => 'Bidang Kemahasiswaan PNJ',
                'url' => 'https://kemahasiswaan.pnj.ac.id',
                'description' => 'Pusat layanan kemahasiswaan PNJ terkait pembinaan organisasi mahasiswa, beasiswa institusi, PKM, dan kompetisi nasional.',
            ],
            [
                'title' => 'Perpustakaan Digital PNJ',
                'url' => 'https://library.pnj.ac.id',
                'description' => 'Layanan katalog OPAC, repositori tugas akhir/skripsi terapan, e-journal, dan koleksi literatur Perpustakaan Politeknik Negeri Jakarta.',
            ],
            [
                'title' => 'Kalender & Informasi Akademik PNJ',
                'url' => 'https://akademik.pnj.ac.id',
                'description' => 'Informasi jadwal kalender akademik semester ganjil/genap, pedoman akademik, serta layanan administrasi pendidikan PNJ.',
            ],
            [
                'title' => 'Portal Pendaftaran Wisuda PNJ',
                'url' => 'https://wisuda.pnj.ac.id',
                'description' => 'Portal resmi pendaftaran, verifikasi berkas yudisium, dan panduan pelaksanaan wisuda lulusan Politeknik Negeri Jakarta.',
            ],
            [
                'title' => 'Penerimaan Mahasiswa Baru (PMB) PNJ',
                'url' => 'https://penerimaan.pnj.ac.id',
                'description' => 'Informasi jalur seleksi masuk Politeknik Negeri Jakarta (SNBP, SNBT, dan Seleksi Mandiri) beserta daya tampung program studi.',
            ],
            [
                'title' => 'Pendataan Mahasiswa Berprestasi BEM PNJ 2026',
                'url' => 'https://docs.google.com/spreadsheets/d/1cubg-wzXu784q21HIKLvZkzbKSUupAkL_uIbSFGP8lE/edit',
                'description' => 'Kanal apresiasi dan pendataan capaian prestasi akademik maupun non-akademik mahasiswa PNJ oleh Departemen Pendidikan & Keilmuan BEM PNJ.',
            ],
        ];

        foreach ($links as $link) {
            PortalLink::create(array_merge($link, ['created_by' => $user->id]));
        }

        // 3. Seed Documents (Pusat Unduhan Resmi dari Google Drive ke /docs/...)
        Document::query()->delete();
        $docs = [
            [
                'title' => 'AD-ART IKM Politeknik Negeri Jakarta (Amendemen 2020)',
                'file_url' => '/docs/ad-art-ikm-pnj-2020.pdf',
                'description' => 'Anggaran Dasar dan Anggaran Rumah Tangga Ikatan Keluarga Mahasiswa Politeknik Negeri Jakarta sebagai landasan konstitusional organisasi kemahasiswaan.',
                'category' => 'Konstitusi',
            ],
            [
                'title' => 'Kajian GBHK BEM PNJ Periode 2026',
                'file_url' => '/docs/kajian-gbhk-bem-pnj-2026.pdf',
                'description' => 'Dokumen kajian Garis-Garis Besar Haluan Kerja (GBHK) BEM Politeknik Negeri Jakarta Periode 2026 Kabinet Simpul Perubahan.',
                'category' => 'Kajian & Ketetapan',
            ],
            [
                'title' => 'Rancangan Diskusi (RD) Final FORKA BEM PNJ 2026',
                'file_url' => '/docs/rd-final-forka-2026.pdf',
                'description' => 'Dokumen rancangan diskusi strategis Forum Kajian & Koordinasi Akademik (FORKA) bersama Himpunan Mahasiswa Jurusan se-PNJ.',
                'category' => 'Akademik & Keilmuan',
            ],
            [
                'title' => 'Grand Design Pekan Edukasi dan Penalaran (PENA) 2026',
                'file_url' => '/docs/grand-design-pena-2026.pdf',
                'description' => 'Grand Design resmi pelaksanaan Pekan Edukasi dan Penalaran (PENA) 2026 Departemen Pendidikan & Keilmuan BEM PNJ.',
                'category' => 'Program Kerja',
            ],
            [
                'title' => 'Kerangka Acuan Kerja (KAK) PENA 2026',
                'file_url' => '/docs/kak-pena-2026.pdf',
                'description' => 'Kerangka Acuan Kerja (Term of Reference) kegiatan Kompetisi Ilmiah Nasional & Seminar Nasional PENA BEM PNJ 2026.',
                'category' => 'Program Kerja',
            ],
            [
                'title' => 'Buku Panduan Lengkap PKM 2026 (Versi Full)',
                // File lokal berukuran 12.2 MB dan tidak boleh diupload ke InfinityFree.
                // Set PKM_FULL_PDF_URL ke direct-download Google Drive di .env sebelum
                // menjalankan seeder, atau update lewat menu admin setelah deploy.
                'file_url' => env('PKM_FULL_PDF_URL') ?: '/docs/panduan-pkm-2026-full.pdf',
                'description' => 'Buku pedoman lengkap seluruh skema Program Kreativitas Mahasiswa (PKM) Tahun 2026 Direktorat Pembelajaran dan Kemahasiswaan.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM 2026 — Tawaran Skema PKM 2026',
                'file_url' => '/docs/pkm-2026-01-tawaran-pkm.pdf',
                'description' => 'Ringkasan pengantar dan tawaran skema pendanaan serta insentif Program Kreativitas Mahasiswa (PKM) Tahun 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM 2026 — Pedoman & Ketentuan Umum',
                'file_url' => '/docs/pkm-2026-02-panduan-umum.pdf',
                'description' => 'Ketentuan umum pengusulan proposal, kriteria pengusul, sistematika administrasi, dan tahapan seleksi PKM 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-RE 2026 (Riset Eksakta)',
                'file_url' => '/docs/pkm-2026-03-pkm-re.pdf',
                'description' => 'Pedoman teknis penyusunan proposal Program Kreativitas Mahasiswa bidang Riset Eksakta (PKM-RE) 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-RSH 2026 (Riset Sosial Humaniora)',
                'file_url' => '/docs/pkm-2026-04-pkm-rsh.pdf',
                'description' => 'Pedoman teknis penyusunan proposal Program Kreativitas Mahasiswa bidang Riset Sosial Humaniora (PKM-RSH) 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-PM 2026 (Pengabdian kepada Masyarakat)',
                'file_url' => '/docs/pkm-2026-05-pkm-pm.pdf',
                'description' => 'Pedoman teknis penyusunan proposal Program Kreativitas Mahasiswa bidang Pengabdian kepada Masyarakat (PKM-PM) 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-PI 2026 (Penerapan Iptek)',
                'file_url' => '/docs/pkm-2026-06-pkm-pi.pdf',
                'description' => 'Pedoman teknis penyusunan proposal Program Kreativitas Mahasiswa bidang Penerapan Iptek (PKM-PI) bagi mitra produktif 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-K 2026 (Kewirausahaan)',
                'file_url' => '/docs/pkm-2026-07-pkm-k.pdf',
                'description' => 'Pedoman teknis penyusunan proposal Program Kreativitas Mahasiswa bidang Kewirausahaan (PKM-K) 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-KC 2026 (Karsa Cipta)',
                'file_url' => '/docs/pkm-2026-08-pkm-kc.pdf',
                'description' => 'Pedoman teknis penyusunan proposal Program Kreativitas Mahasiswa bidang Karsa Cipta (PKM-KC) pembuatan prototipe inovatif 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-KI 2026 (Karya Inovatif)',
                'file_url' => '/docs/pkm-2026-09-pkm-ki.pdf',
                'description' => 'Pedoman teknis penyusunan proposal Program Kreativitas Mahasiswa bidang Karya Inovatif (PKM-KI) skala fungsional 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-VGK 2026 (Video Gagasan Konstruktif)',
                'file_url' => '/docs/pkm-2026-10-pkm-vgk.pdf',
                'description' => 'Pedoman teknis penyusunan karya Program Kreativitas Mahasiswa skema Video Gagasan Konstruktif (PKM-VGK) 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-AI 2026 (Artikel Ilmiah)',
                'file_url' => '/docs/pkm-2026-11-pkm-ai.pdf',
                'description' => 'Pedoman penulisan Program Kreativitas Mahasiswa skema Artikel Ilmiah (PKM-AI) berbasis kegiatan akademik mahasiswa 2026.',
                'category' => 'Panduan PKM 2026',
            ],
            [
                'title' => 'Panduan PKM-GFT 2026 (Gagasan Futuristik Tertulis)',
                'file_url' => '/docs/pkm-2026-12-pkm-gft.pdf',
                'description' => 'Pedoman penulisan Program Kreativitas Mahasiswa skema Gagasan Futuristik Tertulis (PKM-GFT) 2026.',
                'category' => 'Panduan PKM 2026',
            ],
        ];

        foreach ($docs as $doc) {
            Document::create(array_merge($doc, ['created_by' => $user->id]));
        }

        // 4. Seed 11 Real Scholarships (Pusat Informasi GDrive)
        $scholarshipsPath = database_path('seeders/data/scholarships.json');
        if (file_exists($scholarshipsPath)) {
            Scholarship::query()->delete();
            $scholarships = json_decode(file_get_contents($scholarshipsPath), true) ?? [];
            foreach ($scholarships as $scholarship) {
                Scholarship::create(array_merge($scholarship, ['created_by' => $user->id]));
            }
        }

        // 5. Seed 15 Real Competitions (Pusat Informasi GDrive)
        $competitionsPath = database_path('seeders/data/competitions.json');
        if (file_exists($competitionsPath)) {
            Competition::query()->delete();
            $competitions = json_decode(file_get_contents($competitionsPath), true) ?? [];
            foreach ($competitions as $competition) {
                Competition::create(array_merge($competition, ['created_by' => $user->id]));
            }
        }

        // 6. Seed 114 Approved Student Achievements (Pendataan Mahasiswa Berprestasi GDrive)
        $achievementsPath = database_path('seeders/data/achievements.json');
        if (file_exists($achievementsPath)) {
            Achievement::query()->delete();
            $achievements = json_decode(file_get_contents($achievementsPath), true) ?? [];
            foreach ($achievements as $achievement) {
                Achievement::create(array_merge($achievement, ['created_by' => $user->id]));
            }
        }

        // 7. Seed Authentic BEM PNJ 2026 Publications (Kajian GBHK, FORKA 1-4, PENA 2026, Apresiasi Prestasi)
        $this->call(PostSeeder::class);
    }
}
