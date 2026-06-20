import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { Calendar, CheckCircle2, Play, Circle, ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const PROGRAMS = [
  {
    id: 1,
    title: "PNJ Sci-Tech Festival 2026",
    desc: "Pesta inovasi teknologi dan sains terbesar di Politeknik Negeri Jakarta yang meliputi pameran prototipe vokasi, seminar teknologi nasional, dan lomba robotik.",
    status: "Sedang Berjalan",
    progress: 75,
    icon: <Play className="w-4 h-4 text-emerald-600 animate-pulse" />,
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    barColor: "bg-gradient-to-r from-emerald-400 to-emerald-600",
    date: "Mei - Juni 2026",
  },
  {
    id: 2,
    title: "BEM Bina Desa Mitra",
    desc: "Program pengabdian masyarakat terintegrasi untuk mentransfer teknologi tepat guna, mendirikan pos baca ramah anak, dan renovasi fasilitas posyandu di desa mitra.",
    status: "Direncanakan",
    progress: 20,
    icon: <Circle className="w-4 h-4 text-blue-500" />,
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    barColor: "bg-gradient-to-r from-blue-400 to-blue-600",
    date: "Agustus 2026",
  },
  {
    id: 3,
    title: "Mimbar Aspirasi UKT Terbuka",
    desc: "Forum dialog interaktif terbuka antara seluruh mahasiswa PNJ dengan jajaran pimpinan rektorat untuk menindaklanjuti keringanan UKT dan pemerataan sarana belajar.",
    status: "Terlaksana",
    progress: 100,
    icon: <CheckCircle2 className="w-4 h-4 text-indigo-600" />,
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    barColor: "bg-gradient-to-r from-indigo-400 to-indigo-600",
    date: "April 2026",
  },
  {
    id: 4,
    title: "Scholarship & Career Prep Expo",
    desc: "Penyediaan akses beasiswa (KIP-K, Industri, Swasta) secara masif dibarengi dengan klinik CV, portofolio review, serta simulasi wawancara kerja bagi mahasiswa tingkat akhir.",
    status: "Direncanakan",
    progress: 15,
    icon: <Circle className="w-4 h-4 text-blue-500" />,
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    barColor: "bg-gradient-to-r from-blue-400 to-blue-600",
    date: "September 2026",
  },
];

export default function WorkPrograms() {
  const swiperRef = useRef(null);

  return (
    <section className="py-24 bg-white overflow-hidden" id="proker">
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-center md:text-left">
            <span
              className="text-xs font-black tracking-[0.2em] uppercase text-[#000097] block mb-3"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Komitmen Pengabdian
            </span>
            <h2
              className="text-4xl md:text-5xl font-black text-[#000033] leading-tight"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Program Kerja <span className="text-[#000097]">Unggulan BEM</span>
            </h2>
          </div>
          
          {/* Custom Slider Navigation Controls */}
          <div className="flex justify-center md:justify-end gap-3 mt-6 md:mt-0">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Slide sebelumnya"
              className="w-12 h-12 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#01002A] hover:bg-[#01002A] hover:text-white hover:border-[#01002A] transition-all active:scale-95 cursor-pointer shadow-sm"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Slide berikutnya"
              className="w-12 h-12 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#01002A] hover:bg-[#01002A] hover:text-white hover:border-[#01002A] transition-all active:scale-95 cursor-pointer shadow-sm"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Swiper Slider Wrapper */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            pagination={{ 
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: { slidesPerView: 1.2, spaceBetween: 20 },
              768: { slidesPerView: 1.5, spaceBetween: 24 },
              1024: { slidesPerView: 2, spaceBetween: 30 },
            }}
            className="pb-14 !overflow-visible"
          >
            {PROGRAMS.map((prog, index) => (
              <SwiperSlide key={prog.id} className="h-auto">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="group bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-lg h-full min-h-[340px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className={`text-[10px] md:text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-xl border flex items-center gap-1.5 font-syne ${prog.badgeColor}`}>
                        {prog.icon}
                        {prog.status}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold font-dm">
                        <Calendar size={14} className="text-slate-400" />
                        <span>{prog.date}</span>
                      </div>
                    </div>

                    <h3
                      className="text-xl font-black text-[#01002A] mb-3 leading-snug group-hover:text-[#000097] transition-colors"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      {prog.title}
                    </h3>
                    
                    <p
                      className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6 font-dm"
                    >
                      {prog.desc}
                    </p>
                  </div>

                  {/* Progress Tracker Bar */}
                  <div className="mt-4">
                    <div className="flex justify-between items-center text-xs font-black text-[#01002A] mb-2 font-syne">
                      <span>Progres Kerja</span>
                      <span className="text-[#000097]">{prog.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200/60 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${prog.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`h-full rounded-full ${prog.barColor}`}
                      />
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
