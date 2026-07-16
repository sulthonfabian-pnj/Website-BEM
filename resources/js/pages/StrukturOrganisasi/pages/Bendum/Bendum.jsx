import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { LuChevronLeft, LuChevronRight, LuCalendarDays } from "react-icons/lu";

import logoBendum from "../../../../assets/images/logo/Bendum.png";
import fotoBendum from "../../../../assets/images/biro/biro-bendum.jpg";

const Bendum = () => {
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
  };

  // --- REUSABLE SLIDER COMPONENT ---
  const ContentSlider = ({ items, title }) => {
    const [index, setIndex] = useState(0);
    const next = () => setIndex((p) => (p === items.length - 1 ? 0 : p + 1));
    const prev = () => setIndex((p) => (p === 0 ? items.length - 1 : p - 1));
    const bgImg = "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=60";

    return (
      <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 shadow-xl border bg-gradient-to-br from-[#01002A] to-slate-900 border-yellow-500/20 w-full group">
        {/* Background photo overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 pointer-events-none"
          style={{ backgroundImage: `url(${bgImg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 flex justify-between items-center mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="text-blue-400">
              <LuCalendarDays className="text-xl md:text-2xl" />
            </div>
            <h3 className="text-sm md:text-lg font-black uppercase tracking-widest text-blue-400 font-syne">
              {title}
            </h3>
          </div>
          <div className="flex gap-1.5 md:gap-2">
            <button
              onClick={prev}
              className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 hover:bg-yellow-500 text-white hover:text-blue-900 flex items-center justify-center border border-white/10 transition-all cursor-pointer"
            >
              <LuChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 hover:bg-yellow-500 text-white hover:text-blue-900 flex items-center justify-center border border-white/10 transition-all cursor-pointer"
            >
              <LuChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="relative z-10 min-h-[140px] md:min-h-[160px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3 md:space-y-4"
            >
              <h4 className="text-xl md:text-3xl font-black text-white leading-tight font-syne">
                {items[index].nama}
              </h4>
              <p className="text-blue-100/80 text-sm md:text-lg leading-relaxed font-dm">
                {items[index].deskripsi}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="relative z-10 flex gap-1.5 md:gap-2 mt-6 md:mt-8">
          {items.map((_, i) => (
            <div
              key={i}
              className={`h-1 md:h-1.5 rounded-full transition-all duration-300 ${
                index === i
                  ? "w-6 md:w-8 bg-yellow-500"
                  : "w-1.5 md:w-2 bg-white/10"
              }`}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="py-12 md:py-20 bg-white min-h-screen relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%2301002A' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }} />
        <motion.div
          animate={{
            x: [0, -60, 40, 0],
            y: [0, 80, -60, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 60, -40, 0],
            y: [0, -80, 40, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 relative z-10">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16 md:mb-20">
          {/* TEKS & DESKRIPSI (Atas di Mobile, Kiri di Laptop) */}
          <div className="flex-1 text-center md:text-left order-1">
            <img
              src={bendumData.logo}
              alt="Logo Bendum"
              className="w-16 md:w-24 mb-4 md:mb-6 mx-auto md:mx-0 object-contain"
            />
            <h1 className="text-3xl md:text-6xl font-black text-[#01002A] font-syne uppercase leading-[1.1] md:leading-[0.9]">
              Biro Bendahara <span className="text-blue-500">Umum</span>
            </h1>
            <p className="text-yellow-600 font-bold mt-3 md:mt-4 tracking-[0.2em] uppercase text-[10px] md:text-sm">
              {bendumData.tahun} • #SimpulPerubahan
            </p>

            <div className="mt-6 md:mt-8 border-l-4 border-yellow-500 pl-4 md:pl-6 py-1 md:py-2 text-left max-w-lg mx-auto md:mx-0">
              <p className="text-slate-400 italic font-medium text-sm md:text-lg mb-2 font-dm">
                "{bendumData.tagline}"
              </p>
              <p className="text-slate-700 text-lg md:text-2xl font-bold leading-snug font-syne">
                {bendumData.deskripsiUtama}
              </p>
            </div>
          </div>

          <div className="w-full max-w-[280px] md:max-w-sm order-2">
            <div className="aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden border-4 border-yellow-400 shadow-xl relative group">
              <img
                src={bendumData.fotoKabid}
                alt="Bendahara Umum"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#01002A]/60 to-transparent" />
            </div>
          </div>
        </div>

        <div className="w-full">
          <ContentSlider
            items={bendumData.agenda}
            title="Daftar Agenda Bendahara Umum"
          />
        </div>
      </div>
    </section>
  );
};

export default Bendum;
