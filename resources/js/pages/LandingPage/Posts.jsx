import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { usePosts } from "../../hooks/usePosts";
import PostCard from "../../components/PostCard";

export default function Posts() {
  const navigate = useNavigate();

  const {
    data: responseData,
    isLoading,
    isError,
  } = usePosts({
    per_page: 20,
    scope: "public",
  });

  const rawPosts = responseData?.data || [];

  // Langsung filter yang berstatus Published dan ambil 5 data pertama
  const finalPosts = rawPosts
    .filter((post) => post.status === "Published")
    .slice(0, 5);

  const formatDate = (dateStr) => {
    if (!dateStr) return "TBA";
    const d = new Date(dateStr);
    return d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section
      id="posts"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div
              className="text-xs font-bold tracking-[0.18em] uppercase mb-3"
              style={{ fontFamily: "'Syne', sans-serif", color: "#000097" }}
            >
              Publikasi BEM PNJ
            </div>
            <h2
              className="text-4xl sm:text-5xl font-black max-w-xl"
              style={{ fontFamily: "'Syne', sans-serif", color: "#000033" }}
            >
              Informasi <span style={{ color: "#000097" }}>Terbaru</span>
            </h2>
          </motion.div>
        </div>

        {isLoading && (
          <div className="py-20 flex flex-col items-center justify-center text-blue-500">
            <Loader2 className="animate-spin mb-3" size={32} />
            <p className="text-sm text-slate-500 font-medium">
              Memuat data publikasi terbaru...
            </p>
          </div>
        )}

        {isError && (
          <div className="py-20 text-center text-red-500 font-medium">
            Gagal memuat publikasi.
          </div>
        )}

        {!isLoading && !isError && finalPosts.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sisi Kiri: Featured Post (Berita Utama) */}
            <div className="lg:col-span-7 flex flex-col">
              {(() => {
                const featured = finalPosts[0];
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onClick={() => navigate(`/posts/${featured.slug}`)}
                    className="group cursor-pointer flex flex-col h-full bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden relative">
                      <img
                        src={featured.thumbnail || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=60&w=800"}
                        alt={featured.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=60&w=800";
                        }}
                      />
                      <span className="absolute top-4 left-4 bg-[#01002A] text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-xl font-syne">
                        {featured.category === 'Orasi' ? 'Kajian' : featured.category}
                      </span>
                    </div>
                    <div className="p-6 md:p-8 flex flex-col flex-1">
                      <div className="text-slate-400 text-xs font-semibold mb-3 flex items-center gap-2 font-dm">
                        <span>{featured.creator_name || "BEM PNJ"}</span>
                        <span>•</span>
                        <span>{formatDate(featured.created_at)}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-[#01002A] mb-4 group-hover:text-[#5399EF] transition-colors leading-tight font-syne">
                        {featured.title}
                      </h3>
                      <p className="text-slate-500 text-sm md:text-base leading-relaxed font-dm mb-6 flex-1 line-clamp-3">
                        {featured.excerpt || "Baca kajian dan informasi selengkapnya terkait publikasi resmi BEM PNJ."}
                      </p>
                      <span className="text-sm font-bold text-[#000097] group-hover:translate-x-1.5 transition-transform inline-flex items-center gap-2 font-syne">
                        Baca Selengkapnya 
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                      </span>
                    </div>
                  </motion.div>
                );
              })()}
            </div>

            {/* Sisi Kanan: Daftar Berita Populer/Terbaru */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h3 className="text-xs font-black text-[#01002A] uppercase tracking-[0.2em] mb-2 font-syne flex items-center gap-2">
                <span>⚡</span> Berita Terbaru Lainnya
              </h3>
              {finalPosts.slice(1).map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => navigate(`/posts/${post.slug}`)}
                  className="group cursor-pointer flex gap-4 p-4 bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-2xl transition-all duration-300 hover:shadow-md"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-slate-100 rounded-xl overflow-hidden relative">
                    <img
                      src={post.thumbnail || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=60&w=400"}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=60&w=400";
                      }}
                    />
                  </div>
                  <div className="flex flex-col justify-between py-1 flex-1">
                    <div>
                      <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-[#000097] uppercase tracking-wide font-syne mb-1">
                        <span>{post.category === 'Orasi' ? 'Kajian' : post.category}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-400 font-medium normal-case font-dm">{formatDate(post.created_at)}</span>
                      </div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#01002A] group-hover:text-[#5399EF] transition-colors line-clamp-2 leading-snug font-syne">
                        {post.title}
                      </h4>
                    </div>
                    <span className="text-xs font-bold text-[#01002A] group-hover:text-[#000097] inline-flex items-center gap-1 font-syne">
                      Baca Berita 
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {!isLoading && !isError && finalPosts.length === 0 && (
          <div className="py-20 text-center text-slate-400 border-2 border-dashed border-slate-100 rounded-2xl">
            Belum ada publikasi terbaru saat ini.
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <button
            onClick={() => navigate("/posts")}
            className="inline-flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              fontFamily: "'Syne', sans-serif",
              color: "#000097",
              border: "1.5px solid rgba(0,0,151,0.3)",
              background: "rgba(0,0,151,0.05)",
            }}
          >
            Lihat Semua Publikasi
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
