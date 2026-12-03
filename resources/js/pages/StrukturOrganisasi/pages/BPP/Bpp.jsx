import React from "react";

import logo from "../../../../assets/images/logo/PP.png";
import logoPolkas from "../../../../assets/images/logo/Polkas.png";
import logoSosma from "../../../../assets/images/logo/Sosma.png";
import kobid from "../../../../assets/images/pp/kabid-pp.jpg";
import deptPolkas from "../../../../assets/images/pp/dept-polkas.jpg";
import deptSosma from "../../../../assets/images/pp/dept-sosma.jpg";
import TemplateBidang from "../../../../components/TemplateBidang";

const Bpp = () => {
  const dataBpp = {
    id: "bpp",
    namaBidang: "Bidang Pergerakan & Pengabdian",
    tahun: "BEM PNJ 2026",
    namaKabid: "Resoe Radiate Mont Mahendra",
    prodiKabid: "TM/D4 TRPAB/6B",
    tagline: "Aksi Nyata, Pengabdian Tanpa Batas",
    deskripsiUtama:
      "Mengkoordinasikan pergerakan mahasiswa dalam merespon isu strategis regional/nasional serta memelopori pengabdian masyarakat secara nyata di lingkungan IKM PNJ.",
    logo: logo,
    fotoKabid: kobid,
    departemen: [
      {
        id: "sospol",
        nama: "Departemen Politik, Kajian & Aksi Strategis (Polkastrag)",
        logo: logoPolkas,
        foto: deptPolkas,
        tugasFungsi: "Kajian Kebijakan, Edukasi Politik & Aksi Strategis",
        deskripsi:
          "Departemen yang bertanggung jawab penuh dalam menganalisis kebijakan kampus dan nasional, mengedukasi literasi politik mahasiswa, serta memformulasikan arah pergerakan aksi taktis BEM PNJ.",
        proker: {
          nama: "BORDER (Born to Build Integrity and Leadership)",
          deskripsi:
            "Program pembekalan integritas dan kepemimpinan bagi pengurus sosial-politik melalui bordercamp, kunjungan instansi kepemerintahan, dan kelas kajian intensif.",
          waktu: "Juli – Oktober 2026",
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
        pengurus: {
          kadep: {
            nama: "Izharul Atma Nugraha",
            jabatan: "Kepala Departemen",
            prodi: "TE/D4 IKI/6A",
          },
          bph: [
            { nama: "Aisyah Aliatunnisa", jabatan: "BPH", prodi: "AN/D4 MICE" },
            { nama: "Efelin Marla Fitria", jabatan: "BPH", prodi: "AN/D4 BISPRO" },
            { nama: "Muhammad Akbar Rofidin", jabatan: "BPH", prodi: "TIK/D4 TI/4B" },
            { nama: "Zaskia Fasa Aprilia", jabatan: "BPH", prodi: "AN/D4 ABT/4D" },
          ],
          staf: [
            { nama: "Ananda Raya Maulana Ichsan", jabatan: "Staf", prodi: "TS/D4 TPJJ" },
            { nama: "Galih Abhyasa", jabatan: "Staf", prodi: "TS/D4 TPJJ" },
            { nama: "Luthfan Salif Priyanto", jabatan: "Staf", prodi: "TM/D4 TRPE/2A" },
            { nama: "Muhamad Al Farrel", jabatan: "Staf", prodi: "TGP/D4 TRCG/2B" },
            { nama: "Naufal Akram Ziyadi", jabatan: "Staf", prodi: "TIK/D4 TMJ/2A" },
          ],
        },
      },
      {
        id: "sosma",
        nama: "Departemen Sosial Masyarakat",
        logo: logoSosma,
        foto: deptSosma,
        tugasFungsi: "Aksi Sosial, Kemanusiaan & Pengabdian Masyarakat",
        deskripsi:
          "Departemen yang bergerak sebagai wadah pengabdian masyarakat, menyalurkan kepedulian sosial mahasiswa, merespons cepat aksi kemanusiaan/bencana, serta mengelola desa binaan.",
        proker: {
          nama: "PNJ Mengabdi",
          deskripsi:
            "Implementasi Tri Dharma Perguruan Tinggi berupa pengabdian langsung di desa binaan melalui edukasi sekolah, penyuluhan kesehatan, dan pemberdayaan ekonomi desa.",
          waktu: "2 – 12 Agustus 2026",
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
        pengurus: {
          kadep: {
            nama: "Djenar Maeysha Ayu",
            jabatan: "Kepala Departemen",
            prodi: "TS/D3 KS/4A",
          },
          bph: [
            { nama: "Nayla Nadia Putri", jabatan: "BPH", prodi: "AK/D4 MK/4A" },
            { nama: "Beryl Ghanim Setiyoko", jabatan: "BPH", prodi: "TE/D4 IKI/4B" },
            { nama: "Siti Nur Rohmah", jabatan: "BPH", prodi: "TIK/D4 TMJ/4A" },
            { nama: "Hibat Rachmadian Zharifmuzzaki", jabatan: "BPH", prodi: "TM/D4 TRPE/4A" },
          ],
          staf: [
            { nama: "Marsha Indri Andiani", jabatan: "Staf", prodi: "AK/D4 BKT/2B" },
            { nama: "Tri Endra Azaria", jabatan: "Staf", prodi: "TS/D3 KS/2A" },
            { nama: "Dimas Rizky Pratama", jabatan: "Staf", prodi: "TM/D3 TM/2A" },
            { nama: "Zulaikha Mutia Wijaya", jabatan: "Staf", prodi: "AK/D3 BK/2A" },
            { nama: "Intan Claresta", jabatan: "Staf", prodi: "AN/D4 ABT/2B" },
            { nama: "Zaskia Balqis Aulia", jabatan: "Staf", prodi: "TGP/D3 PB/2D" },
          ],
        },
      },
    ],
  };

  return <TemplateBidang data={dataBpp} />;
};

export default Bpp;