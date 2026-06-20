<?php
 
namespace Database\Seeders;
 
use App\Models\User;
use App\Models\PortalLink;
use App\Models\Post;
use App\Models\PostContent;
use App\Models\Document;
use App\Models\Scholarship;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
 
class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;
 
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Seed SuperAdmin User
        $user = User::updateOrCreate(
            ['email' => 'test@example.com'],
            [
                'username' => 'admin_test',
                'password' => Hash::make('password'),
                'departemen' => 'Teknik Informatika & Komputer',
                'jabatan' => 'Admin Utama',
                'role' => 'superAdmin',
            ]
        );

        // 2. Seed Portal Links
        $links = [
            [
                'title' => 'E-Learning PNJ',
                'url' => 'https://elearning.pnj.ac.id',
                'description' => 'Platform kuliah daring resmi untuk mahasiswa Politeknik Negeri Jakarta.',
            ],
            [
                'title' => 'SIAKAD PNJ',
                'url' => 'https://siakad.pnj.ac.id',
                'description' => 'Sistem Informasi Akademik untuk pengisian KRS, melihat KHS, dan nilai mata kuliah.',
            ],
            [
                'title' => 'Perpustakaan Digital PNJ',
                'url' => 'https://library.pnj.ac.id',
                'description' => 'Akses koleksi buku, jurnal ilmiah, dan tugas akhir mahasiswa PNJ secara daring.',
            ],
            [
                'title' => 'Pendaftaran Wisuda PNJ',
                'url' => 'https://wisuda.pnj.ac.id',
                'description' => 'Portal resmi pendaftaran dan informasi wisuda mahasiswa tingkat akhir.',
            ],
        ];

        foreach ($links as $link) {
            PortalLink::updateOrCreate(
                ['title' => $link['title']],
                array_merge($link, ['created_by' => $user->id])
            );
        }

        // 3. Seed Documents (Pusat Unduhan)
        $docs = [
            [
                'title' => 'Rapat Kerja BEM PNJ 2026',
                'file_url' => '/docs/Rapat Kerja BEM PNJ 2026.pdf',
                'description' => 'Buku Rencana Kerja dan Ketetapan Rapat Kerja BEM PNJ Periode 2026 Kabinet Simpul Perubahan.',
                'category' => 'Ketetapan',
            ],
            [
                'title' => 'RKAT BEM PNJ 2026 Kabinet Simpul Perubahan',
                'file_url' => '/docs/RKAT BEM PNJ 2026 Kabinet Simpul Perubahan.pdf',
                'description' => 'Rencana Kerja dan Anggaran Tahunan (RKAT) BEM PNJ Periode 2026 secara transparan bagi seluruh mahasiswa PNJ.',
                'category' => 'Keuangan',
            ],
            [
                'title' => 'Booklet Open Recruitment BEM PNJ 2026',
                'file_url' => '/docs/New Booklet Open Recruitment BEM PNJ 2026.pdf',
                'description' => 'Panduan persyaratan, alur pendaftaran, serta deskripsi tugas masing-masing departemen dalam rekrutmen pengurus baru BEM PNJ.',
                'category' => 'Umum',
            ],
            [
                'title' => 'AD/ART IKM PNJ Amandemen 2025',
                'file_url' => 'https://example.com/downloads/ad-art-ikm-pnj-2025.pdf',
                'description' => 'Anggaran Dasar dan Anggaran Rumah Tangga Keluarga Besar Mahasiswa PNJ sebagai landasan hukum berorganisasi.',
                'category' => 'Konstitusi',
            ],
        ];

        foreach ($docs as $doc) {
            Document::updateOrCreate(
                ['title' => $doc['title']],
                array_merge($doc, ['created_by' => $user->id])
            );
        }

        // 4. Seed Scholarships (Info Beasiswa)
        $scholarships = [
            [
                'title' => 'Beasiswa Djarum Plus Bakti Pendidikan Periode 2026',
                'provider' => 'Djarum Foundation',
                'description' => 'Beasiswa prestasi untuk mahasiswa D3/D4 aktif yang memiliki IPK minimal 3.20 serta aktif berorganisasi. Penerima akan mendapatkan bantuan biaya serta pelatihan soft skills kepemimpinan.',
                'apply_url' => 'https://djarumbeasiswaplus.org',
                'status' => 'Buka',
                'deadline' => '2026-08-30',
            ],
            [
                'title' => 'KIP Kuliah (KIP-K) Kemendikbudristek Tahun 2026',
                'provider' => 'Kemendikbudristek RI',
                'description' => 'Program bantuan biaya pendidikan dari pemerintah bagi lulusan SMA/sederajat atau mahasiswa semester awal yang memiliki keterbatasan ekonomi namun berprestasi akademik.',
                'apply_url' => 'https://kip-kuliah.kemdikbud.go.id',
                'status' => 'Buka',
                'deadline' => '2026-07-15',
            ],
            [
                'title' => 'Beasiswa Bank Indonesia (BI) Kantor Wilayah Jakarta',
                'provider' => 'Bank Indonesia',
                'description' => 'Beasiswa tunai per semester untuk mahasiswa aktif PNJ. Penerima beasiswa otomatis bergabung ke dalam komunitas penerima beasiswa BI yaitu GenBI (Generasi Baru Indonesia).',
                'apply_url' => 'https://genbi.org',
                'status' => 'Tutup',
                'deadline' => '2026-05-10',
            ],
            [
                'title' => 'Beasiswa Unggulan Pemprov Jawa Barat (JFLS) 2026',
                'provider' => 'Pemerintah Provinsi Jawa Barat',
                'description' => 'Jabar Future Leaders Scholarship adalah beasiswa bantuan biaya pendidikan dari Pemprov Jabar khusus bagi warga Jawa Barat yang berkuliah di perguruan tinggi mitra.',
                'apply_url' => 'https://jfls.jabarprov.go.id',
                'status' => 'Buka',
                'deadline' => '2026-07-31',
            ],
        ];

        foreach ($scholarships as $scholarship) {
            Scholarship::updateOrCreate(
                ['title' => $scholarship['title']],
                array_merge($scholarship, ['created_by' => $user->id])
            );
        }

        // 5. Seed Posts (News, Orasi/Kajian, Event)
        $posts = [
            [
                'title' => 'BEM PNJ Selenggarakan Rapat Koordinasi Akbar dengan Seluruh Ormawa',
                'slug' => 'bem-pnj-selenggarakan-rapat-koordinasi-akbar-dengan-seluruh-ormawa',
                'category' => 'News',
                'status' => 'Published',
                'excerpt' => 'Rapat koordinasi akbar ini membahas sinkronisasi program kerja kemahasiswaan demi mewujudkan IKM PNJ yang harmonis.',
                'content' => 'Depok, BEM PNJ - Bidang Kemahasiswaan BEM PNJ Kabinet Simpul Perubahan telah melaksanakan Rapat Koordinasi Akbar bersama dengan seluruh Unit Kegiatan Mahasiswa (UKM) dan Himpunan Mahasiswa Jurusan (HMJ) se-PNJ. Acara ini berlangsung di Gedung Direktorat PNJ dan membahas kalender agenda terintegrasi guna menghindari bentrok program kerja.',
            ],
            [
                'title' => 'Menakar Kebijakan Kenaikan Tarif Parkir Kampus: Solusi atau Beban?',
                'slug' => 'menakar-kebijakan-kenaikan-tarif-parkir-kampus-solusi-atau-beban',
                'category' => 'Orasi', // Will be displayed as "Kajian" on frontend
                'status' => 'Published',
                'excerpt' => 'Kajian strategis Departemen Riset dan Kajian Mahasiswa (RKM) mengulas rencana pemberlakuan parkir berbayar bagi mahasiswa.',
                'content' => 'BEM PNJ melalui Departemen Riset dan Kajian Mahasiswa (RKM) meluncurkan kertas kajian mengenai rencana pengelolaan parkir kampus. Berdasarkan survei yang diikuti oleh 1.200 responden mahasiswa, sekitar 89% menolak rencana parkir berbayar karena dinilai memberatkan tanpa adanya jaminan peningkatan keamanan yang memadai.',
            ],
            [
                'title' => 'Sosialisasi Program Kerja Kabinet Simpul Perubahan BEM PNJ 2026',
                'slug' => 'sosialisasi-program-kerja-kabinet-simpul-perubahan-bem-pnj-2026',
                'category' => 'News',
                'status' => 'Published',
                'excerpt' => 'Kabinet Simpul Perubahan secara resmi memaparkan arah pergerakan dan program kerja unggulan untuk satu periode ke depan.',
                'content' => 'BEM PNJ menggelar agenda tahunan Sosialisasi Program Kerja Kabinet secara terbuka di Auditorium PNJ. Dalam pemaparannya, Ketua Umum BEM PNJ menekankan penguatan kanal advokasi mahasiswa dan pembentukan unit tanggap beasiswa yang lebih terstruktur sebagai perwujudan kabinet yang aspiratif.',
            ],
            [
                'title' => 'Latihan Kepemimpinan Mahasiswa Tingkat Dasar (LKMTD) 2026',
                'slug' => 'latihan-kepemimpinan-mahasiswa-tingkat-dasar-lkmtd-2026',
                'category' => 'Event',
                'status' => 'Published',
                'excerpt' => 'LKMTD BEM PNJ kembali hadir untuk membekali calon pemimpin IKM dengan dasar kepemimpinan dan manajemen organisasi.',
                'event_date' => '2026-10-12 08:00:00',
                'content' => 'Bidang Pengembangan Organisasi (BPI) membuka pendaftaran Latihan Kepemimpinan Mahasiswa Tingkat Dasar (LKMTD) 2026. Kegiatan ini dirancang secara khusus untuk melatih dasar-dasar manajemen konflik, tata kelola keuangan ormawa, serta teknik persidangan formal bagi anggota baru himpunan dan UKM.',
            ],
            [
                'title' => 'Rilis Sikap: Pengawalan Alokasi Kuota Beasiswa KIP-Kuliah PNJ',
                'slug' => 'rilis-sikap-pengawalan-alokasi-kuota-beasiswa-kip-kuliah-pnj',
                'category' => 'Orasi',
                'status' => 'Published',
                'excerpt' => 'Pernyataan sikap resmi BEM PNJ menuntut keterbukaan informasi dan transparansi seleksi penerimaan beasiswa KIP-K.',
                'content' => 'Menyikapi penurunan kuota beasiswa KIP-K nasional, BEM PNJ menyatakan sikap menuntut birokrasi kampus untuk melakukan seleksi yang adil dan transparan bagi mahasiswa yang membutuhkan. BEM PNJ juga membuka posko pengaduan bagi mahasiswa yang mendapati ketidaksesuaian data penerima.',
            ],
        ];

        foreach ($posts as $postData) {
            $contentStr = $postData['content'];
            unset($postData['content']);

            $post = Post::updateOrCreate(
                ['slug' => $postData['slug']],
                array_merge($postData, ['created_by' => $user->id])
            );

            PostContent::updateOrCreate(
                ['post_id' => $post->id],
                ['content' => $contentStr]
            );
        }
    }
}
