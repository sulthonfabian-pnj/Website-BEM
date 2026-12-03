import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { LuFlower2, LuArrowRight } from "react-icons/lu";
import logo from "../../assets/images/logo.png";

const documentationImages = [
  {
    url: "/images/forka/pra-forka-01.webp",
    tag: "Pra-FORKA",
    title: "Koordinasi Awal BEM & HMJ",
    desc: "Penyelarasan agenda dan pemetaan kebutuhan keilmuan antar Himpunan Mahasiswa Jurusan se-PNJ.",
  },
  {
    url: "/images/forka/forka-1-01.webp",
    tag: "FORKA 1",
    title: "Pembukaan Forum Keilmuan",
    desc: "Pembukaan resmi Forum Keilmuan (FORKA) 1 Kabinet Simpul Perubahan bersama perwakilan HMJ.",
  },
  {
    url: "/images/forka/forka-1-03.webp",
    tag: "FORKA 1",
    title: "FGD Persiapan Belmawa & PKM",
    desc: "Diskusi terfokus membahas strategi pendampingan proposal PKM dan pendataan dosen pembimbing.",
  },
  {
    url: "/images/forka/forka-1-05.webp",
    tag: "FORKA 1",
    title: "Pemaparan Program Kerja P&K",
    desc: "Sosialisasi kalender kegiatan keilmuan dan skema kolaborasi lintas 7 jurusan PNJ.",
  },
  {
    url: "/images/forka/forka-1-07.webp",
    tag: "FORKA 1",
    title: "Sinergi Delegasi Himpunan",
    desc: "Sesi tukar gagasan antardelegasi untuk memperkuat ekosistem riset dan inovasi kampus.",
  },
  {
    url: "/images/forka/forka-1-08.webp",
    tag: "FORKA 1",
    title: "Dialog Interaktif Mahasiswa",
    desc: "Menyerap masukan langsung terkait kendala pembinaan lomba dan karya ilmiah di tiap jurusan.",
  },
  {
    url: "/images/forka/forka-1-09.webp",
    tag: "FORKA 1",
    title: "Dokumentasi Bersama FORKA 1",
    desc: "Kebersamaan seluruh peserta dan panitia sebagai langkah awal kolaborasi satu periode.",
  },
  {
    url: "/images/forka/forka-2-01.webp",
    tag: "FORKA 2",
    title: "Kolaborasi Pusat Informasi",
    desc: "Membangun jalur distribusi informasi lomba, beasiswa, dan magang secara terpadu.",
  },
  {
    url: "/images/forka/forka-2-02.webp",
    tag: "FORKA 2",
    title: "Sinkronisasi Data Prestasi",
    desc: "Optimalisasi pendataan dan publikasi mahasiswa berprestasi PNJ tingkat nasional & internasional.",
  },
  {
    url: "/images/forka/forka-2-03.webp",
    tag: "FORKA 2",
    title: "Diskusi Strategi Publikasi",
    desc: "Merancang alur publikasi konten edukasi dan prestasi agar menjangkau seluruh IKM PNJ.",
  },
  {
    url: "/images/forka/forka-2-04.webp",
    tag: "FORKA 2",
    title: "Evaluasi Program Lintas Jurusan",
    desc: "Peninjauan capaian kolaborasi Departemen P&K bersama bidang keilmuan himpunan.",
  },
  {
    url: "/images/forka/forka-3-01.webp",
    tag: "FORKA 3",
    title: "Diskusi Strategis Ormawa",
    desc: "Membahas keseimbangan magang, perkuliahan, dan penguatan pendanaan kreatif ormawa.",
  },
  {
    url: "/images/forka/forka-3-02.webp",
    tag: "FORKA 3",
    title: "Ruang Aspirasi & Solusi",
    desc: "Merumuskan rekomendasi konkret dari hasil pembahasan bersama delegasi tujuh jurusan.",
  },
  {
    url: "/images/forka/forka-3-03.webp",
    tag: "FORKA 3",
    title: "Penguatan Jejaring Keilmuan",
    desc: "Mempererat komitmen kerja sama berkelanjutan antara BEM PNJ dan seluruh HMJ.",
  },
  {
    url: "/images/forka/pra-forka-02.webp",
    tag: "Pra-FORKA",
    title: "Persiapan Teknis & Konsolidasi",
    desc: "Pemantapan konsep diskusi dan materi panduan agar setiap forum berjalan berdampak.",
  },
];

