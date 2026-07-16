import React from "react";

import logo from "../../../../assets/images/logo/RKM.png";
import kobid from "../../../../assets/images/rkm/kabid-rkm.jpg";
import deptSeniora from "../../../../assets/images/rkm/dept-seniora.jpg";
import deptKeroh from "../../../../assets/images/rkm/dept-kerohanian.jpg";
import TemplateBidang from "../../../../components/TemplateBidang";

const Rkm = () => {
  const dataRkm = {
    id: "rkm",
    namaBidang: "Bidang Ruang Kreasi Mahasiswa (BRKM)",
    tahun: "BEM PNJ 2026",
    tagline: "Ekspresikan Bakat, Satukan Jiwa, Kuatkan Iman",
    deskripsiUtama:
      "Mewadahi kreativitas, minat, dan bakat mahasiswa PNJ di bidang seni dan olahraga, serta membina ketakwaan spiritual dan kerohanian dalam harmoni kampus.",
    logo: logo,
    fotoKabid: kobid,
    departemen: [
      {
        id: "seni-olahraga",
        nama: "Departemen Seni & Olahraga",
        foto: deptSeniora,
        tugasFungsi: "Penyaluran Minat Bakat, Olahraga & Seni",
        deskripsi:
          "Departemen yang bertanggung jawab dalam mengidentifikasi, memfasilitasi, dan mengembangkan potensi non-akademik mahasiswa PNJ di bidang olahraga dan kesenian demi mendorong prestasi dan kebugaran.",
        proker: {
          nama: "Olimpiade Politeknik",
          deskripsi:
            "Ajang kompetisi seni dan olahraga tahunan antar jurusan se-PNJ (Futsal, Basket, Catur, Bulutangkis, E-sport, Tari Tradisional, Fotografi, Puisi, Vokal, Poster) untuk menjaring bakat dan mempererat tali silaturahmi.",
          waktu: "Oktober 2026",
        },
        agenda: [
          {
            nama: "Sapa Ormawa",
            deskripsi:
              "Temu HMJ MIKAT, pemantauan dan branding kegiatan UKM olahraga/seni, serta penganugerahan penghargaan UKM Teraktif.",
          },
          {
            nama: "POSERA (Postingan Seni & Olahraga)",
            deskripsi:
              "Edukasi hari penting dunia seni/olahraga serta kuis interaktif bulanan berhadiah sebagai media interaksi mahasiswa.",
          },
          {
            nama: "BEM MOTION",
            deskripsi:
              "Fun match olahraga santai (Badminton, Fun Run, dsb) khusus internal fungsionaris BEM PNJ untuk merawat kebugaran dan solidaritas.",
          },
        ],
      },
      {
        id: "kerohanian",
        nama: "Departemen Kerohanian",
        foto: deptKeroh,
        tugasFungsi: "Penguatan Spiritual, Keagamaan & Toleransi Kampus",
        deskripsi:
          "Departemen yang berfokus pada pembinaan ketakwaan spiritual, peningkatan moral keagamaan, serta pengawalan iklim toleransi lintas umat beragama di lingkungan IKM PNJ.",
        proker: null,
        agenda: [
          {
            nama: "Forum Kolaborasi Kerohanian PNJ",
            deskripsi:
              "Dialog, sharing perspektif, dan koordinasi berkala lintas organisasi kerohanian HMJ dan UKM keagamaan se-PNJ demi memperkuat toleransi.",
          },
          {
            nama: "Satu Asa",
            deskripsi:
              "Pencetakan dan penempelan poster ucapan selamat hari besar keagamaan di mading fisik kampus hasil kolaborasi dengan kerohanian HMJ.",
          },
          {
            nama: "Harmoni Iman",
            deskripsi:
              "Publikasi konten hari besar keagamaan di Instagram BEM PNJ yang mengupas esensi, sejarah, dan nilai-nilai keagamaan.",
          },
          {
            nama: "BERSINAR (BEM Bersih, Wangi, & Rapi)",
            deskripsi:
              "Pemeliharaan, pembersihan, dan pencucian rutin sarana ibadah (sajadah, mukena, dsb) di Sekretariat BEM PNJ.",
          },
        ],
      },
    ],
  };

  return <TemplateBidang data={dataRkm} />;
};

export default Rkm;
