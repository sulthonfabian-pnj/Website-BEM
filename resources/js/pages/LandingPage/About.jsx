import React, { useState } from "react";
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
    url: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Aksi Sosial & Pengabdian Masyarakat",
    desc: "Implementasi Tri Dharma Perguruan Tinggi secara nyata langsung di tengah masyarakat."
  },
  {
    url: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=60",
    title: "Kajian Isu & Diskusi Publik",
    desc: "Membahas secara kritis kebijakan strategis demi kemajuan mahasiswa dan bangsa."
  },
  {
    url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Pengembangan Minat Bakat",
    desc: "Mewadahi kreativitas, kesenian, dan keolahragaan IKM Politeknik Negeri Jakarta."
  },
  {
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=60",
    title: "Latihan Kepemimpinan Mahasiswa",
    desc: "Pembekalan karakter kepemimpinan bagi pengurus organisasi mahasiswa PNJ."
  },
  {
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&h=850&q=80",
    title: "Forum Sinergi IKM PNJ",
    desc: "Membuka ruang diskusi interaktif antara BEM PNJ dengan seluruh perwakilan UKM dan Himpunan."
  },
  {
    url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=60",
    title: "Pemberdayaan Desa Binaan",
    desc: "Program pendampingan dan pembinaan masyarakat desa secara berkelanjutan oleh mahasiswa PNJ."
  },
  {
    url: "https://images.unsplash.com/photo-1498243691581-b148c3766a46?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Delegasi Prestasi Mahasiswa",
    desc: "Apresiasi dan dukungan penuh bagi delegasi IKM PNJ dalam kancah nasional dan internasional."
  },
  {
    url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=60",
    title: "Aksi Peduli Lingkungan",
    desc: "Gerakan penanaman pohon dan kebersihan pesisir demi menjaga kelestarian bumi."
  },
  {
    url: "https://images.unsplash.com/photo-1523580494863-6f30312245d5?auto=format&fit=crop&w=800&q=60",
    title: "Apresiasi Wisudawan PNJ",
    desc: "Pelepasan lulusan terbaik Politeknik Negeri Jakarta yang siap berkontribusi untuk negeri."
  },
  {
    url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Workshop & Kelas Edukasi",
    desc: "Menyelenggarakan pelatihan hard skills dan soft skills secara gratis untuk IKM PNJ."
  },
  {
    url: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=60",
    title: "Sinergi Kabinet & Evaluasi",
    desc: "Pertemuan berkala pengurus BEM PNJ demi menjaga profesionalitas kerja."
  },
  {
    url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&h=850&q=80",
    title: "Audiensi dengan Manajemen PNJ",
    desc: "Menyalurkan aspirasi dan berdiskusi kritis bersama jajaran pimpinan Politeknik Negeri Jakarta."
  },
  {
    url: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&fit=crop&w=800&q=60",
    title: "Penyuluhan & Bakti Sosial",
    desc: "Meningkatkan literasi dan kesehatan warga di wilayah desa binaan BEM PNJ."
  },
  {
    url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&h=800&q=80",
    title: "Kanal Media & Pers Mahasiswa",
    desc: "Pusat informasi dan penyebaran konten edukatif yang aktual bagi seluruh mahasiswa."
  }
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
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <>
      {/* Section 1: Mengenal BEM PNJ (White BG) */}
      <section id="about" className="py-16 md:py-24 bg-white overflow-hidden scroll-mt-20">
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
                src="https://www.youtube.com/embed/cHQBlqJ6NEc?si=-CNBJNzzQrM0W1u0" 
                title="YouTube video player" 
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              >
              </iframe>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Section 2: Dokumentasi Kegiatan (Blue BG, Pinterest/Masonry Grid, rounded-none) */}
      <section className="pt-20 pb-0 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #01002A 0%, #081b4b 100%)" }}>
        {/* SVG Mesh Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }} />

        {/* Header Dokumentasi Section */}
        <div className="text-center mb-12 px-5 relative z-10">
          <span 
            className="text-xs font-black tracking-[0.2em] uppercase text-[#5399EF] block mb-2"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Kilas Aktivitas
          </span>
          <h2
            className="text-3xl md:text-4xl font-black text-white mb-4 font-syne"
          >
            Dokumentasi Kegiatan BEM PNJ
          </h2>
          <div className="h-1.5 w-20 bg-[#5399EF] mx-auto rounded-full"></div>
        </div>

        {/* Pinterest Masonry Bento Grid Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 relative max-h-[820px] lg:max-h-[1400px] overflow-hidden z-10">
          <div className="columns-2 sm:columns-3 gap-4 sm:gap-6">
            {documentationImages.map((doc, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: "easeOut" }}
                onClick={() => setActiveCard(activeCard === idx ? null : idx)}
                className="break-inside-avoid mb-4 sm:mb-6 relative overflow-hidden rounded-2xl group cursor-pointer shadow-lg w-full border border-white/5"
              >
                 {/* Image Background */}
                 <img
                   src={doc.url}
                   alt={doc.title}
                   className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                   onError={(e) => {
                     e.target.src = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=60";
                   }}
                 />

                 {/* Hover Reveal Overlay with Text */}
                 <div className={`absolute inset-0 bg-gradient-to-t from-[#01002A] via-[#01002A]/75 to-transparent flex flex-col justify-end text-left p-4 sm:p-6 transition-all duration-500 ease-in-out pointer-events-none ${
                   activeCard === idx ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                 }`}>
                   <span className="text-[#f9d506] text-[9px] sm:text-xs font-black tracking-[0.2em] uppercase block mb-1.5 font-syne">
                     Aktivitas BEM PNJ
                   </span>
                  <h3 className="text-white text-xs sm:text-lg font-black font-syne leading-tight uppercase tracking-wider">
                    {doc.title}
                  </h3>
                  <p className="text-slate-300 text-[10px] sm:text-xs font-dm leading-relaxed mt-1 sm:mt-2 line-clamp-2">
                    {doc.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section Bottom fade shadow overlay (Outside the grid to span full-width) */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#01002A] via-[#01002A]/90 to-transparent pointer-events-none z-20" />
      </section>
    </>
  );
}
