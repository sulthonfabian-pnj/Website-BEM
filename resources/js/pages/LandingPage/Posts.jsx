import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { usePosts } from "../../hooks/usePosts";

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
    <section id="posts" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-xs font-black tracking-[0.2em] uppercase mb-3 font-syne text-[#5399EF]">
              Publikasi BEM PNJ
            </div>
            <h2 className="text-3xl sm:text-5xl font-black max-w-xl font-syne text-[#01002A]">
              Informasi <span className="text-[#5399EF]">Terbaru</span>
            </h2>
          </motion.div>
        </div>

        {isLoading && (
          <div className="py-20 flex flex-col items-center justify-center text-[#5399EF]">
            <Loader2 className="animate-spin mb-3" size={32} />
            <p className="text-sm text-slate-500 font-medium font-dm">
              Memuat data publikasi terbaru...
            </p>
          </div>
        )}

        {isError && (
          <div className="py-20 text-center text-red-500 font-medium font-dm">
            Gagal memuat publikasi.
          </div>
        )}

        {!isLoading && !isError && finalPosts.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sisi Kiri: Featured Post */}
            <div className="lg:col-span-7 flex flex-col">
              {(() => {
                const featured = finalPosts[0];
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onClick={() => navigate(`/posts/${featured.slug}`)}
                    className="group cursor-pointer flex flex-col h-full bg-[#f8fafc] border border-slate-200/70 rounded-3xl overflow-hidden hover:shadow-xl hover:border-[#5399EF]/40 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden relative">
                      <img
                        src={featured.thumbnail || "/images/forka/forka-1-02.webp"}
                        alt={featured.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = "/images/forka/forka-1-02.webp";
                        }}
                      />
                      <span className="absolute top-4 left-4 bg-[#01002A] text-[#f9d506] text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-xl font-syne border border-white/10">
                        {featured.category === "Orasi"
                          ? "Kajian"
                          : featured.category}
                      </span>
                    </div>
                    <div className="p-6 md:p-8 flex flex-col flex-1">
                      <div className="text-slate-500 text-xs font-semibold mb-3 flex items-center gap-2 font-dm">
                        <span>{featured.creator_name || "BEM PNJ"}</span>
                        <span>•</span>
                        <span>{formatDate(featured.created_at)}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-[#01002A] mb-4 group-hover:text-[#5399EF] transition-colors leading-tight font-syne">
                        {featured.title}
                      </h3>
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed font-dm mb-6 flex-1 line-clamp-3">
                        {featured.excerpt ||
                          "Baca kajian dan informasi selengkapnya terkait publikasi resmi BEM PNJ."}
                      </p>
                      <span className="text-sm font-bold text-[#01002A] group-hover:text-[#5399EF] group-hover:translate-x-1.5 transition-all inline-flex items-center gap-2 font-syne">
                        Baca Selengkapnya
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </span>
                    </div>
                  </motion.div>
                );
              })()}
            </div>

            {/* Sisi Kanan: Daftar Berita Terbaru Lainnya */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h3 className="text-xs font-black text-[#01002A] uppercase tracking-[0.2em] mb-2 font-syne flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#f9d506]" />
                Berita Terbaru Lainnya
              </h3>
              {finalPosts.slice(1).map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => navigate(`/posts/${post.slug}`)}
                  className="group cursor-pointer flex gap-4 p-4 bg-[#f8fafc] hover:bg-white border border-slate-200/70 hover:border-[#5399EF]/50 rounded-2xl transition-all duration-300 hover:shadow-md"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-slate-100 rounded-xl overflow-hidden relative">
                    <img
                      src={post.thumbnail || "/images/forka/forka-2-02.webp"}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = "/images/forka/forka-2-02.webp";
                      }}
                    />
                  </div>
                  <div className="flex flex-col justify-between py-1 flex-1">
                    <div>
                      <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-[#5399EF] uppercase tracking-wide font-syne mb-1">
                        <span>
                          {post.category === "Orasi" ? "Kajian" : post.category}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-400 font-medium normal-case font-dm">
                          {formatDate(post.created_at)}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#01002A] group-hover:text-[#5399EF] transition-colors line-clamp-2 leading-snug font-syne">
                        {post.title}
                      </h4>
                    </div>
                    <span className="text-xs font-bold text-[#01002A] group-hover:text-[#5399EF] inline-flex items-center gap-1 font-syne">
                      Baca Berita
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {!isLoading && !isError && finalPosts.length === 0 && (
          <div className="py-20 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl font-dm">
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
            className="inline-flex items-center gap-2 text-sm font-bold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer font-syne text-[#01002A] border border-[#01002A]/20 bg-[#f8fafc] hover:bg-[#01002A] hover:text-white"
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