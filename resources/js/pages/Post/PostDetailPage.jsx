import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, User, ExternalLink, FileText } from "lucide-react";
import GuestLayouts from "../../components/layout/GuestLayout";
import { usePost } from "../../hooks/usePosts";
import BlockNoteRenderer from "../../components/BlockNoteRender";

export default function PostDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const { data: post, isLoading, isError } = usePost(slug);

  const getCategoryTheme = (category) => {
    switch (category) {
      case "Orasi":
        return { label: "Kajian Strategis", color: "#01002A", bg: "rgba(1,0,42,0.08)", icon: "📢" };
      case "Prestasi":
        return { label: "Prestasi", color: "#b45309", bg: "rgba(249,213,6,0.22)", icon: "🏆" };
      case "Event":
        return { label: "Event & Kegiatan", color: "#059669", bg: "rgba(16,185,129,0.12)", icon: "📅" };
      default:
        return { label: "Berita BEM PNJ", color: "#5399EF", bg: "rgba(83,153,239,0.12)", icon: "📰" };
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "TBA";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <GuestLayouts>
        <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center pt-20 gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-[#5399EF] border-t-transparent rounded-full animate-spin" />
          </div>
          <p className="text-slate-500 text-sm font-medium font-dm animate-pulse">
            Memuat publikasi...
          </p>
        </div>
      </GuestLayouts>
    );
  }

  if (isError || !post) {
    return (
      <GuestLayouts>
        <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center pt-20 px-4 gap-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center">
            <FileText size={28} />
          </div>
          <h2 className="text-2xl font-black text-[#01002A] font-syne">
            Publikasi Tidak Ditemukan
          </h2>
          <p className="text-sm text-slate-500 max-w-md font-dm">
            Artikel yang Anda cari mungkin telah dipindahkan atau tautannya tidak tersedia.
          </p>
          <button
            onClick={() => navigate("/posts")}
            className="mt-2 px-6 py-3 bg-[#01002A] text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-[#5399EF] transition-colors cursor-pointer font-syne"
          >
            Kembali ke Daftar Publikasi
          </button>
        </div>
      </GuestLayouts>
    );
  }

  const theme = getCategoryTheme(post.category);

  return (
    <GuestLayouts>
      <div className="min-h-screen bg-[#f8fafc] pt-28 pb-24 px-4 sm:px-6 lg:px-8 text-left">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/posts")}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#5399EF] transition-colors mb-7 cursor-pointer outline-none font-syne"
          >
            <ArrowLeft size={16} />
            Kembali ke Pusat Publikasi
          </button>

          <article className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 p-6 sm:p-10 md:p-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full font-syne"
                  style={{
                    color: theme.color,
                    background: theme.bg,
                  }}
                >
                  <span>{theme.icon}</span>
                  {theme.label}
                </span>

                {post.type && (
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full font-syne">
                    {post.type}
                  </span>
                )}

                {post.event_date && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full font-dm">
                    <Calendar size={13} />
                    Pelaksanaan: {formatDate(post.event_date)}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl md:text-[2.65rem] font-black leading-[1.18] mb-5 text-[#01002A] font-syne">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 pb-7 mb-8 border-b border-slate-100 font-dm">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#01002A]">
                  <User size={14} className="text-[#5399EF]" />
                  BEM PNJ — Kabinet Simpul Perubahan
                </span>
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#5399EF]" />
                  Dipublikasikan {formatDate(post.created_at)}
                </span>
              </div>
            </motion.div>

            {post.thumbnail && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.45 }}
                className="w-full aspect-[16/9] rounded-2xl overflow-hidden mb-10 bg-slate-100 border border-slate-100 shadow-md shadow-slate-100"
              >
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/images/forka/forka-1-04.webp";
                  }}
                />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.45 }}
              className="bg-white"
            >
              <BlockNoteRenderer content={post.content} />

              {post.link && (
                <div className="mt-10 pt-6 border-t border-slate-100">
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#01002A] hover:bg-[#5399EF] text-white text-xs font-bold uppercase tracking-wider transition-colors font-syne"
                  >
                    Buka Dokumen / Tautan Terkait
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </motion.div>
          </article>
        </div>
      </div>
    </GuestLayouts>
  );
}
