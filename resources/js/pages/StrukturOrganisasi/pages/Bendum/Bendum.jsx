import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuCalendarDays } from "react-icons/lu";

import logoBendum from "../../../../assets/images/logo/Bendum.png";
import fotoBendum from "../../../../assets/images/biro/biro-bendum.jpg";
import { PengurusSection } from "../../../../components/TemplateBidang";

const Bendum = () => {
  const [index, setIndex] = useState(0);

  const bendumData = {
    id: "bendum",
    namaBidang: "Biro Bendahara Umum",
    tahun: "BEM PNJ 2026",
    tagline: "Transparansi dan Akuntabilitas Finansial",
    deskripsiUtama:
      "Bertanggung jawab dalam pengelolaan sirkulasi keuangan, penyusunan anggaran, serta pengawasan dana usaha guna mendukung stabilitas finansial organisasi BEM PNJ 2026.",
    logo: logoBendum,
    fotoKabid: fotoBendum,
    agenda: [
      {
        nama: "Kas BEM",
        deskripsi:
          "Manajemen penagihan dan pengumpulan iuran wajib bulanan seluruh anggota BEM PNJ 2026 secara tertata guna menopang pendanaan operasional internal.",
      },
      {
        nama: "Pencatatan Keuangan",
        deskripsi:
          "Pencatatan seluruh transaksi masuk dan keluar BEM PNJ secara real-time ke spreadsheet terpusat serta regulasi sistem reimburse berbasis kedisiplinan iuran kas.",
      },
      {
        nama: "Transparansi Keuangan",
        deskripsi:
          "Penyampaian dan publikasi laporan arus kas bulanan (saldo awal, pemasukan, pengeluaran, saldo akhir) kepada seluruh fungsionaris internal kabinet.",
      },
      {
        nama: "LPJ Keuangan",
        deskripsi:
          "Penghimpunan, pendampingan format, dan audit laporan pertanggungjawaban keuangan dari seluruh program kerja BEM maupun UKM PNJ.",
      },
    ],
    pengurus: {
      pimpinanLabel: "Kepala Biro",
      kadep: {
        nama: "Amelianisa Maharani",
        jabatan: "Kepala Biro Bendahara Umum",
        prodi: "AK/D4 MK/6A",
      },
      bph: [
        {
          nama: "Anggun Putri Mulyani",
          jabatan: "BPH Bendahara Umum",
          prodi: "TIK/D4 TMJ/4A",
        },
      ],
      staf: [
        { nama: "Mutiara Bunga Rianti", jabatan: "Staf", prodi: "TM/D4 TRKE/2A" },
        { nama: "Tiara Gyvari Sutikno", jabatan: "Staf", prodi: "AK/D3 AK/2A" },
        { nama: "Nasheeta Aisha Balqis", jabatan: "Staf", prodi: "TM/D4 TRPE/2B" },
      ],
    },
  };

  const items = bendumData.agenda;
  const next = () => setIndex((p) => (p === items.length - 1 ? 0 : p + 1));
  const prev = () => setIndex((p) => (p === 0 ? items.length - 1 : p - 1));

  return (
    <div className="space-y-8 pb-16 relative overflow-hidden">
      {/* HEADER CARD */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative p-6 md:p-10 bg-white rounded-3xl border border-slate-200/70 shadow-sm overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 order-1 flex flex-col items-center lg:items-start">
            <img
              src={bendumData.logo}
              alt="Logo Bendum"
              className="w-16 md:w-24 mb-4 md:mb-6 object-contain mx-auto lg:mx-0"
            />
            <h1 className="text-2xl md:text-5xl font-black text-[#01002A] leading-tight font-syne uppercase text-center lg:text-left">
              Biro Bendahara <span className="text-[#5399EF]">Umum</span>
            </h1>
            <p className="text-[#5399EF] font-bold mt-2 md:mt-3 tracking-[0.2em] uppercase text-xs md:text-sm font-syne">
              {bendumData.tahun} • #SimpulPerubahan
            </p>

            <div className="mt-6 md:mt-8 border-l-4 border-[#f9d506] pl-4 md:pl-6 py-1 md:py-2 text-left w-full">
              <p className="text-slate-400 italic font-medium text-sm md:text-base mb-2 font-dm">
                "{bendumData.tagline}"
              </p>
              <p className="text-slate-700 text-base md:text-xl font-bold leading-snug font-syne">
                {bendumData.deskripsiUtama}
              </p>
            </div>
          </div>

          <div className="w-full max-w-[280px] md:max-w-sm order-2">
            <div className="aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border-4 border-[#f9d506] shadow-xl relative group mx-auto bg-[#01002A]">
              <img
                src={bendumData.fotoKabid}
                alt="Bendahara Umum"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* AGENDA SLIDER */}
      <div className="relative overflow-hidden rounded-[2rem] p-6 md:p-10 shadow-xl border bg-gradient-to-br from-[#01002A] to-[#081b4b] border-[#5399EF]/25 w-full group">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700 pointer-events-none"
          style={{ backgroundImage: `url('/images/forka/forka-1-09.webp')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01002A] via-[#01002A]/70 to-transparent pointer-events-none" />

        <div className="relative z-10 flex justify-between items-center mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3">
            <LuCalendarDays className="text-xl md:text-2xl text-[#f9d506]" />
            <h3 className="text-sm md:text-lg font-black uppercase tracking-widest text-[#f9d506] font-syne">
              Daftar Agenda Bendahara Umum
            </h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={prev}
              aria-label="Agenda sebelumnya"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 hover:bg-[#f9d506] text-white hover:text-[#01002A] flex items-center justify-center border border-white/15 transition-all cursor-pointer"
            >
              <LuChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Agenda berikutnya"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 hover:bg-[#f9d506] text-white hover:text-[#01002A] flex items-center justify-center border border-white/15 transition-all cursor-pointer"
            >
              <LuChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="relative z-10 min-h-[140px] md:min-h-[160px] flex flex-col justify-center text-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              <h4 className="text-xl md:text-3xl font-black text-white leading-tight font-syne">
                {items[index].nama}
              </h4>
              <p className="text-blue-100/85 text-sm md:text-base leading-relaxed font-dm">
                {items[index].deskripsi}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 flex gap-2 mt-6 md:mt-8">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Agenda ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                index === i ? "w-8 bg-[#f9d506]" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* SUSUNAN PENGURUS */}
      <PengurusSection
        pengurus={bendumData.pengurus}
        title="Pengurus Biro Bendahara Umum"
      />
    </div>
  );
};

export default Bendum;