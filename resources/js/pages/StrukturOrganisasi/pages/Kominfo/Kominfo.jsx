import React from "react";

import logo from "../../../../assets/images/logo/kominfo.png";
import kobid from "../../../../assets/images/kominfo/kabid-kominfo.jpg";
import deptDeskre from "../../../../assets/images/kominfo/dept-deskre.jpg";
import deptHumas from "../../../../assets/images/kominfo/dept-humas.jpg";
import TemplateBidang from "../../../../components/TemplateBidang";

const Kominfo = () => {
  const dataKominfo = {
    id: "kominfo",
    namaBidang: "Bidang Komunikasi & Informasi",
    tahun: "BEM PNJ 2026",
    tagline: "Branding Kreatif, Portal Informasi Terintegrasi",
    deskripsiUtama:
      "Menjadi episentrum sirkulasi informasi kemahasiswaan, pengelolaan citra (branding) BEM PNJ, serta menjalin kemitraan media komunikasi secara terarah.",
    logo: logo,
    fotoKabid: kobid,
    departemen: [
      {
        id: "media-kreatif",
        nama: "Departemen Desain Kreator",
        foto: deptDeskre,
        tugasFungsi: "Branding, Desain Grafis & Produksi Multimedia",
        deskripsi:
          "Departemen yang bertanggung jawab penuh dalam perancangan standar identitas visual (branding) kabinet BEM PNJ, pengelolaan media sosial, serta dokumentasi estetis dan sinematik seluruh kegiatan organisasi.",
        proker: null,
        agenda: [
          {
            nama: "BEM Identity & Documentation (BEM-ID)",
            deskripsi:
              "Merancang identitas visual kabinet (Grand Launching), menyusun Laporan 100 Hari Kerja, memproduksi Video Profile kabinet, serta mendokumentasikan pencapaian akhir periode (Closing Kabinet) secara transparan.",
          },
          {
            nama: "Daily Motivasi Mahasiswa (DM-PNJ)",
            deskripsi:
              "Pemberian dukungan moral bagi mahasiswa PNJ melalui konten kutipan motivatif di media sosial serta pengembangan mading kampus interaktif berbasis sticky notes.",
          },
          {
            nama: "Sistem Informasi Mahasiswa (SIM-PNJ)",
            deskripsi:
              "Penyediaan sarana pusat informasi visual yang orisinal mengenai profil jurusan, fasilitas kampus, dan sarana prasarana di Politeknik Negeri Jakarta.",
          },
        ],
      },
      {
        id: "humas-informasi",
        nama: "Departemen Hubungan Masyarakat",
        foto: deptHumas,
        tugasFungsi: "Media Relations, Jaringan Kampus & Kemitraan Strategis",
        deskripsi:
          "Departemen yang bertugas membangun citra positif organisasi, menjalin silaturahmi dengan Himpunan Mahasiswa Jurusan (HMJ) se-PNJ, serta mengelola publikasi media partner dan pers rilis resmi BEM PNJ.",
        proker: null,
        agenda: [
          {
            nama: "Forum Komunikasi Jurusan (FKJ)",
            deskripsi:
              "Forum koordinasi rutin antara BEM dan seluruh HMJ se-PNJ untuk pertukaran timeline kegiatan, penyelarasan program kerja, dan evaluasi sinergi organisasi kemahasiswaan.",
          },
          {
            nama: "SERASA (Seribu Satu Cerita Mahasiswa)",
            deskripsi:
              "Program podcast interaktif BEM PNJ yang mengupas inspirasi mahasiswa berprestasi, kisah alumni (KSATRIA), ormawa (O-Talks), dan cerita curahan mahasiswa (CEMAS).",
          },
          {
            nama: "BOTG (BEM On The Go)",
            deskripsi:
              "Publikasi konten interaktif, infografis, dan video informatif yang menyajikan fakta unik serta berita terpercaya seputar kehidupan kampus PNJ.",
          },
          {
            nama: "Media Partner",
            deskripsi:
              "Penyediaan wadah kemitraan publikasi kegiatan bagi Ormawa internal PNJ maupun pihak eksternal melalui kanal komunikasi resmi BEM PNJ.",
          },
        ],
      },
    ],
  };

  return <TemplateBidang data={dataKominfo} />;
};

export default Kominfo;
