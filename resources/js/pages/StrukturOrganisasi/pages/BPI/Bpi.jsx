import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuChevronLeft,
  LuChevronRight,
  LuClipboardCheck,
  LuCalendarDays,
} from "react-icons/lu";

import logoBpi from "../../../../assets/images/logo/BPI.png";
import fotoBpi from "../../../../assets/images/logo/Kabine.png";

const Bpi = () => {
  const bpiData = {
    id: "bpi",
    namaBidang: "Badan Pengembangan Internal",
    tahun: "BEM PNJ 2026",
    tagline: "Sinergi dalam Pengawasan dan Pengembangan",
    deskripsiUtama:
      "Bertanggung jawab atas penguatan stabilitas internal organisasi melalui pengawasan kinerja (SPI) serta pengembangan kapasitas dan kualitas sumber daya manusia (PSDM) BEM PNJ 2026.",
    logo: logoBpi,
    fotoKabid: fotoBpi,
    agendaPsdm: [
      {
        nama: "LKMM (Latihan Kepemimpinan Manajemen Mahasiswa)",
        deskripsi:
          "Mengadakan pembinaan kepemimpinan (mental coaching) bertema 'Menjadi Kader BEM yang Bertanggung Jawab dan Berani Mengambil Peran' guna melatih softskill manajemen organisasi, administrasi, loyalitas, dan kebersamaan fungsionaris.",
        waktu: "April - Mei 2026",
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
    agendaSpi: [
      {
        nama: "Once a Month (OaM)",
        deskripsi:
          "Forum bulanan seluruh pengurus BEM PNJ untuk bounding/bonding bersama, penyampaian progres program kerja, koordinasi lintas divisi, dan evaluasi berkala.",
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
  };

  const ContentSlider = ({ items, title, type }) => {
    const [index, setIndex] = useState(0);
    const next = () => setIndex((p) => (p === items.length - 1 ? 0 : p + 1));
    const prev = () => setIndex((p) => (p === 0 ? items.length - 1 : p - 1));
    const isPsdm = type === "psdm";
    const bgImg = isPsdm 
      ? "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=60"
      : "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=60";

    return (
      <div
        className={`relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 shadow-xl border group ${
          isPsdm
            ? "bg-gradient-to-br from-blue-800 to-blue-950 border-blue-400/20"
            : "bg-gradient-to-br from-[#01002A] to-slate-900 border-yellow-500/20"
        }`}
      >
        {/* Background photo overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 pointer-events-none"
          style={{ backgroundImage: `url(${bgImg})` }}
        />
        <div className={`absolute inset-0 bg-gradient-to-t pointer-events-none ${isPsdm ? "from-blue-950" : "from-slate-900"} via-transparent to-transparent`} />

        <div className="relative z-10 flex justify-between items-center mb-6 md:mb-8">
          <div className="flex items-center gap-2 md:gap-3">
            <div className={isPsdm ? "text-yellow-500" : "text-blue-400"}>
              <LuCalendarDays className="text-xl md:text-2xl" />
            </div>
            <h3
              className={`text-sm md:text-lg font-black uppercase tracking-widest ${isPsdm ? "text-yellow-500" : "text-blue-400"} font-syne`}
            >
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
              {items[index].waktu && (
                <div className="inline-block px-3 py-1.5 md:px-4 md:py-2 bg-blue-900/40 rounded-lg md:rounded-xl border border-yellow-500/20">
                  <span className="text-yellow-400 text-[10px] md:text-xs font-bold uppercase tracking-tighter font-syne">
                    ⏱️ Pelaksanaan: {items[index].waktu}
                  </span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 flex gap-1.5 md:gap-2 mt-6 md:mt-8">
          {items.map((_, i) => (
            <div
              key={i}
              className={`h-1 md:h-1.5 rounded-full transition-all duration-300 ${index === i ? "w-6 md:w-8 bg-yellow-500" : "w-1.5 md:w-2 bg-white/10"}`}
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
            x: [0, -40, 60, 0],
            y: [0, 80, -60, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 40, 0],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 relative z-10">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16 md:mb-20">
          {/* TEKS & DESKRIPSI */}
          <div className="flex-1 text-center md:text-left order-1">
            <img
              src={bpiData.logo}
              alt="Logo BPI"
              className="w-16 md:w-24 mb-4 md:mb-6 mx-auto md:mx-0 object-contain"
            />
            <h1 className="text-3xl md:text-6xl font-black text-[#01002A] font-syne uppercase leading-[1.1] md:leading-[0.9]">
              Badan Pengembangan <span className="text-blue-500">Internal</span>
            </h1>
            <p className="text-yellow-600 font-bold mt-3 md:mt-4 tracking-[0.2em] uppercase text-[10px] md:text-sm">
              {bpiData.tahun} • #SimpulPerubahan
            </p>

            <div className="mt-6 md:mt-8 border-l-4 border-yellow-500 pl-4 md:pl-6 py-1 md:py-2 text-left max-w-lg mx-auto md:mx-0">
              <p className="text-slate-400 italic font-medium text-sm md:text-lg mb-2 font-dm">
                "{bpiData.tagline}"
              </p>
              <p className="text-slate-700 text-lg md:text-2xl font-bold leading-snug font-syne">
                {bpiData.deskripsiUtama}
              </p>
            </div>
          </div>

          {/* FOTO */}
          <div className="w-full max-w-[280px] md:max-w-sm order-2">
            <div className="aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden border-[6px] md:border-8 border-slate-50 shadow-xl relative group">
              <img
                src={bpiData.fotoKabid}
                alt="Pimpinan BPI"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#01002A]/60 to-transparent" />
            </div>
          </div>
        </div>

        {/* DOUBLE SLIDER ROW */}
        <div className="grid grid-cols-1 gap-6 md:gap-8">
          <ContentSlider
            items={bpiData.agendaPsdm}
            title="Agenda Pengembangan SDM (PSDM)"
            type="psdm"
          />
          <ContentSlider
            items={bpiData.agendaSpi}
            title="Agenda Pengawasan & Evaluasi (SPI)"
            type="spi"
          />
        </div>
      </div>
    </section>
  );
};

export default Bpi;
