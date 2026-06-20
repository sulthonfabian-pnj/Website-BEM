import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { Shield, CreditCard, Flame, Award, Heart, HelpCircle, ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const DEPARTMENTS = [
  {
    id: "bpi",
    name: "Badan Pengembangan Internal (BPI)",
    desc: "Mengawasi stabilitas internal BEM PNJ secara objektif (SPI) serta merumuskan pembinaan dan pengembangan kapasitas SDM (PSDM).",
    icon: <Shield className="w-5 h-5" />,
    url: "/struktur-organisasi/bpi",
    color: "from-blue-500 to-indigo-600",
    bgImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=60",
  },
  {
    id: "biro",
    name: "Biro Sekretaris & Bendahara Umum",
    desc: "Biro Sekretaris dan Bendahara Umum mengelola alur persuratan kesekretariatan serta manajemen sirkulasi keuangan kas BEM PNJ.",
    icon: <CreditCard className="w-5 h-5" />,
    url: "/struktur-organisasi/bsu",
    color: "from-purple-500 to-pink-600",
    bgImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=60",
  },
  {
    id: "bpp",
    name: "Bidang Pergerakan & Pengabdian (BPP)",
    desc: "Mengawal kajian aksi strategis, orasi politik (Polkastrag), serta menjalankan program pengabdian masyarakat (Sosma) di desa binaan.",
    icon: <Flame className="w-5 h-5" />,
    url: "/struktur-organisasi/bpp",
    color: "from-red-500 to-orange-600",
    bgImage: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=400&q=60",
  },
  {
    id: "bk",
    name: "Bidang Kemahasiswaan (BK)",
    desc: "Pusat jaringan advokasi keluhan akademik, UKT, fasilitas kampus (Advok), serta pembinaan riset dan beasiswa (Penalaran & Keilmuan).",
    icon: <Award className="w-5 h-5" />,
    url: "/struktur-organisasi/bk",
    color: "from-emerald-500 to-teal-600",
    bgImage: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=400&q=60",
  },
  {
    id: "brkm",
    name: "Bidang Ruang Kreasi Mahasiswa (BRKM)",
    desc: "Mewadahi penyaluran minat bakat kesenian, keolahragaan mahasiswa (Seniora), serta pembinaan toleransi spiritual keagamaan (Kerohanian).",
    icon: <Heart className="w-5 h-5" />,
    url: "/struktur-organisasi/brkm",
    color: "from-pink-500 to-rose-600",
    bgImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=400&q=60",
  },
  {
    id: "kominfo",
    name: "Bidang Komunikasi & Informasi (Kominfo)",
    desc: "Pengelolaan branding digital kabinet, produksi multimedia (Deskre), serta penyebaran informasi satu pintu dan hubungan masyarakat (Humas).",
    icon: <HelpCircle className="w-5 h-5" />,
    url: "/struktur-organisasi/kominfo",
    color: "from-amber-500 to-yellow-600",
    bgImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=60",
  },
];

export default function DepartmentsPreview() {
  const navigate = useNavigate();
  const swiperRef = useRef(null);

  return (
    <section className="py-24 relative bg-white overflow-hidden" id="departemen">
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <div className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-center md:text-left">
            <span
              className="text-xs font-black tracking-[0.2em] uppercase text-[#000097] block mb-3 animate-pulse"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Kenal Lebih Dekat
            </span>
            <h2
              className="text-4xl md:text-5xl font-black text-[#000033] leading-tight"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Struktur & <span className="text-[#000097]">Departemen BEM</span>
            </h2>
          </div>
          
          {/* Custom Slider Navigation Controls */}
          <div className="flex justify-center md:justify-end gap-3 mt-6 md:mt-0">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Slide sebelumnya"
              className="w-12 h-12 rounded-full border border-slate-300 bg-white flex items-center justify-center text-[#000097] hover:bg-[#000097] hover:text-white hover:border-[#000097] transition-all active:scale-95 cursor-pointer shadow-sm"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Slide berikutnya"
              className="w-12 h-12 rounded-full border border-slate-300 bg-white flex items-center justify-center text-[#000097] hover:bg-[#000097] hover:text-white hover:border-[#000097] transition-all active:scale-95 cursor-pointer shadow-sm"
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
              640: { slidesPerView: 1.5, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
            className="pb-14 !overflow-visible"
          >
            {DEPARTMENTS.map((dept, index) => (
              <SwiperSlide key={dept.id} className="h-auto">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  onClick={() => navigate(dept.url)}
                  className="group cursor-pointer bg-white rounded-[2rem] p-5 border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-100/30 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden flex flex-col justify-between h-full min-h-[460px]"
                >
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                    style={{
                      backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
                      backgroundClip: 'border-box'
                    }}
                  />
                  
                  <div>
                    {/* Visual Photo Banner Container */}
                    <div className="relative h-48 rounded-2xl overflow-hidden mb-6 shadow-inner">
                      <img 
                        src={dept.bgImage} 
                        alt={dept.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 pointer-events-none" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#000033]/80 via-transparent to-transparent pointer-events-none" />
                      <div className={`absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-br ${dept.color} text-white flex items-center justify-center shadow-lg`}>
                        {dept.icon}
                      </div>
                    </div>

                    <h3 
                      className="text-lg font-black text-[#000033] mb-2 leading-snug group-hover:text-[#000097] transition-colors font-syne"
                    >
                      {dept.name}
                    </h3>
                    <p 
                      className="text-slate-500 text-xs md:text-sm leading-relaxed mb-6 font-dm"
                    >
                      {dept.desc}
                    </p>
                  </div>

                  <span className="text-xs font-black text-[#000097] inline-flex items-center gap-1.5 mt-auto font-syne uppercase tracking-wider font-semibold">
                    Pelajari Tupoksi & Pengurus
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1.5 transition-transform"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </span>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
