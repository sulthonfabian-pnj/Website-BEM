<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\PostContent;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class PostSeeder extends Seeder
{
    private function text(string $text, array $styles = []): array
    {
        return [
            'type' => 'text',
            'text' => $text,
            'styles' => (object) $styles,
        ];
    }

    private function link(string $href, string $label): array
    {
        return [
            'type' => 'link',
            'href' => $href,
            'content' => [
                $this->text($label, ['bold' => true]),
            ],
        ];
    }

    private function heading(string $title, int $level = 2): array
    {
        return [
            'id' => (string) Str::uuid(),
            'type' => 'heading',
            'props' => [
                'textColor' => 'default',
                'backgroundColor' => 'default',
                'textAlignment' => 'left',
                'level' => $level,
            ],
            'content' => [$this->text($title)],
            'children' => [],
        ];
    }

    private function paragraph(array $inlineItems, string $align = 'left'): array
    {
        return [
            'id' => (string) Str::uuid(),
            'type' => 'paragraph',
            'props' => [
                'textColor' => 'default',
                'backgroundColor' => 'default',
                'textAlignment' => $align,
            ],
            'content' => $inlineItems,
            'children' => [],
        ];
    }

    private function p(string $text): array
    {
        return $this->paragraph([$this->text($text)]);
    }

    private function quote(string $text): array
    {
        return [
            'id' => (string) Str::uuid(),
            'type' => 'quote',
            'props' => [
                'textColor' => 'default',
                'backgroundColor' => 'default',
            ],
            'content' => [$this->text($text)],
            'children' => [],
        ];
    }

    private function bullet(string $leadBold, string $rest): array
    {
        $content = [];
        if ($leadBold !== '') {
            $content[] = $this->text($leadBold, ['bold' => true]);
        }
        if ($rest !== '') {
            $content[] = $this->text($rest);
        }

        return [
            'id' => (string) Str::uuid(),
            'type' => 'bulletListItem',
            'props' => [
                'textColor' => 'default',
                'backgroundColor' => 'default',
                'textAlignment' => 'left',
            ],
            'content' => $content,
            'children' => [],
        ];
    }

    private function numbered(string $leadBold, string $rest): array
    {
        $content = [];
        if ($leadBold !== '') {
            $content[] = $this->text($leadBold, ['bold' => true]);
        }
        if ($rest !== '') {
            $content[] = $this->text($rest);
        }

        return [
            'id' => (string) Str::uuid(),
            'type' => 'numberedListItem',
            'props' => [
                'textColor' => 'default',
                'backgroundColor' => 'default',
                'textAlignment' => 'left',
            ],
            'content' => $content,
            'children' => [],
        ];
    }

    private function image(string $url, string $caption): array
    {
        return [
            'id' => (string) Str::uuid(),
            'type' => 'image',
            'props' => [
                'backgroundColor' => 'default',
                'textAlignment' => 'center',
                'name' => basename($url),
                'url' => $url,
                'caption' => $caption,
                'showPreview' => true,
            ],
            'children' => [],
        ];
    }

    public function run(): void
    {
        $author = User::where('email', 'contact.bempnj@gmail.com')->first()
            ?? User::first();

        if (!$author) {
            return;
        }

        $publications = [
            // 1. Kajian GBHK BEM PNJ Periode 2026 (Kategori: Orasi / Kajian)
            [
                'title' => 'Rilis Kajian GBHK BEM PNJ Periode 2026: Pijakan Konstitusional & Haluan Gerak Kabinet Simpul Perubahan',
                'slug' => 'rilis-kajian-gbhk-bem-pnj-periode-2026',
                'category' => 'Orasi',
                'type' => 'Kajian Isu',
                'status' => 'Published',
                'thumbnail' => '/images/forka/pra-forka-01.webp',
                'link' => '/docs/kajian-gbhk-bem-pnj-2026.pdf',
                'event_date' => null,
                'created_at' => '2026-04-05 09:00:00',
                'updated_at' => '2026-04-05 09:00:00',
                'excerpt' => 'Kajian komprehensif atas Garis-Garis Besar Haluan Kerja (GBHK) BEM PNJ Periode 2026 sebagai pedoman penyusunan program kerja, agenda, dan kontrol evaluasi bersama MPM PNJ.',
                'blocks' => [
                    $this->paragraph([
                        $this->text('DEPOK, BEM PNJ — ', ['bold' => true]),
                        $this->text('Badan Eksekutif Mahasiswa Politeknik Negeri Jakarta (BEM PNJ) Kabinet Simpul Perubahan secara resmi mempublikasikan dokumen Kajian Garis-Garis Besar Haluan Kerja (GBHK) BEM PNJ Periode 2026. Dokumen yang disusun melalui musyawarah bersama Majelis Permusyawaratan Mahasiswa (MPM) PNJ ini menjadi pedoman utama dalam merumuskan, menjalankan, dan mengevaluasi seluruh program kerja, agenda, serta kebijakan eksekutif selama satu periode kepengurusan.'),
                    ]),
                    $this->quote('GBHK BEM PNJ hadir sebagai landasan filosofis dan operasional untuk mewujudkan kehidupan kemahasiswaan IKM PNJ yang stabil, dinamis, demokratis, serta berdampak nyata di bidang pendidikan, kesejahteraan, dan sosial kemasyarakatan.'),
                    $this->heading('Landasan Hukum & 19 Asas Kerja Organisasi'),
                    $this->p('Penyusunan GBHK BEM PNJ Periode 2026 berpijak pada Undang-Undang Nomor 12 Tahun 2012 tentang Perguruan Tinggi, Statuta PNJ Tahun 2018 (Pasal 19, 68, dan 69), Peraturan Pendidikan PNJ, AD/ART IKM PNJ, Tri Dharma Perguruan Tinggi, serta Visi-Misi Kabinet Simpul Perubahan. Dalam pelaksanaannya, seluruh fungsionaris berpegang pada 19 Asas Kerja utama, di antaranya Asas Iman dan Taqwa, Keadilan, Proporsional, Integrasi, Kekeluargaan, Manfaat, Pendidikan, Demokrasi, Profesional, Keterbukaan, Akuntabilitas, Kesehatan, dan Kaderisasi.'),
                    $this->heading('Enam Sasaran Khusus Haluan Kerja 2026'),
                    $this->p('Pada Bab III Pola Umum Haluan Kerja, kajian GBHK 2026 mempertajam enam sasaran khusus yang menjawab kebutuhan riil sivitas akademika Politeknik Negeri Jakarta:'),
                    $this->numbered('Pencegahan Drop Out & Cuti Akademik: ', 'Koordinasi berkala bersama struktural kampus dan HMJ dalam pencerdasan peraturan akademik serta penyediaan kanal pengaduan advokasi mahasiswa.'),
                    $this->numbered('Peningkatan Sarana & Prasarana Pendidikan: ', 'Sinergi lintas organisasi kemahasiswaan dan direktorat dalam pengadaan, pemeliharaan, serta perbaikan fasilitas penunjang perkuliahan.'),
                    $this->numbered('Kehidupan Ilmiah & Keprofesian: ', 'Penyelenggaraan workshop, seminar, kompetisi penalaran, dan kolaborasi informasi akademik bersama seluruh HMJ.'),
                    $this->numbered('Pengabdian & Pergerakan: ', 'Program pengabdian masyarakat berkelanjutan yang disetujui MPM PNJ, pelatihan kepemimpinan, literasi publik, dan forum diskusi sosial-politik.'),
                    $this->numbered('Seni & Olahraga: ', 'Kompetisi minat bakat berkala tingkat kampus, pendampingan UKM seni-olahraga, serta dukungan delegasi mahasiswa ke ajang regional hingga internasional.'),
                    $this->numbered('Komunikasi & Informasi Terpadu: ', 'Pengembangan sistem informasi resmi (termasuk platform SIGAP PNJ), penerbitan buletin berkala, optimalisasi mading ekspresi mahasiswa, dan sinkronisasi publikasi bersama Kominfo HMJ.'),
                    $this->image('/images/forka/pra-forka-02.webp', 'Sesi pemaparan dan musyawarah penyelarasan haluan kerja pengurus BEM PNJ bersama elemen IKM PNJ.'),
                    $this->heading('Sembilan Aspek Pelaksanaan & Etika Kemitraan'),
                    $this->p('Implementasi haluan kerja dijabarkan ke dalam 9 aspek utama: Keagamaan, Kesejahteraan Mahasiswa (termasuk transparansi beasiswa dan pengawalan Renstra Direktur PNJ 2024–2028), Peningkatan Mutu Organisasi, Pengabdian Masyarakat, Sosial Politik, Penyebaran Informasi, Penalaran dan Keilmuan, Kesenian dan Olahraga, serta Administrasi Keuangan yang transparan.'),
                    $this->p('Selain itu, Bab IV dan Bab V mengatur pedoman koordinasi wajib bersama Steering Committee, tata kelola dana tetap Direktorat maupun dana usaha mandiri yang beretika (bebas dari afiliasi partai politik, rokok, minuman keras, produk ilegal, dan perjudian), serta mekanisme laporan pertanggungjawaban di hadapan MPM PNJ.'),
                    $this->paragraph([
                        $this->text('Seluruh mahasiswa IKM PNJ dapat membaca dan mengunduh naskah lengkap Kajian GBHK BEM PNJ Periode 2026 melalui halaman '),
                        $this->link('/student-links?tab=documents', 'Pusat Unduhan Layanan Mahasiswa'),
                        $this->text('.'),
                    ]),
                ],
            ],

            // 2. Pra-FORKA: Penyelarasan Jadwal FORKA & CERDAS serta Sosialisasi PMW/P2MW (Kategori: News)
            [
                'title' => 'Pra-FORKA 2026: Penyelarasan Kalender Akademik BEM x HMJ serta Penguatan Ekosistem Wirausaha PMW & P2MW',
                'slug' => 'pra-forka-2026-penyelarasan-kalender-bem-hmj-dan-sosialisasi-p2mw',
                'category' => 'News',
                'type' => 'Berita Kampus',
                'status' => 'Published',
                'thumbnail' => '/images/forka/pra-forka-03.webp',
                'link' => null,
                'event_date' => null,
                'created_at' => '2026-04-14 19:30:00',
                'updated_at' => '2026-04-14 19:30:00',
                'excerpt' => 'Bertempat di Selasar Perpustakaan PNJ, Departemen Penalaran & Keilmuan BEM PNJ menggelar Pra-FORKA bersama HMJ se-PNJ untuk memfiksasi agenda FORKA & CERDAS serta membahas peningkatan partisipasi PMW dan P2MW.',
                'blocks' => [
                    $this->paragraph([
                        $this->text('DEPOK, BEM PNJ — ', ['bold' => true]),
                        $this->text('Departemen Penalaran dan Keilmuan (P&K) Bidang Kemahasiswaan BEM PNJ mengawali rangkaian sinergi lintas jurusan melalui agenda Pra-FORKA yang diselenggarakan pada Selasa, 14 April 2026 pukul 14.30–17.30 WIB di Selasar Perpustakaan Politeknik Negeri Jakarta dan area Lapangan Spirit.'),
                    ]),
                    $this->p('Pertemuan perdana ini menghadirkan jajaran pengurus Departemen P&K BEM PNJ bersama perwakilan Departemen Pendidikan dan Departemen Kewirausahaan dari seluruh Himpunan Mahasiswa Jurusan (HMJ) di lingkungan PNJ untuk menyamakan persepsi gerakan keilmuan dan kewirausahaan selama satu periode ke depan.'),
                    $this->heading('Fokus Diskusi: Awareness PMW/P2MW & Inovasi Partisipasi Jurusan'),
                    $this->p('Dalam sesi Focus Group Discussion (FGD) berdurasi 40 menit, peserta membahas dua mosi strategis yang diangkat dari kebutuhan mahasiswa di tingkat jurusan:'),
                    $this->bullet('Penguatan Jalur Kewirausahaan Mahasiswa (PMW & P2MW): ', 'Merumuskan langkah kolaboratif untuk meningkatkan kesadaran (awareness) dan kesiapan proposal mahasiswa PNJ terhadap Program Mahasiswa Wirausaha (PMW) serta Program Pembinaan Mahasiswa Wirausaha (P2MW) sebagai jalur utama inkubasi bisnis mahasiswa.'),
                    $this->bullet('Inovasi Kegiatan Himpunan: ', 'Membahas gagasan dari HMGP dan himpunan lainnya mengenai format kegiatan himpunan yang lebih relevan, interaktif, dan aplikatif guna mendongkrak partisipasi aktif mahasiswa di lingkungan jurusan masing-masing.'),
                    $this->image('/images/forka/pra-forka-01.webp', 'Suasana diskusi terbuka antara pengurus Departemen P&K BEM PNJ dan delegasi HMJ di Selasar Perpustakaan PNJ.'),
                    $this->heading('Fiksasi Jadwal FORKA & Kolaborasi Konten CERDAS'),
                    $this->p('Selain sesi pemaparan progres dan FGD, forum ini juga menyepakati fiksasi lini masa pelaksanaan FORKA 1 hingga FORKA 4 beserta jadwal giliran tuan rumah (host) dari ketujuh HMJ. Turut disepakati pula jadwal pengambilan konten edukasi kolaboratif CERDAS (Cerita Edukasi dan Sains) yang mengangkat pengetahuan praktis dari tiap disiplin ilmu vokasi di PNJ.'),
                ],
            ],

            // 3. FORKA 1: Persiapan Belmawa & Dosen Pembimbing (Kategori: News)
            [
                'title' => 'FORKA 1: Sinergi BEM & HMJ se-PNJ Bahas Solusi Tim Lomba, Dosen Pembimbing, dan Strategi Program Belmawa',
                'slug' => 'forka-1-sinergi-bem-hmj-bahas-persiapan-belmawa-dan-dosen-pembimbing',
                'category' => 'News',
                'type' => 'Liputan Khusus',
                'status' => 'Published',
                'thumbnail' => '/images/forka/forka-1-04.webp',
                'link' => null,
                'event_date' => null,
                'created_at' => '2026-04-17 10:15:00',
                'updated_at' => '2026-04-17 10:15:00',
                'excerpt' => 'Dipandu langsung oleh BEM PNJ sebagai host perdana, FORKA 1 membedah solusi kendala administratif pembentukan tim lintas prodi, pencarian dosen pembimbing, dan pembekalan program Belmawa.',
                'blocks' => [
                    $this->paragraph([
                        $this->text('DEPOK, BEM PNJ — ', ['bold' => true]),
                        $this->text('Departemen Penalaran dan Keilmuan (P&K) BEM PNJ sukses menyelenggarakan Forum P&K (FORKA) 1 pada Kamis, 16 April 2026 pukul 15.00–17.00 WIB. Bertindak sebagai tuan rumah (host) pembuka, BEM PNJ mempertemukan delegasi bidang pendidikan, keilmuan, dan kewirausahaan dari seluruh Himpunan Mahasiswa Jurusan (HMJ) se-Politeknik Negeri Jakarta.'),
                    ]),
                    $this->p('FORKA dirancang sebagai ruang sharing dan hearing formal dua bulanan untuk mengurai hambatan akademik di tingkat jurusan sekaligus menyusun rekomendasi solutif yang terkoordinasi antara lembaga eksekutif tingkat pusat dan himpunan jurusan.'),
                    $this->image('/images/forka/forka-1-02.webp', 'Antusiasme peserta FORKA 1 dari perwakilan 7 HMJ saat memaparkan pandangan pada sesi Focus Group Discussion.'),
                    $this->heading('Mengurai Kendala Pencarian Tim & Dosen Pembimbing'),
                    $this->p('Topik pertama FGD menyoroti kendala klasik yang kerap menghambat mahasiswa potensial saat hendak mengikuti kompetisi ilmiah nasional: kesulitan menemukan rekan satu tim lintas kompetensi serta kendala birokrasi dalam mencari dosen pembimbing yang sesuai dengan topik riset.'),
                    $this->bullet('Kanal Matchmaking & Direktori Keilmuan: ', 'Forum menyepakati perlunya wadah komunikasi terintegrasi antar-HMJ agar mahasiswa teknik maupun tata niaga dapat saling berkolaborasi membentuk tim multidisipliner, khususnya untuk skema PKM dan kompetisi rancang bangun.'),
                    $this->bullet('Pemetaan Bidang Kepakaran Dosen: ', 'Setiap departemen pendidikan di HMJ didorong menyusun daftar peminatan riset dosen di jurusannya guna mempermudah mahasiswa mengajukan permohonan bimbingan secara tepat sasaran dan beretika.'),
                    $this->heading('Peran Jurusan dalam Pembekalan Program Belmawa'),
                    $this->p('Pada topik kedua, diskusi berfokus pada strategi tiap jurusan dalam membekali mahasiswa menghadapi ajang bergengsi Direktorat Pembelajaran dan Kemahasiswaan (Belmawa), mulai dari Program Kreativitas Mahasiswa (PKM), P2MW, hingga kompetisi vokasi nasional.'),
                    $this->image('/images/forka/forka-1-08.webp', 'Dokumentasi bersama fungsionaris Departemen P&K BEM PNJ dan delegasi HMJ usai perumusan rekomendasi FORKA 1.'),
                    $this->p('Melalui pendampingan berjenjang sejak tahap ideasi, bedah buku pedoman terbaru, hingga pelibatan kakak tingkat peraih pendanaan atau finalis tahun sebelumnya sebagai mentor sebaya, BEM PNJ dan seluruh HMJ optimistis dapat meningkatkan kuantitas sekaligus kualitas proposal mahasiswa PNJ di tingkat nasional.'),
                ],
            ],

            // 4. FORKA 2: Kolaborasi Penyebaran Informasi Lomba, Beasiswa & Magang (Kategori: News)
            [
                'title' => 'FORKA 2: Kolaborasi HMM & HIMATIK Perkuat Distribusi Informasi Lomba, Beasiswa, dan Magang Lintas Jurusan',
                'slug' => 'forka-2-kolaborasi-penyebaran-informasi-lomba-beasiswa-dan-magang',
                'category' => 'News',
                'type' => 'Liputan Khusus',
                'status' => 'Published',
                'thumbnail' => '/images/forka/forka-2-01.webp',
                'link' => null,
                'event_date' => null,
                'created_at' => '2026-05-23 11:00:00',
                'updated_at' => '2026-05-23 11:00:00',
                'excerpt' => 'Digelar bersama Himpunan Mahasiswa Mesin (HMM) dan Himpunan Mahasiswa Teknik Informatika & Komputer (HIMATIK) sebagai host, FORKA 2 merumuskan ekosistem kolaborasi informasi peluang mahasiswa.',
                'blocks' => [
                    $this->paragraph([
                        $this->text('DEPOK, BEM PNJ — ', ['bold' => true]),
                        $this->text('Rangkaian diskusi kolaboratif Forum P&K berlanjut pada pelaksanaan FORKA 2 yang berlangsung pada Jumat, 22 Mei 2026 pukul 15.30–17.05 WIB. Pada pertemuan kedua ini, Himpunan Mahasiswa Mesin (HMM) dan Himpunan Mahasiswa Teknik Informatika dan Komputer (HIMATIK) berkolaborasi sebagai tuan rumah (host) bersama Departemen P&K BEM PNJ.'),
                    ]),
                    $this->heading('Evaluasi Proker Himpunan & Pemecahan Masalah Bersama'),
                    $this->p('Sesi pertama diskusi dibuka dengan pemaparan terbuka (sharing session) dari masing-masing HMJ mengenai progres serta kendala teknis pelaksanaan agenda dan program kerja di paruh awal kepengurusan. Forum ini menjadi ruang pertukaran praktik terbaik antarhimpunan, mulai dari manajemen waktu kepanitiaan di tengah padatnya jadwal praktikum bengkel/laboratorium hingga strategi menjaga antusiasme peserta seminar jurusan.'),
                    $this->image('/images/forka/forka-2-03.webp', 'Diskusi kelompok lintas himpunan pada FORKA 2 bersama host HMM dan HIMATIK.'),
                    $this->heading('Integrasi Penyebaran Info Lomba, Beasiswa & Magang'),
                    $this->p('Pokok bahasan kedua menyoroti tantangan belum meratanya arus informasi peluang pengembangan diri mahasiswa—baik kompetisi akademik/non-akademik, beasiswa pendidikan, maupun program magang industri—ke seluruh penjuru jurusan.'),
                    $this->bullet('Kurasi Informasi Relevan Vokasi: ', 'Mengatasi kendala informasi lomba yang terkadang terlalu umum dengan melakukan kurasi spesifik sesuai rumpun rekayasa (teknik) dan rumpun tata niaga/grafika.'),
                    $this->bullet('Jaringan Amplifikasi Lintas Himpunan: ', 'Menyepakati alur distribusi satu pintu melalui platform resmi SIGAP BEM PNJ dan kanal media sosial tiap HMJ agar informasi beasiswa maupun tenggat pendaftaran kompetisi tidak terlewat oleh mahasiswa.'),
                    $this->bullet('Sinkronisasi Pendataan Prestasi Bulanan: ', 'Memperkuat peran narahubung (PIC) tiap jurusan dalam menghimpun capaian prestasi mahasiswa secara berkala agar setiap juara mendapatkan rekognisi institusional yang layak.'),
                    $this->paragraph([
                        $this->text('Seluruh informasi beasiswa dan kompetisi hasil kurasi Departemen P&K BEM PNJ kini dapat diakses langsung melalui laman '),
                        $this->link('/student-links?tab=scholarships', 'Pusat Layanan & Informasi Mahasiswa'),
                        $this->text('.'),
                    ]),
                ],
            ],

            // 5. FORKA 3: Magang vs Kuliah & Pendanaan Kreatif Ormawa (Kategori: News)
            [
                'title' => 'FORKA 3: Diskusi Strategis HMAN & HMGP Bedah Dilema Magang vs Kuliah serta Inovasi Pendanaan Kreatif Ormawa',
                'slug' => 'forka-3-diskusi-strategis-magang-vs-kuliah-dan-pendanaan-kreatif-ormawa',
                'category' => 'News',
                'type' => 'Liputan Khusus',
                'status' => 'Published',
                'thumbnail' => '/images/forka/forka-3-01.webp',
                'link' => null,
                'event_date' => null,
                'created_at' => '2026-09-10 14:20:00',
                'updated_at' => '2026-09-10 14:20:00',
                'excerpt' => 'Dipandu oleh HMAN dan HMGP, FORKA 3 mengupas kesiapan karier mahasiswa vokasi antara pengalaman magang industri dan perkuliahan, sekaligus mengeksplorasi skema pendanaan kreatif non-danus konvensional.',
                'blocks' => [
                    $this->paragraph([
                        $this->text('DEPOK, BEM PNJ — ', ['bold' => true]),
                        $this->text('Memasuki semester baru perkuliahan, Departemen Penalaran dan Keilmuan BEM PNJ bersama Himpunan Mahasiswa Administrasi Niaga (HMAN) dan Himpunan Mahasiswa Teknik Grafika dan Penerbitan (HMGP) menyelenggarakan FORKA 3 pada Rabu, 9 September 2026 pukul 15.00–17.00 WIB.'),
                    ]),
                    $this->p('Dua topik hangat yang sangat dekat dengan realitas mahasiswa tingkat menengah hingga akhir serta pengelola organisasi kemahasiswaan menjadi menu utama pembahasan dalam Focus Group Discussion kali ini.'),
                    $this->heading('Mosi 1 — Magang vs Kuliah: Mana yang Lebih Mempersiapkan Dunia Kerja?'),
                    $this->p('Sebagai perguruan tinggi vokasi, keseimbangan antara kedalaman materi perkuliahan terapan di kelas/laboratorium dan terjun langsung melalui magang industri menjadi perbincangan krusial. Peserta forum membedah bagaimana perkuliahan membangun fondasi metodologi, etika profesi, dan kemampuan analitis, sementara magang menguji ketangkasan adaptasi, komunikasi lintas tim, serta penguasaan standar industri terkini.'),
                    $this->quote('Kuliah vokasi dan magang industri bukanlah dua kutub yang saling meniadakan, melainkan ekosistem komplementer yang perlu dijembatani melalui kejelasan konversi SKS dan kurikulum yang responsif terhadap kebutuhan industri.'),
                    $this->image('/images/forka/forka-3-03.webp', 'Sesi pemaparan hasil diskusi kelompok pada FORKA 3 yang dipandu HMAN dan HMGP.'),
                    $this->heading('Mosi 2 — Eksplorasi Pendanaan Kreatif Kegiatan Mahasiswa'),
                    $this->p('Topik kedua menantang perwakilan Departemen Kewirausahaan dan pengurus HMJ untuk merumuskan alternatif pembiayaan program kerja tanpa harus bergantung pada dana usaha (danus) konvensional berupa berjualan makanan keliling ataupun membebani iuran dana awal panitia:'),
                    $this->numbered('Kemitraan Sponsorship Berbasis Value Proposition: ', 'Menyusun paket kerja sama yang menawarkan eksposur audiens terukur, aktivasi booth kampus, atau riset pasar mini bagi mitra brand dan perusahaan.'),
                    $this->numbered('Monetisasi Keahlian Vokasi & Jasa Kreatif: ', 'Memanfaatkan kompetensi spesifik mahasiswa tiap jurusan—seperti jasa desain publikasi, percetakan merchandise resmi, pembuatan website acara, hingga fotografi dokumentasi—sebagai unit usaha produktif himpunan.'),
                    $this->numbered('Optimalisasi Paid Promote & Kolaborasi Media: ', 'Mengelola aset media sosial organisasi yang memiliki jangkauan organik tinggi sebagai kanal promosi berbayar yang sesuai dengan Etika Kerja Sama pada GBHK BEM PNJ.'),
                ],
            ],

            // 6. Event PENA 2026: Kompetisi Ilmiah Nasional & Seminar Nasional (Kategori: Event)
            [
                'title' => 'Pekan Edukasi dan Penalaran (PENA) 2026: Kompetisi Ilmiah Nasional & Seminar Puncak di Auditorium Perpustakaan PNJ',
                'slug' => 'pekan-edukasi-dan-penalaran-pena-2026-kompetisi-ilmiah-dan-seminar-nasional',
                'category' => 'Event',
                'type' => 'Kompetisi / Lomba',
                'status' => 'Published',
                'thumbnail' => '/images/forka/forka-1-06.webp',
                'link' => '/docs/grand-design-pena-2026.pdf',
                'event_date' => '2026-09-19 08:00:00',
                'created_at' => '2026-08-02 09:30:00',
                'updated_at' => '2026-08-02 09:30:00',
                'excerpt' => 'Mengusung tema "Mengintegrasikan Gagasan Kreatif demi Mewujudkan Indonesia yang Adaptif dan Berkelanjutan", PENA 2026 menghadirkan 4 cabang lomba nasional bagi mahasiswa & pelajar serta Seminar Nasional.',
                'blocks' => [
                    $this->paragraph([
                        $this->text('DEPOK, BEM PNJ — ', ['bold' => true]),
                        $this->text('Departemen Penalaran dan Keilmuan (P&K) BEM Politeknik Negeri Jakarta mempersembahkan program kerja unggulan berskala nasional, Pekan Edukasi dan Penalaran (PENA) 2026. Mengangkat tema besar '),
                        $this->text('“Mengintegrasikan Gagasan Kreatif demi Mewujudkan Indonesia yang Adaptif dan Berkelanjutan”', ['italic' => true, 'bold' => true]),
                        $this->text(', rangkaian puncak PENA 2026 dijadwalkan berlangsung pada September 2026 bertempat di Auditorium Perpustakaan Politeknik Negeri Jakarta.'),
                    ]),
                    $this->p('PENA 2026 dirancang bukan sekadar sebagai panggung kompetisi naskah, melainkan ekosistem validasi ide berjenjang bagi siswa SMA/SMK sederajat dan mahasiswa seluruh Indonesia, sekaligus menjadi jembatan inkubasi strategis bagi mahasiswa internal PNJ sebelum berlaga di ajang PKM dan P2MW Kemendiktisaintek.'),
                    $this->heading('Empat Cabang Kompetisi & Enam Subtema Strategis'),
                    $this->p('Peserta dapat memilih satu atau lebih cabang kompetisi sesuai minat kepenulisan, riset inovasi, maupun perancangan bisnis yang meliputi Ekonomi, Kesehatan, Lingkungan, Pendidikan, Sosial Budaya, dan Teknologi:'),
                    $this->bullet('Lomba Karya Tulis Ilmiah (KTI): ', 'Pengujian gagasan riset terapan dan solusi berbasis metodologi ilmiah yang sistematis.'),
                    $this->bullet('Kompetisi Essay Nasional: ', 'Eksplorasi pemikiran kritis dan reflektif atas isu aktual pembangunan berkelanjutan.'),
                    $this->bullet('Desain Infografis Edukatif: ', 'Visualisasi data dan komunikasi sains yang komunikatif, akurat, dan berdampak.'),
                    $this->bullet('Business Plan Competition: ', 'Perancangan model bisnis inovatif yang adaptif terhadap era ekonomi digital dan industri 5.0.'),
                    $this->image('/images/forka/forka-1-09.webp', 'Koordinasi persiapan kepanitiaan bidang keilmuan dalam menyukseskan rangkaian Pekan Edukasi dan Penalaran (PENA) 2026.'),
                    $this->heading('Mekanisme Penjurian Transparan & Seminar Nasional'),
                    $this->p('Menjunjung tinggi nilai edukasi dan objektivitas standar nasional, PENA 2026 menerapkan sistem dua tahap penjurian. Tim terbaik yang lolos penjaringan naskah akan melaju ke babak Presentasi Karya (Pitching) secara luring di kampus PNJ dengan alokasi 10 menit pemaparan media kreatif/prototipe dan 15 menit sesi tanya jawab mendalam di hadapan dewan juri ahli. Sebagai wujud transparansi, panitia juga mengirimkan lembar evaluasi (scorecard) kepada seluruh peserta sebagai bahan pembelajaran berkelanjutan.'),
                    $this->p('Rangkaian kegiatan akan ditutup dengan Seminar Nasional terbuka untuk umum yang menghadirkan praktisi industri dan inovator nasional, dirangkaikan dengan seremoni pengumuman pemenang seluruh kategori.'),
                    $this->paragraph([
                        $this->text('Dokumen Grand Design PENA 2026 dapat diunduh melalui halaman '),
                        $this->link('/student-links?tab=documents', 'Pusat Unduhan BEM PNJ'),
                        $this->text('.'),
                    ]),
                ],
            ],

            // 7. Apresiasi Mahasiswa Berprestasi PNJ 2026 (Kategori: News)
            [
                'title' => 'Apresiasi 114 Capaian Mahasiswa Berprestasi PNJ 2026: Bukti Keunggulan Vokasi di Kancah Nasional & Internasional',
                'slug' => 'apresiasi-114-capaian-mahasiswa-berprestasi-pnj-2026',
                'category' => 'News',
                'type' => 'Berita Kampus',
                'status' => 'Published',
                'thumbnail' => '/images/forka/forka-1-10.webp',
                'link' => '/prestasi',
                'event_date' => null,
                'created_at' => '2026-10-04 13:00:00',
                'updated_at' => '2026-10-04 13:00:00',
                'excerpt' => 'Melalui program PRESTASI Departemen P&K BEM PNJ, tercatat 114 capaian membanggakan dari kategori individu maupun delegasi tim yang mewakili seluruh 7 jurusan di Politeknik Negeri Jakarta.',
                'blocks' => [
                    $this->paragraph([
                        $this->text('DEPOK, BEM PNJ — ', ['bold' => true]),
                        $this->text('Badan Eksekutif Mahasiswa Politeknik Negeri Jakarta Kabinet Simpul Perubahan melalui agenda PRESTASI (Pusat Informasi dan Apresiasi Mahasiswa Berprestasi) Departemen Penalaran & Keilmuan menyampaikan apresiasi setinggi-tingginya atas 114 capaian prestasi mahasiswa PNJ yang telah terhimpun dan terverifikasi untuk publikasi resmi periode 2026.'),
                    ]),
                    $this->p('Data capaian tersebut merupakan hasil kolaborasi pendataan kolektif bersama ketujuh Himpunan Mahasiswa Jurusan (Teknik Sipil, Teknik Mesin, Teknik Elektro, Akuntansi, Administrasi Niaga, Teknik Grafika & Penerbitan, serta Teknik Informatika & Komputer), mencakup kategori Individu maupun Kelompok pada bidang Akademik dan Non-Akademik.'),
                    $this->heading('Ragam Prestasi Lintas Disiplin Ilmu & Minat Bakat'),
                    $this->p('Sepanjang periode pendataan, mahasiswa Politeknik Negeri Jakarta berhasil mengharumkan nama almamater di berbagai kompetisi prestisius tingkat nasional hingga konferensi internasional:'),
                    $this->bullet('Bidang Sains Terapan, Teknologi & Rekayasa: ', 'Capaian juara dan finalis pada ajang Huawei ICT Competition National Final, kompetisi Sains Data & UI/UX nasional, rancang bangun keteknikan, hingga konferensi internasional seperti ICILFE dan ICTL 2026.'),
                    $this->bullet('Bidang Bisnis, Keuangan & Administrasi: ', 'Deretan medali emas, perak, serta gelar juara pada kompetisi Digital Accounting, Bankers Day, Business Plan, perpajakan, dan olimpiade ekonomi tingkat nasional.'),
                    $this->bullet('Bidang Seni, Kreativitas & Olahraga (Non-Akademik): ', 'Prestasi membanggakan pada kejuaraan bela diri Taekwondo, kompetisi vokal dan seni pertunjukan, fotografi jurnalistik, hingga desain komunikasi visual.'),
                    $this->image('/images/forka/forka-2-04.webp', 'Sinergi Departemen P&K BEM PNJ bersama perwakilan jurusan dalam mengawal rekognisi dan apresiasi mahasiswa berprestasi.'),
                    $this->heading('Portal Database Prestasi Terintegrasi di SIGAP PNJ'),
                    $this->p('Sebagai wujud nyata pengakuan institusional dan pemantik motivasi bagi seluruh sivitas akademika, profil ke-114 capaian mahasiswa dan delegasi tim kini dapat dijelajahi secara interaktif melalui fitur filter jurusan, kategori tim, dan jenis prestasi pada website resmi BEM PNJ.'),
                    $this->paragraph([
                        $this->text('Jelajahi daftar lengkap profil juara dan anggota tim di halaman '),
                        $this->link('/prestasi', 'Prestasi Mahasiswa PNJ'),
                        $this->text(', atau laporkan capaian terbaru Anda melalui tautan pendataan resmi di '),
                        $this->link('/student-links?tab=links', 'Tautan Akademik & Kemahasiswaan'),
                        $this->text('.'),
                    ]),
                ],
            ],

            // 8. FORKA 4 & Awarding Last Day P&K x HMJ se-PNJ (Kategori: Event)
            [
                'title' => 'FORKA 4 & Awarding Last Day P&K x HMJ se-PNJ: Puncak Konsolidasi Keilmuan Bersama Host HMS, HMJA, dan HME',
                'slug' => 'forka-4-dan-awarding-last-day-pnk-hmj-se-pnj-2026',
                'category' => 'Event',
                'type' => 'Sosialisasi',
                'status' => 'Published',
                'thumbnail' => '/images/forka/forka-1-05.webp',
                'link' => '/docs/rd-final-forka-2026.pdf',
                'event_date' => '2026-10-26 15:00:00',
                'created_at' => '2026-10-20 16:00:00',
                'updated_at' => '2026-10-20 16:00:00',
                'excerpt' => 'Pertemuan penutup rangkaian Forum P&K 2026 yang digawangi HMS, HMJA, dan HME pada Senin, 26 Oktober 2026 sekaligus menghadirkan sesi Awarding Last Day bagi himpunan paling aktif dan kontributif.',
                'blocks' => [
                    $this->paragraph([
                        $this->text('DEPOK, BEM PNJ — ', ['bold' => true]),
                        $this->text('Rangkaian forum koordinasi dua bulanan Departemen Penalaran dan Keilmuan BEM PNJ mencapai puncaknya pada agenda FORKA 4 & Awarding Last Day yang dijadwalkan berlangsung pada Senin, 26 Oktober 2026. Pertemuan pamungkas ini berkolaborasi bersama tiga himpunan tuan rumah sekaligus, yakni Himpunan Mahasiswa Sipil (HMS), Himpunan Mahasiswa Jurusan Akuntansi (HMJA), dan Himpunan Mahasiswa Elektro (HME).'),
                    ]),
                    $this->heading('Refleksi Gerakan Keilmuan & Keberlanjutan Rekomendasi'),
                    $this->p('Sebagai penutup siklus diskusi sepanjang periode kepengurusan Kabinet Simpul Perubahan, FORKA 4 difokuskan pada evaluasi menyeluruh atas implementasi kesepakatan dari FORKA 1 hingga FORKA 3. Seluruh perwakilan Departemen Pendidikan dan Departemen Kewirausahaan dari 7 HMJ akan merangkum catatan rekomendasi strategis sebagai memori kelembagaan bagi kepengurusan periode berikutnya.'),
                    $this->bullet('Evaluasi Ekosistem Kompetisi & PKM/P2MW: ', 'Meninjau capaian partisipasi mahasiswa tiap jurusan pada program Belmawa serta tindak lanjut karya jebolan PENA 2026.'),
                    $this->bullet('Audit Distribusi Informasi & Database Prestasi: ', 'Memastikan alur komunikasi peluang beasiswa, lomba, dan pendataan prestasi mahasiswa tetap berjalan berkesinambungan menjelang akhir periode.'),
                    $this->bullet('Konsolidasi Kewirausahaan Ormawa: ', 'Berbagi evaluasi penerapan skema pendanaan kreatif dan kolaborasi lintas himpunan yang telah dijalankan selama satu tahun kepengurusan.'),
                    $this->image('/images/forka/forka-1-07.webp', 'Kebersamaan fungsionaris BEM PNJ dan perwakilan ketujuh HMJ dalam membangun solidaritas akademik IKM PNJ.'),
                    $this->heading('Sesi Apresiasi: Awarding Last Day FORKA 2026'),
                    $this->p('Berbeda dari sesi-sesi sebelumnya, pertemuan terakhir ini turut dimeriahkan dengan agenda Awarding Last Day sebagai bentuk penghargaan resmi dari BEM PNJ kepada HMJ serta delegasi pengurus yang paling konsisten hadir, kritis dalam diskusi FGD, dan proaktif berkolaborasi dalam program CERDAS maupun pendataan PRESTASI.'),
                    $this->p('Melalui empat seri pelaksanaan FORKA di tahun 2026, BEM PNJ berharap budaya komunikasi terbuka, inklusif, dan solutif antarorganisasi kemahasiswaan di Politeknik Negeri Jakarta terus terjaga demi kemajuan iklim intelektual kampus.'),
                ],
            ],
        ];

        DB::transaction(function () use ($publications, $author) {
            PostContent::query()->delete();
            Post::query()->delete();

            foreach ($publications as $item) {
                $blocks = $item['blocks'];
                $createdAt = $item['created_at'];
                $updatedAt = $item['updated_at'];
                unset($item['blocks'], $item['created_at'], $item['updated_at']);

                $contentJson = json_encode($blocks, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

                $post = new Post(array_merge($item, [
                    'created_by' => $author->id,
                ]));
                $post->created_at = $createdAt;
                $post->updated_at = $updatedAt;
                $post->save();

                PostContent::create([
                    'post_id' => $post->id,
                    'content' => $contentJson,
                ]);
            }
        });
    }
}
