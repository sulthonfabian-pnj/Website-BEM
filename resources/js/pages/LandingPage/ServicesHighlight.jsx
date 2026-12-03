import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  FileText,
  Trophy,
  Award,
  ArrowUpRight,
  Briefcase,
  Building2,
} from "lucide-react";

const highlightServices = [
  {
    title: "Tautan Akademik",
    badge: "Portal PNJ",
    desc: "Akses cepat SIAKAD/Academia, E-Learning, Perpustakaan Digital, Kalender Akademik, dan portal resmi kampus.",
    icon: GraduationCap,
    to: "/student-links?tab=links",
    accent: "text-[#5399EF] bg-[#5399EF]/10",
  },
  {
    title: "Pusat Unduhan",
    badge: "Dokumen Resmi",
    desc: "Unduh AD-ART IKM PNJ, Kajian GBHK 2026, Panduan & Template PKM 2026, hingga berkas resmi PENA.",
    icon: FileText,
    to: "/student-links?tab=documents",
    accent: "text-[#01002A] bg-[#f9d506]/25",
  },
  {
    title: "Info Beasiswa & Lomba",
    badge: "Peluang Aktif",
    desc: "Kumpulan info beasiswa terbaru, kompetisi ilmiah nasional/internasional, dan lowongan magang mahasiswa.",
    icon: Award,
    to: "/student-links?tab=scholarships",
    accent: "text-[#5399EF] bg-[#5399EF]/10",
  },
  {
    title: "Prestasi Mahasiswa",
    badge: "100+ Capaian",
    desc: "Jelajahi direktori capaian individu dan tim mahasiswa PNJ dari seluruh jurusan di kancah nasional & global.",
    icon: Trophy,
    to: "/prestasi",
    accent: "text-[#01002A] bg-[#f9d506]/25",
  },
];

const quickLinks = [
  { label: "Info Lomba Terbaru", to: "/student-links?tab=competitions", icon: Award },
  { label: "Info Magang", to: "/student-links?tab=internships", icon: Briefcase },
  { label: "Struktur Kabinet 2026", to: "/struktur-organisasi", icon: Building2 },
];

export default function ServicesHighlight() {
  return (
    <section
      id="layanan"
      className="py-20 bg-[#f8fafc] border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-black tracking-[0.2em] uppercase text-[#5399EF] block mb-2 font-syne">
              SIGAP PNJ • Akses Cepat
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#01002A] leading-tight font-syne">
              Layanan & Tautan{" "}
              <span className="text-[#5399EF]">Penting Mahasiswa</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link
              to="/student-links"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#01002A] text-white hover:bg-[#5399EF] hover:text-[#01002A] transition-all text-xs sm:text-sm font-bold font-syne shadow-sm"
            >
              Buka Pusat Layanan
              <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>

        {/* 4 Kartu Highlight Layanan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlightServices.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <Link
                  to={item.to}
                  className="group flex flex-col h-full bg-white border border-slate-200/80 rounded-2xl p-6 hover:border-[#5399EF]/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.accent}`}
                    >
                      <Icon size={22} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-[#01002A] font-syne">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-[#01002A] group-hover:text-[#5399EF] transition-colors mb-2 font-syne">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-dm flex-1 mb-5">
                    {item.desc}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#01002A] group-hover:text-[#5399EF] font-syne">
                    Akses Sekarang
                    <ArrowUpRight
                      size={14}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Pintasan Tambahan */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-6 border-t border-slate-200/80">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-syne mr-1">
            Pintasan Lainnya:
          </span>
          {quickLinks.map((q) => {
            const Icon = q.icon;
            return (
              <Link
                key={q.label}
                to={q.to}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#01002A] hover:border-[#5399EF] hover:text-[#5399EF] transition-colors font-dm"
              >
                <Icon size={14} className="text-[#5399EF]" />
                {q.label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}