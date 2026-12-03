import React from "react";

import logo from "../../../../assets/images/logo/Kemas.png";
import logoAdvok from "../../../../assets/images/logo/Advok.png";
import logoPnk from "../../../../assets/images/logo/PNK.png";
import kobid from "../../../../assets/images/kemas/kabid-kemas.png";
import deptAdvok from "../../../../assets/images/kemas/dept-advok.png";
import deptPNK from "../../../../assets/images/kemas/dept-pnk.png";
import TemplateBidang from "../../../../components/TemplateBidang";

const Kemas = () => {
  const dataKemas = {
    id: "kemahasiswaan",
    namaBidang: "Bidang Kemahasiswaan",
    tahun: "BEM PNJ 2026",
    namaKabid: "Ainun Mardiyyah",
    prodiKabid: "AK/D3 AK/6A",
    tagline: "Melayani dengan Empati, Membina dengan Keilmuan",
    deskripsiUtama:
      "Mewadahi aspirasi mahasiswa serta meningkatkan kesejahteraan dan pengembangan potensi akademik mahasiswa PNJ.",
    logo: logo,
    fotoKabid: kobid,
    departemen: [
      {
        id: "advokasi",
        nama: "Departemen Advokasi",
        logo: logoAdvok,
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
        pengurus: {
          kadep: {
            nama: "Abi Khairul Kurniawan",
            jabatan: "Kepala Departemen",
            prodi: "TIK/D4 TMJ/4B",
          },
          bph: [
            { nama: "Nasywa Maylani Kautsar", jabatan: "BPH", prodi: "AK/D3 AK/4A" },
            { nama: "Rafi Adikara", jabatan: "BPH", prodi: "AK/D4 BKT/4A" },
            { nama: "Fatihah Prisari Sahajati", jabatan: "BPH", prodi: "AK/D3 AK/4A" },
          ],
          staf: [
            { nama: "Nabila Cahya Ramadhani", jabatan: "Staf", prodi: "TS/D3 KG/2B" },
            { nama: "Fairuzahlam Qolbiah", jabatan: "Staf", prodi: "TIK/D4 TMJ/2C" },
            { nama: "Mohammad Ramzy Reza Erlangga", jabatan: "Staf", prodi: "AN/D4 ABT/2B" },
            { nama: "Kalysha Audia Putri", jabatan: "Staf", prodi: "AN/D4 ABT/2B" },
            { nama: "Meutia Maulidini", jabatan: "Staf", prodi: "AN/D3 AB/2A" },
          ],
        },
      },
      {
        id: "penalaran",
        nama: "Departemen Penalaran & Keilmuan",
        logo: logoPnk,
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
              "Pengembangan, pembaruan konten, dan pengelolaan teknis website resmi BEM PNJ 2026 sebagai pusat gerbang akses publik terpadu.",
          },
        ],
        pengurus: {
          kadep: {
            nama: "Sulthon Fabian",
            jabatan: "Kepala Departemen",
            prodi: "TIK/D4 TI/4B",
          },
          bph: [
            { nama: "Ananda Nur Firdausi", jabatan: "BPH", prodi: "TM/D4 TRPE/4A" },
            { nama: "Arif Fadillah Wicaksono", jabatan: "BPH", prodi: "TIK/D4 TI/4A" },
            { nama: "Muhammad Haikal", jabatan: "BPH", prodi: "TE/D3 EC/4C" },
            { nama: "Rangga Sahputra", jabatan: "BPH", prodi: "TM/D4 TRPE/4A" },
          ],
          staf: [
            { nama: "Alisha Safira Kanaya", jabatan: "Staf", prodi: "AK/D4 MK/2B" },
            { nama: "Aurelia Belva Fienayanka Putri", jabatan: "Staf", prodi: "AN/D4 BISPRO/2B" },
            { nama: "Fatika Kanaia Isman", jabatan: "Staf", prodi: "AK/D4 BS/2B" },
            { nama: "Keyvan Alfariz Ramadhan", jabatan: "Staf", prodi: "AN/D4 ABT/2B" },
            { nama: "Muhammad Irsyad Mirsa Arismunandar", jabatan: "Staf", prodi: "AK/D4 MK/2B" },
          ],
        },
      },
    ],
  };

  return <TemplateBidang data={dataKemas} />;
};

export default Kemas;