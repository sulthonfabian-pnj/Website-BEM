const makeContent = (title, desc) => JSON.stringify([
  {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: `${desc} Artikel ini menyajikan ulasan lengkap mengenai jalannya agenda tersebut, tantangan yang dihadapi, serta rencana tindak lanjut dari BEM PNJ.`
      }
    ]
  },
  {
    type: "heading",
    props: { level: 2 },
    content: [
      {
        type: "text",
        text: `Latar Belakang & Tujuan: ${title}`
      }
    ]
  },
  {
    type: "paragraph",
    content: [
      {
        type: "text",
        text: "Melalui program kerja ini, Badan Eksekutif Mahasiswa Politeknik Negeri Jakarta berkomitmen untuk terus mengawal aspirasi mahasiswa, meningkatkan kesejahteraan civitas akademika, dan memberikan kontribusi nyata bagi masyarakat luar. Keterlibatan aktif dari seluruh elemen IKM sangat kami harapkan untuk menyukseskan setiap gerakan."
      }
    ]
  }
]);

export const mockPosts = [
  {
    id: "mock-1",
    title: "BEM PNJ Luncurkan Rubrik Kajian Bulanan Terbaru",
    slug: "bem-pnj-luncurkan-rubrik-kajian-bulanan-terbaru",
    category: "Orasi",
    thumbnail: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=60&w=600",
    creator_name: "Biro Kominfo",
    created_at: "2026-06-25T10:00:00.000Z",
    short_description: "Biro Komunikasi dan Informasi BEM PNJ meluncurkan rubrik kajian bulanan terpadu untuk menyajikan analisis mendalam terkait isu-isu sosial, politik, dan kebijakan kampus terhangat secara berkala demi meningkatkan daya kritis mahasiswa.",
    excerpt: "Biro Komunikasi dan Informasi BEM PNJ meluncurkan rubrik kajian bulanan terpadu untuk menyajikan analisis mendalam terkait isu-isu sosial, politik, dan kebijakan kampus terhangat secara berkala demi meningkatkan daya kritis mahasiswa.",
    content: makeContent("Peluncuran Kajian Bulanan", "Biro Komunikasi dan Informasi BEM PNJ meluncurkan rubrik kajian bulanan terpadu untuk menyajikan analisis mendalam terkait isu-isu sosial, politik, dan kebijakan kampus terhangat secara berkala demi meningkatkan daya kritis mahasiswa.")
  },
  {
    id: "mock-2",
    title: "Pelepasan Delegasi Mahasiswa PNJ ke Ajang Internasional",
    slug: "pelepasan-delegasi-mahasiswa-pnj-ke-ajang-internasional",
    category: "News",
    thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Hubungan Mahasiswa",
    created_at: "2026-06-22T08:30:00.000Z",
    short_description: "BEM PNJ and jajaran direktorat melepas secara resmi delegasi mahasiswa terbaik Politeknik Negeri Jakarta yang akan bertanding di ajang forum kepemudaan internasional di Singapura sebagai wujud nyata dukungan prestasi mahasiswa.",
    excerpt: "BEM PNJ and jajaran direktorat melepas secara resmi delegasi mahasiswa terbaik Politeknik Negeri Jakarta yang akan bertanding di ajang forum kepemudaan internasional di Singapura sebagai wujud nyata dukungan prestasi mahasiswa.",
    content: makeContent("Delegasi Internasional PNJ", "BEM PNJ and jajaran direktorat melepas secara resmi delegasi mahasiswa terbaik Politeknik Negeri Jakarta yang akan bertanding di ajang forum kepemudaan internasional di Singapura sebagai wujud nyata dukungan prestasi mahasiswa.")
  },
  {
    id: "mock-3",
    title: "Sosialisasi Beasiswa PNJ dan Pendampingan Berkas",
    slug: "sosialisasi-beasiswa-pnj-dan-pendampingan-berkas",
    category: "Events",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Advokasi",
    created_at: "2026-06-20T14:00:00.000Z",
    short_description: "Departemen Advokasi menyelenggarakan sosialisasi interaktif terkait skema beasiswa internal dan eksternal di lingkungan PNJ, dilengkapi sesi klinik pendampingan pengisian berkas agar mempermudah pengajuan syarat administrasi mahasiswa.",
    excerpt: "Departemen Advokasi menyelenggarakan sosialisasi interaktif terkait skema beasiswa internal dan eksternal di lingkungan PNJ, dilengkapi sesi klinik pendampingan pengisian berkas agar mempermudah pengajuan syarat administrasi mahasiswa.",
    content: makeContent("Sosialisasi Beasiswa", "Departemen Advokasi menyelenggarakan sosialisasi interaktif terkait skema beasiswa internal dan eksternal di lingkungan PNJ, dilengkapi sesi klinik pendampingan pengisian berkas agar mempermudah pengajuan syarat administrasi mahasiswa.")
  },
  {
    id: "mock-4",
    title: "Aksi Bersih Pantai & Edukasi Pilah Sampah",
    slug: "aksi-bersih-pantai-dan-edukasi-pilah-sampah",
    category: "News",
    thumbnail: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Sosial Masyarakat",
    created_at: "2026-06-18T09:00:00.000Z",
    short_description: "Kolaborasi aksi nyata kepedulian lingkungan bersama IKM Politeknik Negeri Jakarta berupa bersih-bersih pantai serta kampanye pemilahan sampah organik dan anorganik kepada masyarakat pesisir guna melestarikan ekosistem kelautan.",
    excerpt: "Kolaborasi aksi nyata kepedulian lingkungan bersama IKM Politeknik Negeri Jakarta berupa bersih-bersih pantai serta kampanye pemilahan sampah organik dan anorganik kepada masyarakat pesisir guna melestarikan ekosistem kelautan.",
    content: makeContent("Aksi Bersih Pantai", "Kolaborasi aksi nyata kepedulian lingkungan bersama IKM Politeknik Negeri Jakarta berupa bersih-bersih pantai serta kampanye pemilahan sampah organik dan anorganik kepada masyarakat pesisir guna melestarikan ekosistem kelautan.")
  },
  {
    id: "mock-5",
    title: "Kajian Evaluasi Semester Genap Kampus PNJ",
    slug: "kajian-evaluasi-semester-genap-kampus-pnj",
    category: "Orasi",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Pergerakan",
    created_at: "2026-06-15T09:00:00.000Z",
    short_description: "Departemen Pergerakan mempublikasikan hasil kajian komprehensif jajak pendapat mahasiswa mengenai fasilitas kelas, efektivitas perkuliahan hibrida, serta tingkat pelayanan birokrasi kampus PNJ sebagai bahan evaluasi triwulan.",
    excerpt: "Departemen Pergerakan mempublikasikan hasil kajian komprehensif jajak pendapat mahasiswa mengenai fasilitas kelas, efektivitas perkuliahan hibrida, serta tingkat pelayanan birokrasi kampus PNJ sebagai bahan evaluasi triwulan.",
    content: makeContent("Evaluasi Akademik PNJ", "Departemen Pergerakan mempublikasikan hasil kajian komprehensif jajak pendapat mahasiswa mengenai fasilitas kelas, efektivitas perkuliahan hibrida, serta tingkat pelayanan birokrasi kampus PNJ sebagai bahan evaluasi triwulan.")
  },
  {
    id: "mock-6",
    title: "Lomba Karya Tulis Ilmiah Nasional PNJ 2026",
    slug: "lomba-karya-tulis-ilmiah-nasional-pnj-2026",
    category: "Events",
    thumbnail: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Penalaran & Keilmuan",
    created_at: "2026-06-12T13:00:00.000Z",
    short_description: "Pendaftaran kompetisi nasional penulisan karya ilmiah mahasiswa resmi dibuka dengan fokus pengembangan energi terbarukan, inovasi teknologi terapan, serta digitalisasi ekonomi kreatif guna menghadapi tantangan global.",
    excerpt: "Pendaftaran kompetisi nasional penulisan karya ilmiah mahasiswa resmi dibuka dengan fokus pengembangan energi terbarukan, inovasi teknologi terapan, serta digitalisasi ekonomi kreatif guna menghadapi tantangan global.",
    content: makeContent("LKTI Nasional PNJ", "Pendaftaran kompetisi nasional penulisan karya ilmiah mahasiswa resmi dibuka dengan fokus pengembangan energi terbarukan, inovasi teknologi terapan, serta digitalisasi ekonomi kreatif guna menghadapi tantangan global.")
  },
  {
    id: "mock-7",
    title: "BEM PNJ Salurkan Donasi Bencana Gunung Kelud",
    slug: "bem-pnj-salurkan-donasi-bencana-gunung-kelud",
    category: "News",
    thumbnail: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Sosial Masyarakat",
    created_at: "2026-06-10T08:00:00.000Z",
    short_description: "Melalui aksi kepedulian sosial, Departemen Sosial Masyarakat berhasil menyalurkan dana bantuan kemanusiaan serta paket logistik primer langsung ke posko utama pengungsian bencana alam untuk meringankan beban para korban terdampak.",
    excerpt: "Melalui aksi kepedulian sosial, Departemen Sosial Masyarakat berhasil menyalurkan dana bantuan kemanusiaan serta paket logistik primer langsung ke posko utama pengungsian bencana alam untuk meringankan beban para korban terdampak.",
    content: makeContent("Penyaluran Bantuan Bencana", "Melalui aksi kepedulian sosial, Departemen Sosial Masyarakat berhasil menyalurkan dana bantuan kemanusiaan serta paket logistik primer langsung ke posko utama pengungsian bencana alam untuk meringankan beban para korban terdampak.")
  },
  {
    id: "mock-8",
    title: "Pekan Olahraga Mahasiswa PNJ Resmi Dimulai",
    slug: "pekan-olahraga-mahasiswa-pnj-resmi-dimulai",
    category: "News",
    thumbnail: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Seni & Olahraga",
    created_at: "2026-06-08T10:00:00.000Z",
    short_description: "Upacara pembukaan Pekan Olahraga Mahasiswa (POM) PNJ berlangsung meriah, mempertandingkan cabang futsal, basket, bulu tangkis, dan catur guna menumbuhkan rasa persaudaraan dan sportivitas tinggi antar mahasiswa lintas jurusan.",
    excerpt: "Upacara pembukaan Pekan Olahraga Mahasiswa (POM) PNJ berlangsung meriah, mempertandingkan cabang futsal, basket, bulu tangkis, dan catur guna menumbuhkan rasa persaudaraan dan sportivitas tinggi antar mahasiswa lintas jurusan.",
    content: makeContent("Opening POM PNJ 2026", "Upacara pembukaan Pekan Olahraga Mahasiswa (POM) PNJ berlangsung meriah, mempertandingkan cabang futsal, basket, bulu tangkis, dan catur guna menumbuhkan rasa persaudaraan dan sportivitas tinggi antar mahasiswa lintas jurusan.")
  },
  {
    id: "mock-9",
    title: "Kajian Omnibus Law & Sektor Pendidikan Tinggi",
    slug: "kajian-omnibus-law-dan-sektor-pendidikan-tinggi",
    category: "Orasi",
    thumbnail: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Politik Kajian Aksi",
    created_at: "2026-06-05T15:00:00.000Z",
    short_description: "Kajian akademis mendalam yang mengulas pasal-pasal krusial di undang-undang omnibus law cipta kerja serta implikasi jangka panjangnya terhadap otonomi kampus, komersialisasi riset, dan sistem ketenagakerjaan lulusan baru.",
    excerpt: "Kajian akademis mendalam yang mengulas pasal-pasal krusial di undang-undang omnibus law cipta kerja serta implikasi jangka panjangnya terhadap otonomi kampus, komersialisasi riset, dan sistem ketenagakerjaan lulusan baru.",
    content: makeContent("Omnibus Law & Kampus", "Kajian akademis mendalam yang mengulas pasal-pasal krusial di undang-undang omnibus law cipta kerja serta implikasi jangka panjangnya terhadap otonomi kampus, komersialisasi riset, dan sistem ketenagakerjaan lulusan baru.")
  },
  {
    id: "mock-10",
    title: "Rapat Koordinasi Akbar Organisasi Kemahasiswaan",
    slug: "rapat-koordinasi-akbar-organisasi-kemahasiswaan",
    category: "News",
    thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=60&w=600",
    creator_name: "Sekretaris Umum",
    created_at: "2026-06-01T11:00:00.000Z",
    short_description: "BEM PNJ mengundang seluruh perwakilan DPM, HMJ, dan Unit Kegiatan Mahasiswa (UKM) dalam rapat koordinasi penyelarasan kalender akademik kampus guna memaksimalkan partisipasi serta menghindari tumpang tindih jadwal agenda.",
    excerpt: "BEM PNJ mengundang seluruh perwakilan DPM, HMJ, dan Unit Kegiatan Mahasiswa (UKM) dalam rapat koordinasi penyelarasan kalender akademik kampus guna memaksimalkan partisipasi serta menghindari tumpang tindih jadwal agenda.",
    content: makeContent("Rapat Koordinasi Akbar", "BEM PNJ mengundang seluruh perwakilan DPM, HMJ, dan Unit Kegiatan Mahasiswa (UKM) dalam rapat koordinasi penyelarasan kalender akademik kampus guna memaksimalkan partisipasi serta menghindari tumpang tindih jadwal agenda.")
  },
  {
    id: "mock-11",
    title: "Diskusi Panel Nasional: Menakar Masa Depan Industri Kreatif",
    slug: "diskusi-panel-nasional-menakar-masa-depan-industri-kreatif",
    category: "Orasi",
    thumbnail: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Hubungan Luar",
    created_at: "2026-05-28T09:00:00.000Z",
    short_description: "BEM PNJ mengundang praktisi industri kreatif terkemuka untuk berdiskusi interaktif bersama mahasiswa mengenai masa depan profesi digital, tantangan kecerdasan buatan, serta prospek kerja lulusan vokasi pasca-pandemi.",
    excerpt: "BEM PNJ mengundang praktisi industri kreatif terkemuka untuk berdiskusi interaktif bersama mahasiswa mengenai masa depan profesi digital, tantangan kecerdasan buatan, serta prospek kerja lulusan vokasi pasca-pandemi.",
    content: makeContent("Diskusi Panel Kreatif", "BEM PNJ mengundang praktisi industri kreatif terkemuka untuk berdiskusi interaktif bersama mahasiswa mengenai masa depan profesi digital, tantangan kecerdasan buatan, serta prospek kerja lulusan vokasi pasca-pandemi.")
  },
  {
    id: "mock-12",
    title: "Workshop Kewirausahaan Mahasiswa PNJ: Memulai Start-Up Kreatif",
    slug: "workshop-kewirausahaan-mahasiswa-pnj-memulai-start-up-kreatif",
    category: "Events",
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Kewirausahaan",
    created_at: "2026-05-25T14:00:00.000Z",
    short_description: "Workshop praktis menghadirkan CEO start-up lokal untuk membekali mahasiswa keterampilan perancangan ide bisnis dasar, pemetaan segmen pasar, hingga pembuatan slide pitch deck kreatif untuk mencari permodalan tahap awal.",
    excerpt: "Workshop praktis menghadirkan CEO start-up lokal untuk membekali mahasiswa keterampilan perancangan ide bisnis dasar, pemetaan segmen pasar, hingga pembuatan slide pitch deck kreatif untuk mencari permodalan tahap awal.",
    content: makeContent("Workshop Start-Up Kreatif", "Workshop praktis menghadirkan CEO start-up lokal untuk membekali mahasiswa keterampilan perancangan ide bisnis dasar, pemetaan segmen pasar, hingga pembuatan slide pitch deck kreatif untuk mencari permodalan tahap awal.")
  },
  {
    id: "mock-13",
    title: "BEM PNJ Resmikan Taman Baca Masyarakat di Desa Binaan",
    slug: "bem-pnj-resmikan-taman-baca-masyarakat-di-desa-binaan",
    category: "News",
    thumbnail: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Sosial Masyarakat",
    created_at: "2026-05-22T10:00:00.000Z",
    short_description: "Departemen Sosial Masyarakat meresmikan taman baca baru dan menyalurkan donasi ribuan buku pelajaran untuk anak-anak sekolah dasar di wilayah desa binaan BEM PNJ guna merangsang minat baca anak sejak usia dini.",
    excerpt: "Departemen Sosial Masyarakat meresmikan taman baca baru dan menyalurkan donasi ribuan buku pelajaran untuk anak-anak sekolah dasar di wilayah desa binaan BEM PNJ guna merangsang minat baca anak sejak usia dini.",
    content: makeContent("Peresmian Taman Baca", "Departemen Sosial Masyarakat meresmikan taman baca baru dan menyalurkan donasi ribuan buku pelajaran untuk anak-anak sekolah dasar di wilayah desa binaan BEM PNJ guna merangsang minat baca anak sejak usia dini.")
  },
  {
    id: "mock-14",
    title: "Kajian Analisis Anggaran Belanja UKT Kampus PNJ 2026",
    slug: "kajian-analisis-anggaran-belanja-ukt-kampus-pnj-2026",
    category: "Orasi",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=60&w=600",
    creator_name: "Dept. Advokasi & Kebijakan",
    created_at: "2026-05-18T09:00:00.000Z",
    short_description: "Melalui tim riset internal, Departemen Advokasi merilis kajian kritis mengenai tuntutan transparansi alokasi belanja dana UKT mahasiswa untuk perbaikan sarana laboratorium teknik dan fasilitas utama pendukung kegiatan perkuliahan.",
    excerpt: "Melalui tim riset internal, Departemen Advokasi merilis kajian kritis mengenai tuntutan transparansi alokasi belanja dana UKT mahasiswa untuk perbaikan sarana laboratorium teknik dan fasilitas utama pendukung kegiatan perkuliahan.",
    content: makeContent("Kajian Anggaran UKT", "Melalui tim riset internal, Departemen Advokasi merilis kajian kritis mengenai tuntutan transparansi alokasi belanja dana UKT mahasiswa untuk perbaikan sarana laboratorium teknik dan fasilitas utama pendukung kegiatan perkuliahan.")
  },
  {
    id: "mock-15",
    title: "Puncak Perayaan Dies Natalis Politeknik Negeri Jakarta",
    slug: "puncak-perayaan-dies-natalis-politeknik-negeri-jakarta",
    category: "News",
    thumbnail: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=60&w=600",
    creator_name: "Biro Humas",
    created_at: "2026-05-15T19:00:00.000Z",
    short_description: "Perayaan puncak Dies Natalis PNJ berlangsung megah di aula utama, dimeriahkan oleh pentas seni budaya mahasiswa, peluncuran inkubator bisnis riset, serta penyerahan piagam penghargaan bergengsi bagi dosen dan alumni berprestasi global.",
    excerpt: "Perayaan puncak Dies Natalis PNJ berlangsung megah di aula utama, dimeriahkan oleh pentas seni budaya mahasiswa, peluncuran inkubator bisnis riset, serta penyerahan piagam penghargaan bergengsi bagi dosen dan alumni berprestasi global.",
    content: makeContent("Dies Natalis PNJ 44", "Perayaan puncak Dies Natalis PNJ berlangsung megah di aula utama, dimeriahkan oleh pentas seni budaya mahasiswa, peluncuran inkubator bisnis riset, serta penyerahan piagam penghargaan bergengsi bagi dosen dan alumni berprestasi global.")
  }
];
