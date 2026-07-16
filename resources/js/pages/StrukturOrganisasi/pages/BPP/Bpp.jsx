import React from "react";

import logo from "../../../../assets/images/logo/PP.png";
import kobid from "../../../../assets/images/pp/kabid-pp.jpg";
import deptPolkas from "../../../../assets/images/pp/dept-polkas.jpg";
import deptSosma from "../../../../assets/images/pp/dept-sosma.jpg";
import TemplateBidang from "../../../../components/TemplateBidang";

const Bpp = () => {
  const dataBpp = {
    id: "bpp",
    namaBidang: "Bidang Pergerakan & Pengabdian",
    tahun: "BEM PNJ 2026",
    tagline: "Aksi Nyata, Pengabdian Tanpa Batas",
    deskripsiUtama:
      "Mengkoordinasikan pergerakan mahasiswa dalam merespon isu strategis regional/nasional serta memelopori pengabdian masyarakat secara nyata di lingkungan IKM PNJ.",
    logo: logo,
    fotoKabid: kobid,
    departemen: [
      {
        id: "sospol",
        nama: "Departemen Politik, Kajian & Aksi Strategis (Polkastrag)",
        foto: deptPolkas,
        tugasFungsi: "Kajian Kebijakan, Edukasi Politik & Aksi Strategis",
        deskripsi:
          "Departemen yang bertanggung jawab penuh dalam menganalisis kebijakan kampus dan nasional, mengedukasi literasi politik mahasiswa, serta memformulasikan arah pergerakan aksi taktis BEM PNJ.",
        proker: {
          nama: "BORDER (Born to Build Integrity and Leadership)",
          deskripsi:
            "Program pembekalan integritas dan kepemimpinan bagi pengurus sosial-politik melalui bordercamp, kunjungan instansi kepemerintahan, dan kelas kajian intensif.",
          waktu: "Tentatif 2026",
        },
        agenda: [
          {
            nama: "Roadshow",
            deskripsi:
              "Wadah diskusi kritis kolaboratif berkeliling HMJ untuk membedah isu kampus hingga internasional guna mempertajam analisis mahasiswa.",
          },
          {
            nama: "Kajian Isu Strategis",
            deskripsi:
              "Penyusunan naskah kajian akademis, pengumpulan data, dan fakta yang dirilis secara tertulis untuk merespons dinamika isu publik.",
          },
          {
            nama: "Polkastrag Pedia",
            deskripsi:
              "Media edukasi politik dan literasi isu kenegaraan yang dikemas secara informatif dan menarik melalui infografis visual.",
          },
          {
            nama: "Satu Lantai",
            deskripsi:
              "Forum rapat koordinasi bulanan dan sinkronisasi arah pergerakan sosial-politik bersama divisi sospol HMJ se-PNJ.",
          },
        ],
      },
      {
        id: "sosma",
        nama: "Departemen Sosial Masyarakat",
        foto: deptSosma,
        tugasFungsi: "Aksi Sosial, Kemanusiaan & Pengabdian Masyarakat",
        deskripsi:
          "Departemen yang bergerak sebagai wadah pengabdian masyarakat, menyalurkan kepedulian sosial mahasiswa, merespons cepat aksi kemanusiaan/bencana, serta mengelola desa binaan.",
        proker: {
          nama: "PNJ Mengabdi",
          deskripsi:
            "Implementasi Tri Dharma Perguruan Tinggi berupa pengabdian langsung di desa binaan melalui edukasi sekolah, penyuluhan kesehatan, dan pemberdayaan ekonomi desa.",
          waktu: "Agustus 2026",
        },
        agenda: [
          {
            nama: "PEKA (Peduli Kesehatan Mental)",
            deskripsi:
              "Kanal curhat anonim, penyediaan layanan konseling gratis (PULIH) bekerjasama dengan psikolog, webinar, serta mading sudut tenang.",
          },
          {
            nama: "PNJ Peduli",
            deskripsi:
              "Penggalangan dana cepat tanggap bencana alam, penyaluran santunan duka cita, serta pembagian paket sembako (Dana Karsa).",
          },
          {
            nama: "Sosmagram",
            deskripsi:
              "Publikasi berkala mengenai info hari besar sosial, kampanye lingkungan hidup, kesehatan, dan edukasi kepedulian sosial.",
          },
        ],
      },
    ],
  };

  return <TemplateBidang data={dataBpp} />;
};

export default Bpp;
