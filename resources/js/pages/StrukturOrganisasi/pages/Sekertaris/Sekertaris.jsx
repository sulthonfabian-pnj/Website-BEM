import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronLeft, LuChevronRight, LuCalendarDays } from "react-icons/lu";

import logoSekre from "../../../../assets/images/logo/Sekum.png";
import fotoSekre from "../../../../assets/images/biro/biro-sekum.jpg";
import { PengurusSection } from "../../../../components/TemplateBidang";

const Sekretaris = () => {
  const [index, setIndex] = useState(0);

  const sekreData = {
    id: "sekretaris",
    namaBidang: "Biro Sekretaris Umum",
    tahun: "BEM PNJ 2026",
    tagline: "Tertib Administrasi, Profesionalitas Organisasi",
    deskripsiUtama:
      "Bertanggung jawab dalam pengelolaan sistem administrasi kesekretariatan, pengarsipan dokumen, serta pengadaan sarana dan prasarana demi kelancaran birokrasi BEM PNJ 2026.",
    logo: logoSekre,
    fotoKabid: fotoSekre,
    agenda: [
      {
        nama: "Our Schedule",
        deskripsi:
          "Menghimpun, menyelaraskan, dan mengawasi timeline agenda seluruh kementerian/biro BEM PNJ selama satu periode guna menghindari bentrokan jadwal.",
      },
      {
        nama: "Pengarsipan Administrasi",
        deskripsi:
          "Pengelolaan standardisasi SOP administrasi, persuratan masuk/keluar, sertifikat, proposal, dan MoU secara tertib baik digital maupun fisik.",
      },
      {
        nama: "Administration Tracker",
        deskripsi:
          "Pelacakan dan pengecekan berkas administrasi persuratan dari HMJ, UKM, dan KSM se-PNJ secara integratif sebelum diajukan ke pihak birokrasi Wadir III.",
      },
      {
        nama: "Piket SekBEM",
        deskripsi:
          "Koordinasi kebersihan, kerapian, dan kenyamanan sekretariat BEM PNJ secara periodik sebagai pusat aktivitas dan sekretariat bersama.",
      },
      {
        nama: "LPJ Akhir BEM PNJ",
        deskripsi:
          "Penyusunan laporan pertanggungjawaban akhir kepengurusan BEM PNJ 2026 secara transparan untuk diserahkan kepada MPM PNJ dan birokrasi kampus.",
      },
    ],
    pengurus: {
      pimpinanLabel: "Kepala Biro",
      kadep: {
        nama: "Patricia Renatha Garadus",
        jabatan: "Kepala Biro Sekretaris Umum",
        prodi: "AN/D4 ABT/4D",
      },
      bph: [
        { nama: "Diva Karunia Putri", jabatan: "BPH Kestari", prodi: "AN/D4 ABT/4A" },
        { nama: "Novita Khairani", jabatan: "BPH Kestari", prodi: "AN/D4 BISPRO/4C" },
        { nama: "Selandina Ardelia", jabatan: "BPH Kestari", prodi: "AN/D4 ABT/4D" },
      ],
      staf: [
        { nama: "Margareth Mery Clara Manurung", jabatan: "Staf Kestari", prodi: "AK/D4 MK/2B" },
        { nama: "Syafa Waldana Amini", jabatan: "Staf Kestari", prodi: "TS/D3 KS/2A" },
        { nama: "Saluna Alya Sandhie", jabatan: "Staf Kestari", prodi: "AK/D4 MK/2B" },
      ],
    },
  };

  const items = sekreData.agenda;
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
              src={sekreData.logo}
              alt="Logo Sekretaris Umum"
              className="w-16 md:w-24 mb-4 md:mb-6 object-contain mx-auto lg:mx-0"
            />
            <h1 className="text-2xl md:text-5xl font-black text-[#01002A] leading-tight font-syne uppercase text-center lg:text-left">
              Biro Sekretaris <span className="text-[#5399EF]">Umum</span>
            </h1>
            <p className="text-[#5399EF] font-bold mt-2 md:mt-3 tracking-[0.2em] uppercase text-xs md:text-sm font-syne">
              {sekreData.tahun} • #SimpulPerubahan
            </p>

            <div className="mt-6 md:mt-8 border-l-4 border-[#f9d506] pl-4 md:pl-6 py-1 md:py-2 text-left w-full">
              <p className="text-slate-400 italic font-medium text-sm md:text-base mb-2 font-dm">
                "{sekreData.tagline}"
              </p>
              <p className="text-slate-700 text-base md:text-xl font-bold leading-snug font-syne">
                {sekreData.deskripsiUtama}
              </p>
            </div>
          </div>

          <div className="w-full max-w-[280px] md:max-w-sm order-2">
            <div className="aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border-4 border-[#f9d506] shadow-xl relative group mx-auto bg-[#01002A]">
              <img
                src={sekreData.fotoKabid}
                alt="Sekretaris Umum"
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
          style={{ backgroundImage: `url('/images/forka/pra-forka-02.webp')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01002A] via-[#01002A]/70 to-transparent pointer-events-none" />

        <div className="relative z-10 flex justify-between items-center mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3">
            <LuCalendarDays className="text-xl md:text-2xl text-[#f9d506]" />
            <h3 className="text-sm md:text-lg font-black uppercase tracking-widest text-[#f9d506] font-syne">
              Daftar Agenda Sekretaris Umum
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
        pengurus={sekreData.pengurus}
        title="Pengurus Biro Sekretaris Umum"
      />
    </div>
  );
};

export default Sekretaris;