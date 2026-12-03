import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { LuChevronLeft, LuChevronRight, LuCalendarDays } from "react-icons/lu";

import logoBpi from "../../../../assets/images/logo/BPI.png";
import logoPsdm from "../../../../assets/images/logo/PSDM.png";
import logoSpi from "../../../../assets/images/logo/SPI.png";
import fotoBpi from "../../../../assets/images/bpi/bpi.jpg";

const Bpi = () => {
  const { hash } = useLocation();

  useEffect(() => {
    const target = hash.replace("#", "");
    if (target) {
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [hash]);

  const bpiData = {
    id: "bpi",
    namaBidang: "Badan Pengembangan Internal",
    tahun: "BEM PNJ 2026",
    namaKepala: "Rangga Aulia Rusli",
    prodiKepala: "TE • D3 EC/6D",
    tagline: "Sinergi dalam Pengawasan dan Pengembangan",
    deskripsiUtama:
      "Bertanggung jawab atas penguatan stabilitas internal organisasi melalui pengawasan kinerja (SPI) serta pengembangan kapasitas dan kualitas sumber daya manusia (PSDM) BEM PNJ 2026.",
    logo: logoBpi,
    fotoKabid: fotoBpi,
    divisi: [
      {
        id: "psdm",
        nama: "Divisi Pengembangan Sumber Daya Manusia (PSDM)",
        logo: logoPsdm,
        bgImg: "/images/forka/forka-1-05.webp",
        agenda: [
          {
            nama: "LKMM (Latihan Kepemimpinan Manajemen Mahasiswa)",
            deskripsi:
              "Mengadakan pembinaan kepemimpinan bertema 'Menjadi Kader BEM yang Bertanggung Jawab dan Berani Mengambil Peran' guna melatih softskill manajemen organisasi, administrasi, loyalitas, dan kebersamaan fungsionaris.",
            waktu: "April – Mei 2026",
          },
          {
            nama: "BEM Exhibition",
            deskripsi:
              "Sosialisasi dan pengenalan profil BEM PNJ kepada mahasiswa baru serta memeriahkan stand Gebyar Ormawa PNJ 2026 untuk mendukung kelancaran regenerasi fungsionaris.",
            waktu: "Agustus 2026",
          },
          {
            nama: "Studi Banding",
            deskripsi:
              "Kegiatan bertukar pikiran, naskah program kerja, praktik terbaik (best practices), dan FGD interaktif bersama BEM dari universitas/politeknik lain guna membangun kemitraan luar.",
            waktu: "Tentatif 2026",
          },
          {
            nama: "Demisioner",
            deskripsi:
              "Acara pelepasan, apresiasi, awarding fungsionaris, dan keakraban akhir periode sebagai ungkapan terima kasih atas dedikasi pengurus BEM PNJ selama satu kepengurusan.",
            waktu: "November 2026",
          },
        ],
        pengurus: [
          { nama: "Filza Hayuning Wafa", jabatan: "Kepala Divisi PSDM", prodi: "TGP/D3 PB/6E" },
          { nama: "Rayhan Wildano", jabatan: "Staf PSDM", prodi: "TM/D4 TRPE/6B" },
          { nama: "Irfan Bagus Pamungkas", jabatan: "Staf PSDM", prodi: "TM/D4 TRPE/6B" },
        ],
      },
      {
        id: "spi",
        nama: "Divisi Satuan Pengendali Internal (SPI)",
        logo: logoSpi,
        bgImg: "/images/forka/forka-2-04.webp",
        agenda: [
          {
            nama: "Once a Month (OaM)",
            deskripsi:
              "Forum bulanan seluruh pengurus BEM PNJ untuk bonding bersama, penyampaian progres program kerja, koordinasi lintas divisi, dan evaluasi berkala.",
          },
          {
            nama: "LITEK (Laporan Internal & Evaluasi Kerja)",
            deskripsi:
              "Mengkaji dan mendokumentasikan hasil kinerja bulanan setiap biro dan departemen menggunakan metode STAR untuk menganalisis perencanaan, hambatan, dan solusi program kerja.",
          },
          {
            nama: "BEM Performance Appraisal (BPA)",
            deskripsi:
              "Penilaian kinerja staf secara objektif oleh kepala departemen/biro, dilanjutkan dengan pemberian penghargaan bulanan (Staff of the Month) untuk memotivasi kinerja.",
          },
          {
            nama: "Survey Kepuasan BEM PNJ",
            deskripsi:
              "Jajak pendapat dan penjaringan aspirasi/penilaian IKM PNJ terhadap kinerja kabinet secara berkala demi perbaikan performa BEM ke depan.",
          },
          {
            nama: "BEM'ers Day!",
            deskripsi:
              "Perayaan hari ulang tahun fungsionaris BEM PNJ setiap bulannya guna merawat rasa kekeluargaan dan keakraban antar fungsionaris kabinet.",
          },
        ],
        pengurus: [
          { nama: "Vivaldi Alfino Setio", jabatan: "Kepala Divisi SPI", prodi: "TE/D4 BM/6B" },
          { nama: "Sugeng Nur Arifin", jabatan: "Staf SPI", prodi: "TM/D4 TRPE/6B" },
          { nama: "Muhammad Firdaus Isfandi", jabatan: "Staf SPI", prodi: "TGP/D4 DG/6A" },
        ],
      },
    ],
  };

  const DivisiCard = ({ divisi }) => {
    const [index, setIndex] = useState(0);
    const items = divisi.agenda;
    const next = () => setIndex((p) => (p === items.length - 1 ? 0 : p + 1));
    const prev = () => setIndex((p) => (p === 0 ? items.length - 1 : p - 1));

    return (
      <div id={divisi.id} className="scroll-mt-28 space-y-5">
        <div className="relative overflow-hidden rounded-[2rem] p-6 md:p-10 shadow-xl border bg-gradient-to-br from-[#01002A] to-[#081b4b] border-[#5399EF]/25 group">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700 pointer-events-none"
            style={{ backgroundImage: `url(${divisi.bgImg})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#01002A] via-[#01002A]/70 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-wrap justify-between items-center gap-4 mb-6 md:mb-8">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/95 p-1.5 flex items-center justify-center shrink-0 shadow">
                <img
                  src={divisi.logo}
                  alt={`Logo ${divisi.nama}`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f9d506] font-syne flex items-center gap-1.5">
                  <LuCalendarDays size={13} /> Daftar Agenda
                </span>
                <h3 className="text-sm md:text-lg font-black uppercase tracking-wide text-white font-syne">
                  {divisi.nama}
                </h3>
              </div>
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
                {items[index].waktu && (
                  <div className="inline-block px-3.5 py-1.5 bg-white/10 rounded-xl border border-[#f9d506]/30">
                    <span className="text-[#f9d506] text-xs font-bold uppercase tracking-wider font-syne">
                      Pelaksanaan: {items[index].waktu}
                    </span>
                  </div>
                )}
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

        {/* Pengurus Divisi */}
        <div className="bg-white rounded-3xl border border-slate-200/70 p-5 sm:p-6 shadow-sm text-left">
          <div className="text-xs font-black text-[#01002A] uppercase tracking-wider font-syne mb-3">
            Fungsionaris {divisi.nama}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {divisi.pengurus.map((person) => (
              <div
                key={person.nama}
                className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/70"
              >
                <div className="font-bold text-sm text-[#01002A] font-syne">
                  {person.nama}
                </div>
                <div className="flex items-center justify-between gap-2 mt-1.5">
                  <span className="text-xs text-slate-500 font-dm">
                    {person.prodi}
                  </span>
                  <span className="text-[10px] font-bold text-[#5399EF] uppercase font-syne">
                    {person.jabatan}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-16 relative overflow-hidden">
      {/* HEADER CARD (Seragam dengan TemplateBidang.jsx) */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="relative p-6 md:p-10 bg-white rounded-3xl border border-slate-200/70 shadow-sm overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 order-1 flex flex-col items-center lg:items-start">
            <img
              src={bpiData.logo}
              alt="Logo BPI"
              className="w-16 md:w-24 mb-4 md:mb-6 object-contain mx-auto lg:mx-0"
            />
            <h1 className="text-2xl md:text-5xl font-black text-[#01002A] leading-tight font-syne uppercase text-center lg:text-left">
              Badan Pengembangan <span className="text-[#5399EF]">Internal</span>
            </h1>
            <p className="text-[#5399EF] font-bold mt-2 md:mt-3 tracking-[0.2em] uppercase text-xs md:text-sm font-syne">
              {bpiData.tahun} • #SimpulPerubahan
            </p>

            <div className="mt-4 inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-xl bg-[#f8fafc] border border-slate-200/80 text-xs font-dm">
              <span className="font-bold text-[#01002A] font-syne uppercase tracking-wider">
                Kepala Badan:
              </span>
              <span className="font-semibold text-slate-700">
                {bpiData.namaKepala}
              </span>
              <span className="text-slate-400">({bpiData.prodiKepala})</span>
            </div>

            <div className="mt-6 md:mt-8 border-l-4 border-[#f9d506] pl-4 md:pl-6 py-1 md:py-2 text-left w-full">
              <p className="text-slate-400 italic font-medium text-sm md:text-base mb-2 font-dm">
                "{bpiData.tagline}"
              </p>
              <p className="text-slate-700 text-base md:text-xl font-bold leading-snug font-syne">
                {bpiData.deskripsiUtama}
              </p>
            </div>
          </div>

          <div className="w-full max-w-[280px] md:max-w-sm order-2">
            <div className="aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border-4 border-[#f9d506] shadow-xl relative group mx-auto bg-[#01002A]">
              <img
                src={bpiData.fotoKabid}
                alt="Pimpinan BPI"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* DIVISI PSDM & SPI */}
      <div className="space-y-8">
        {bpiData.divisi.map((div) => (
          <DivisiCard key={div.id} divisi={div} />
        ))}
      </div>
    </div>
  );
};

export default Bpi;