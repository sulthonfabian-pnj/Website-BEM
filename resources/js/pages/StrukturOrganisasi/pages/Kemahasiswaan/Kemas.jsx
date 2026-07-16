import React from "react";

import logo from "../../../../assets/images/logo/Kemas.png";
import kobid from "../../../../assets/images/kemas/kabid-kemas.png";
import deptAdvok from "../../../../assets/images/kemas/dept-advok.png";
import deptPNK from "../../../../assets/images/kemas/dept-pnk.png";
import TemplateBidang from "../../../../components/TemplateBidang";

const Kemas = () => {
  const dataKemas = {
    id: "kemahasiswaan",
    namaBidang: "Bidang Kemahasiswaan",
    tahun: "BEM PNJ 2026",
    tagline: "Melayani dengan Empati, Membina dengan Keilmuan",
    deskripsiUtama:
      "Mewadahi aspirasi mahasiswa serta meningkatkan kesejahteraan dan pengembangan potensi akademik mahasiswa PNJ.",
    logo: logo,
    fotoKabid: kobid,
    departemen: [
      {
        id: "advokasi",
        nama: "Departemen Advokasi",
        foto: deptAdvok,
        tugasFungsi: "Pelayanan, Jaringan Aspirasi & Pendampingan UKT/Fasilitas",
        deskripsi:
          "Departemen yang berfokus pada advokasi hak-hak mahasiswa dan pelayanan aspirasi. Menjadi jembatan komunikasi utama antara mahasiswa dengan birokrasi kampus untuk penyelesaian kendala akademik, UKT, dan fasilitas.",
        proker: null,
        agenda: [
          {
            nama: "Dialog Direktur",
            deskripsi:
              "Menyampaikan secara langsung aspirasi, keluhan, dan keresahan mahasiswa PNJ kepada jajaran direksi/pimpinan struktural kampus dalam forum dialog terbuka dan solutif.",
          },
          {
            nama: "Advokasi Care",
            deskripsi:
              "Forum musyawarah (RUMUS) dan sosialisasi kebijakan (PREDIKSI) bersama HMJ untuk menyelaraskan isu advokasi di tingkat jurusan.",
          },
          {
            nama: "Advocenter",
            deskripsi:
              "Pusat informasi akademik/fasilitas (KANVAS), panduan birokrasi (SELANGKAH), dan wadah aspirasi (RUAS) melalui WhatsApp bisnis dan media sosial.",
          },
        ],
      },
      {
        id: "penalaran",
        nama: "Departemen Penalaran & Keilmuan",
        foto: deptPNK,
        tugasFungsi: "Pengembangan Riset, Literasi, Akademik & Website",
        deskripsi:
          "Departemen yang berfokus pada peningkatan iklim akademik, keilmuan, riset mahasiswa, penyebaran info beasiswa/kompetisi, serta pengelolaan infrastruktur digital website BEM PNJ.",
        proker: {
          nama: "PENA (Pekan Edukasi dan Penalaran)",
          deskripsi:
            "Kompetisi ilmiah tingkat nasional (Karya Tulis Ilmiah, Essay, Infografis, Business Plan) bagi pelajar dan mahasiswa, disusul Seminar Nasional sebagai acara puncak.",
          waktu: "September 2026",
        },
        agenda: [
          {
            nama: "FORKA (Forum P&K)",
            deskripsi:
              "Forum sharing, hearing, dan penyusunan solusi bersama HMJ se-PNJ mengenai isu pendidikan, akademik, dan wirausaha mahasiswa.",
          },
          {
            nama: "CERDAS (Cerita Edukasi dan Sains)",
            deskripsi:
              "Publikasi video reels pengetahuan praktis kolaborasi dengan HMJ serta info hari penting dunia sains untuk menumbuhkan minat literasi.",
          },
          {
            nama: "PRESTASI (Pusat Info & Apresiasi)",
            deskripsi:
              "Penyebaran info lomba, beasiswa, lowongan magang/kerja, serta pendataan dan postingan apresiasi mahasiswa berprestasi secara berkala.",
          },
          {
            nama: "SIGAP PNJ",
            deskripsi:
              "Pengembangan, pembaruan konten, dan pengelolaan teknis website resmi BEM PNJ 2026 sebagai pusat gaerbang akses publik terpadu.",
          },
        ],
      },
    ],
  };

  return <TemplateBidang data={dataKemas} />;
};

export default Kemas;