export default function About() {
  const [activeCard, setActiveCard] = useState(null);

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
      transition: { staggerChildren: 0.12 },
    },
  };

  return (
    <>
      {/* Section 1: Mengenal BEM PNJ (White BG) */}
      <section
        id="about"
        className="py-16 md:py-24 bg-white overflow-hidden scroll-mt-20"
      >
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
                <img
                  src={logo}
                  alt="Logo BEM PNJ"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-[#5399EF] text-xs font-bold tracking-[0.2em] uppercase bg-[#5399EF]/10 px-3 py-1 rounded-full font-syne">
                  Mengenal BEM PNJ
                </span>
              </motion.div>

              <motion.h2
                variants={fadeUpVariant}
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#01002A] mb-6 leading-[1.1] font-syne"
              >
                Apa itu BEM PNJ?
              </motion.h2>

              <motion.div
                variants={fadeUpVariant}
                className="border-l-4 border-[#5399EF] pl-4 py-1 mb-6 text-left"
              >
                <h4 className="font-bold text-[#01002A] text-lg sm:text-xl leading-tight font-syne">
                  Badan Eksekutif Mahasiswa IKM PNJ
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium font-dm">
                  Organisasi kemahasiswaan eksekutif tertinggi di Politeknik
                  Negeri Jakarta
                </p>
              </motion.div>

              <motion.div
                variants={fadeUpVariant}
                className="space-y-4 mb-8 text-slate-600 text-sm sm:text-base leading-relaxed font-dm"
              >
                <p>
                  Badan Eksekutif Mahasiswa (BEM) Politeknik Negeri Jakarta
                  adalah lembaga eksekutif tertinggi dalam struktur organisasi
                  IKM PNJ yang berperan sebagai representasi utama mahasiswa.
                </p>
                <p>
                  Kami bergerak aktif dalam bidang advokasi, pengembangan
                  penalaran dan keilmuan, minat bakat, serta pengabdian
                  masyarakat guna menciptakan perubahan nyata.
                </p>
              </motion.div>

              <motion.div variants={fadeUpVariant}>
                <Link
                  to="/struktur-organisasi"
                  className="group flex items-center justify-between p-4 bg-[#f8fafc] border border-slate-200/80 rounded-2xl hover:bg-[#01002A] hover:border-[#01002A] transition-all duration-300 shadow-sm hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#01002A] group-hover:bg-[#f9d506] flex items-center justify-center shadow-sm shrink-0 text-[#f9d506] group-hover:text-[#01002A] transition-colors">
                      <LuFlower2 size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#01002A] group-hover:text-white text-sm sm:text-base transition-colors font-syne">
                        Kabinet Simpul Perubahan
                      </h4>
                      <p className="text-[11px] sm:text-xs text-slate-500 group-hover:text-blue-200/80 font-medium font-dm">
                        Pelajari visi, misi & struktur organisasi kabinet kami
                      </p>
                    </div>
                  </div>
                  <LuArrowRight className="text-[#5399EF] group-hover:text-[#f9d506] group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              </motion.div>
            </motion.div>

            {/* RIGHT: YouTube Profile Video */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl bg-[#01002A] border-4 border-slate-100"
            >
              <iframe
                src="https://www.youtube.com/embed/cHQBlqJ6NEc?si=-CNBJNzzQrM0W1u0"
                title="Video Profil BEM PNJ"
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Dokumentasi Kegiatan (Dark Navy BG, Masonry Grid, 1/3 Hover Overlay) */}
      <section
        className="pt-20 pb-20 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #01002A 0%, #081b4b 100%)",
        }}
      >
        {/* SVG Mesh Grid */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Header Dokumentasi Section */}
        <div className="text-center mb-12 px-5 relative z-10">
          <span className="text-xs font-black tracking-[0.2em] uppercase text-[#f9d506] block mb-2 font-syne">
            Kilas Aktivitas
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 font-syne">
            Dokumentasi Kegiatan BEM PNJ
          </h2>
          <p className="text-blue-100/70 text-sm max-w-xl mx-auto mb-5 font-dm">
            Rangkaian dokumentasi nyata sinergi BEM PNJ bersama Himpunan
            Mahasiswa Jurusan dalam forum dan agenda keilmuan 2026.
          </p>
          <div className="h-1.5 w-20 bg-[#5399EF] mx-auto rounded-full" />
        </div>

        {/* Masonry Grid Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 relative z-10">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6">
            {documentationImages.map((doc, idx) => {
              const isActive = activeCard === idx;
              return (
                <motion.div
                  key={doc.url}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 3) * 0.08,
                    ease: "easeOut",
                  }}
                  onClick={() => setActiveCard(isActive ? null : idx)}
                  className="break-inside-avoid mb-4 sm:mb-6 relative overflow-hidden rounded-2xl group cursor-pointer shadow-lg w-full border border-white/10 bg-[#01002A]"
                >
                  <img
                    src={doc.url}
                    alt={doc.title}
                    loading="lazy"
                    className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = "/images/forka/forka-1-01.webp";
                    }}
                  />

                  {/* Overlay transparan ~1/3 bagian bawah kartu sesuai Brief Website BEM */}
                  <div
                    className={`absolute inset-x-0 bottom-0 min-h-[34%] bg-gradient-to-t from-[#01002A]/95 via-[#01002A]/80 to-[#01002A]/45 backdrop-blur-[2px] border-t border-white/10 flex flex-col justify-end text-left p-4 sm:p-5 transition-all duration-300 ease-out pointer-events-none ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0"
                    }`}
                  >
                    <span className="text-[#f9d506] text-[10px] font-black tracking-[0.18em] uppercase block mb-1 font-syne">
                      {doc.tag}
                    </span>
                    <h3 className="text-white text-sm sm:text-base font-black font-syne leading-snug">
                      {doc.title}
                    </h3>
                    <p className="text-blue-100/80 text-xs font-dm leading-relaxed mt-1 line-clamp-2">
                      {doc.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}