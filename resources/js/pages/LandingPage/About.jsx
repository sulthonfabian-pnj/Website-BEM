import React from "react";
import { motion } from "framer-motion";
import { LuBuilding2, LuPlay, LuFlower2, LuArrowRight } from "react-icons/lu"; 
import logo from "../../assets/images/logo.png";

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
                width="560" 
                height="315" 
                src="https://www.youtube.com/embed/cHQBlqJ6NEc?si=-CNBJNzzQrM0W1u0" 
                title="YouTube video player" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
              </iframe>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section 2: Dokumentasi Kegiatan (White BG, Hover Left 1/3 Reveal Overlay) */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Header Dokumentasi Section */}
        <div className="text-center mb-12 px-5 relative z-10">
          <span 
            className="text-xs font-black tracking-[0.2em] uppercase text-[#000097] block mb-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Kilas Aktivitas
          </span>
          <h2
            className="text-3xl md:text-4xl font-black text-[#01002A] mb-4 font-syne"
          >
            Dokumentasi Kegiatan BEM PNJ
          </h2>
          <div className="h-1.5 w-20 bg-[#000097] mx-auto rounded-full"></div>
        </div>

        {/* Bento Grid Dokumentasi - 12 columns responsive layout */}
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {documentationImages.map((doc, idx) => {
              // Custom span sizes for Bento Grid look
              const gridSpans = [
                "md:col-span-7 h-[340px]", // Rapat Kerja
                "md:col-span-5 h-[340px]", // Aksi Sosial
                "md:col-span-5 h-[320px]", // Kajian Isu
                "md:col-span-7 h-[320px]"  // Minat Bakat
              ];
              const spanClass = gridSpans[idx] || "md:col-span-6 h-[320px]";

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                  className={`relative overflow-hidden rounded-[2.5rem] group cursor-pointer shadow-lg border border-slate-100/60 ${spanClass}`}
                >
                  {/* Image Background */}
                  <img
                    src={doc.url}
                    alt={doc.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                  />

                  {/* Gradient Overlay Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#02012d]/95 via-[#02012d]/45 to-transparent pointer-events-none" />

                  {/* Content Container (Bottom-Left aligned) */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col justify-end text-left pointer-events-none">
                    <span className="text-[#f9d506] text-[10px] md:text-xs font-black tracking-[0.2em] uppercase block mb-1.5 font-syne">
                      Aktivitas BEM PNJ
                    </span>
                    <h3 className="text-white text-lg md:text-xl lg:text-2xl font-black font-syne leading-tight uppercase tracking-wider">
                      {doc.title}
                    </h3>
                    
                    {/* Description - Slides up and fades in on Hover */}
                    <p className="text-slate-300 text-xs md:text-sm font-dm leading-relaxed mt-0 max-h-0 opacity-0 overflow-hidden group-hover:max-h-20 group-hover:opacity-100 group-hover:mt-2 transition-all duration-500 ease-in-out">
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
