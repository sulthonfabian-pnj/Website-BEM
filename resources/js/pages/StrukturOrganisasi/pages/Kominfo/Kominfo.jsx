import React from "react";

import logo from "../../../../assets/images/logo/kominfo.png";
import logoDeskre from "../../../../assets/images/logo/deskre.png";
import logoHumas from "../../../../assets/images/logo/humas.png";
import kobid from "../../../../assets/images/kominfo/kabid-kominfo.jpg";
import deptDeskre from "../../../../assets/images/kominfo/dept-deskre.jpg";
import deptHumas from "../../../../assets/images/kominfo/dept-humas.jpg";
import TemplateBidang from "../../../../components/TemplateBidang";

const Kominfo = () => {
  const dataKominfo = {
    id: "kominfo",
    namaBidang: "Bidang Komunikasi & Informasi",
    tahun: "BEM PNJ 2026",
    namaKabid: "Raihan Thoriq Ramadhan",
    prodiKabid: "TGP/D4 TICK/6C",
    tagline: "Branding Kreatif, Portal Informasi Terintegrasi",
    deskripsiUtama:
      "Menjadi episentrum sirkulasi informasi kemahasiswaan, pengelolaan citra (branding) BEM PNJ, serta menjalin kemitraan media komunikasi secara terarah.",
    logo: logo,
    fotoKabid: kobid,
    departemen: [
      {
        id: "media-kreatif",
        nama: "Departemen Desain Kreator",
        logo: logoDeskre,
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
        pengurus: {
          kadep: {
            nama: "Muhammad Harfan Ath-Thoriq",
            jabatan: "Kepala Departemen",
            prodi: "TGP/D4 TCG/4A",
          },
          bph: [
            { nama: "Khalda Khairunnisa Mulyana", jabatan: "BPH", prodi: "TGP/D4 TCG/4B" },
            { nama: "Jihan Nadhifah Harditya", jabatan: "BPH", prodi: "TGP/D4 DG/4A" },
            { nama: "Tari Mutiara Yughni", jabatan: "BPH", prodi: "TGP/D4 TCG/4B" },
            { nama: "Tsalis Muthia Kamila", jabatan: "BPH", prodi: "TGP/D4 TCG/4B" },
          ],
          staf: [
            { nama: "Shobiyatu Jamilah", jabatan: "Staf", prodi: "TGP/D4 TCG/2A" },
            { nama: "Dewi Tiarasari", jabatan: "Staf", prodi: "TIK/D4 TMD/2B" },
            { nama: "Ahmad Fathir Hanafi", jabatan: "Staf", prodi: "TGP/D4 TRCG/2B" },
            { nama: "Dhea Shabira Khoirunisa", jabatan: "Staf", prodi: "TE/D4 BM/2A" },
            { nama: "Rayhan Adi Saputra", jabatan: "Staf", prodi: "TIK/D4 TMD/2A" },
            { nama: "Muhammad Hamdani", jabatan: "Staf", prodi: "TIK/D4 TMJ/2C" },
          ],
        },
      },
      {
        id: "humas-informasi",
        nama: "Departemen Hubungan Masyarakat",
        logo: logoHumas,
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
        pengurus: {
          kadep: {
            nama: "Indira Putri Ayu Awaliah",
            jabatan: "Kepala Departemen",
            prodi: "TE/D4 BM/4B",
          },
          bph: [
            { nama: "Arini Salsabilla Wahyudi", jabatan: "BPH", prodi: "TIK/D4 TMJ/4A" },
            { nama: "Muhammad Arsa Syandana", jabatan: "BPH", prodi: "TS/D4 TPJJ/2" },
          ],
          staf: [
            { nama: "Bintang Permata Munggaran", jabatan: "Staf", prodi: "TIK/D4 TMD/2B" },
            { nama: "Misbah Bagaskara Purwanto", jabatan: "Staf", prodi: "TIK/D4 FSD/TICC2" },
            { nama: "Muhammad Rafif Mughni", jabatan: "Staf", prodi: "TIK/D4 TI/2B" },
            { nama: "Faris Nur Hauda", jabatan: "Staf", prodi: "TS/D4 KG/TKG3" },
          ],
        },
      },
    ],
  };

  return <TemplateBidang data={dataKominfo} />;
};

export default Kominfo;