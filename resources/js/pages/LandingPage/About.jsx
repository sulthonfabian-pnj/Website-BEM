import React, { useRef } from "react";
import { motion } from "framer-motion";
import { LuBuilding2, LuPlay, LuFlower2, LuArrowRight, LuArrowLeft } from "react-icons/lu"; 
import logo from "../../assets/images/logo.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const documentationImages = [
  {
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=60",
    title: "Rapat Kerja & Koordinasi",
    desc: "Perumusan program kerja dan sinergi kabinet untuk mewujudkan perubahan nyata."
  },
  {
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=60",
    title: "Aksi Sosial & Pengabdian Masyarakat",
    desc: "Implementasi Tri Dharma Perguruan Tinggi secara nyata langsung di tengah masyarakat."
  },
  {
    url: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=60",
    title: "Kajian Isu & Diskusi Publik",
    desc: "Membahas secara kritis kebijakan strategis demi kemajuan mahasiswa dan bangsa."
  },
  {
    url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=60",
    title: "Pengembangan Minat Bakat",
    desc: "Mewadahi kreativitas, kesenian, dan keolahragaan IKM Politeknik Negeri Jakarta."
  }
];

export default function About() {
  const aboutSwiperRef = useRef(null);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <>
      {/* Section 1: Mengenal BEM PNJ (White BG) */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* LEFT: Text Content */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col"
            >
              <motion.div
                variants={fadeUpVariant}
                className="flex items-center gap-3 mb-4"
              >
                <img src={logo} alt="BEM PNJ" className="w-8 h-8 object-contain" />
                <span
                  className="text-blue-500 text-xs font-bold tracking-[0.2em] uppercase bg-blue-50 px-3 py-1 rounded-full"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Mengenal BEM PNJ
                </span>
              </motion.div>

              <motion.h2
                variants={fadeUpVariant}
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#01002A] mb-6 leading-[1.1]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Apa itu BEM PNJ?
              </motion.h2>

              <motion.div
                variants={fadeUpVariant}
                className="border-l-4 border-blue-500 pl-4 py-1 mb-6 text-left"
              >
                <h4
                  className="font-bold text-[#01002A] text-lg sm:text-xl leading-tight font-syne"
                >
                  Badan Eksekutif Mahasiswa IKM PNJ
                </h4>
                <p
                  className="text-xs sm:text-sm text-slate-400 mt-1 font-medium font-dm"
                >
                  Organisasi kemahasiswaan eksekutif tertinggi di Politeknik Negeri Jakarta
                </p>
              </motion.div>

              <motion.div
                variants={fadeUpVariant}
                className="space-y-4 mb-8 text-slate-600 text-sm sm:text-base leading-relaxed font-dm"
              >
                <p>
                  Badan Eksekutif Mahasiswa (BEM) Politeknik Negeri Jakarta adalah
                  lembaga eksekutif tertinggi dalam struktur organisasi IKM PNJ
                  yang berperan sebagai representasi utama mahasiswa.
                </p>
                <p>
                  Kami bergerak aktif dalam bidang advokasi, pengembangan minat
                  bakat, serta pengabdian masyarakat guna menciptakan perubahan
                  nyata.
                </p>
              </motion.div>

              <motion.a
                variants={fadeUpVariant}
                href="#kabinet"
                className="group flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-blue-500 hover:border-blue-500 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0 text-orange-500 group-hover:text-blue-500 transition-colors">
                    <LuFlower2 size={20} />
                  </div>
                  <div>
                    <h4
                      className="font-bold text-[#01002A] group-hover:text-white text-sm sm:text-base transition-colors"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      Kabinet Simpul Perubahan
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 group-hover:text-blue-100 font-medium">
                      Pelajari visi & misi kabinet kami
                    </p>
                  </div>
                </div>
                <LuArrowRight className="text-blue-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </motion.a>
            </motion.div>

            {/* RIGHT: YouTube Profile Video */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl bg-black border-4 border-slate-50"
            >
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/jl2W9Sh4qjc?si=E3tBOfSXfCNbItOa"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section 2: Dokumentasi Kegiatan (Dark BG, Full Width, 1 Slide, Shadow Overlay) */}
      <section className="py-20 bg-[#02012d] relative overflow-hidden">
        {/* Header Dokumentasi Section */}
        <div className="text-center mb-12 px-5 relative z-10">
          <span 
            className="text-xs font-black tracking-[0.2em] uppercase text-[#f9d506] block mb-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Kilas Aktivitas
          </span>
          <h2
            className="text-3xl md:text-4xl font-black text-white mb-4 font-syne"
          >
            Dokumentasi Kegiatan BEM PNJ
          </h2>
          <div className="h-1.5 w-20 bg-[#f9d506] mx-auto rounded-full"></div>
        </div>

        {/* Slider Dokumentasi - Full Width Edge-to-Edge */}
        <div className="relative w-full">
          {/* Left Button */}
          <button
            onClick={() => aboutSwiperRef.current?.slidePrev()}
            aria-label="Slide sebelumnya"
            className="hidden md:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white items-center justify-center transition-all active:scale-95 cursor-pointer backdrop-blur-md shadow-lg"
          >
            <LuArrowLeft size={20} />
          </button>

          {/* Right Button */}
          <button
            onClick={() => aboutSwiperRef.current?.slideNext()}
            aria-label="Slide berikutnya"
            className="hidden md:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white items-center justify-center transition-all active:scale-95 cursor-pointer backdrop-blur-md shadow-lg"
          >
            <LuArrowRight size={20} />
          </button>

          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            onBeforeInit={(swiper) => {
              aboutSwiperRef.current = swiper;
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="w-full aspect-[4/3] md:aspect-[16/9] max-h-[600px] pb-14 !overflow-visible"
          >
            {documentationImages.map((doc, idx) => (
              <SwiperSlide key={idx} className="w-full h-full relative">
                <div className="w-full h-full bg-black relative">
                  <img
                    src={doc.url}
                    alt={doc.title}
                    className="w-full h-full object-cover opacity-90 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02012d]/35 via-transparent to-transparent pointer-events-none" />
                  
                  {/* Caption directly on overlay (No Card) */}
                  <div className="absolute bottom-20 md:bottom-28 lg:bottom-32 left-6 md:left-16 lg:left-24 right-6 lg:right-auto z-10 text-left">
                    <span className="text-[#f9d506] text-[10px] md:text-xs font-black tracking-[0.2em] uppercase block mb-1.5 font-syne">
                      Aktivitas BEM PNJ
                    </span>
                    <h3 
                      className="text-white text-lg md:text-2xl lg:text-3xl font-black mb-2 font-syne leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
                    >
                      {doc.title}
                    </h3>
                    <p 
                      className="text-slate-200 text-xs md:text-sm font-dm leading-relaxed max-w-xl md:max-w-2xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]"
                    >
                      {doc.desc}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}
