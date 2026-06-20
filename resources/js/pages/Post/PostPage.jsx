import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GuestLayouts from "../../components/layout/GuestLayout";
import { usePosts } from "../../hooks/usePosts";
import PostCard from "../../components/PostCard";
import { Search, X, FileText } from "lucide-react";

// PRESTASI DIHAPUS DARI SINI
const CATEGORIES = [
  { value: "All", label: "Semua", icon: "✦" },
  { value: "News", label: "News", icon: "📰" },
  { value: "Orasi", label: "Kajian", icon: "📢" },
  { value: "Events", label: "Event", icon: "🗓" },
];

const PER_PAGE_OPTIONS = [10, 20, 50];

function PostPage() {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setPage(1);
    }, 450);
    return () => clearTimeout(t);
  }, [searchInput]);

  const queryParams = {
    page,
    per_page: perPage,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(category !== "All" && { category }),
  };

  const { data, isLoading, isError } = usePosts(queryParams);
  const posts = data?.data || [];
  const meta = data?.meta || {};

  const formatDate = (dateStr) => {
    if (!dateStr) return "TBA";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const pageNums = meta.last_page
    ? Array.from({ length: meta.last_page }, (_, i) => i + 1)
        .filter(
          (p) => p === 1 || p === meta.last_page || Math.abs(p - page) <= 1,
        )
        .reduce((acc, p, idx, arr) => {
          if (idx > 0 && p - arr[idx - 1] > 1) acc.push("…");
          acc.push(p);
          return acc;
        }, [])
    : [];

  return (
    <GuestLayouts>
      <div className="min-h-screen bg-[#f8fafc]">
        <div className="pt-32 pb-12 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #01002A 0%, #070e24 100%)" }}>
          {/* SVG Mesh Grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }} />
          
          {/* Glowing blur */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
            <div className="mb-6">
              <span className="text-xs font-black tracking-[0.2em] uppercase text-[#5399EF] block mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                Pusat Publikasi
              </span>
              <h1 className="text-3xl md:text-4xl font-black text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                Berita & <span className="text-[#5399EF]">Kajian Resmi</span>
              </h1>
            </div>

            {/* BAGIAN ATAS: FILTER & SEARCH */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Filter Kategori */}
              <div
                className="flex flex-wrap gap-2 items-center p-2 rounded-2xl w-full md:w-auto bg-white/5 border border-white/10"
              >
                {CATEGORIES.map(({ value, label, icon }) => {
                  const active = category === value;
                  return (
                    <button
                      key={value}
                      onClick={() => {
                        setCategory(value);
                        setPage(1);
                      }}
                      className="inline-flex flex-1 md:flex-none justify-center items-center gap-1.5 px-3.5 py-2 md:py-1.5 rounded-xl md:rounded-full text-xs font-bold transition-all duration-200"
                      style={{
                        fontFamily: "'Syne',sans-serif",
                        color: active ? "#01002A" : "rgba(255,255,255,0.7)",
                        background: active ? "#fff" : "transparent",
                        boxShadow: active
                          ? "0 3px 12px rgba(255,255,255,0.18)"
                          : "none",
                      }}
                    >
                      <span className="text-sm hidden sm:inline">{icon}</span>{" "}
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Kotak Pencarian */}
              <div className="w-full md:w-[320px] relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search size={16} className="text-slate-400" />
                </div>
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Cari postingan..."
                  className="w-full pl-10 pr-10 py-3 md:py-2.5 rounded-2xl md:rounded-xl text-sm outline-none border border-white/15 bg-white/10 text-white placeholder:text-slate-400 focus:bg-white focus:text-[#01002A] focus:border-[#5399EF] focus:ring-4 focus:ring-blue-500/10 transition-all"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
                {searchInput && (
                  <button
                    onClick={() => setSearchInput("")}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {debouncedSearch && (
              <p
                className="text-xs mt-4 text-blue-200/80"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                Menampilkan hasil untuk{" "}
                <span className="font-semibold text-white">
                  "{debouncedSearch}"
                </span>
              </p>
            )}
          </div>
        </div>


        <div className="max-w-7xl mx-auto px-5 md:px-0">
          <div
            className="h-px mt-2"
            style={{
              background:
                "linear-gradient(90deg,rgba(83,153,239,0.3),rgba(1,0,42,0.05))",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto pt-8 pb-24 px-5 md:px-0">
          {isLoading && (
            <div className="py-20 flex flex-col items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(83,153,239,0.1)" }}
              >
                <svg
                  className="animate-spin"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5399EF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
              </div>
              <p
                className="text-sm"
                style={{
                  fontFamily: "'DM Sans',sans-serif",
                  color: "rgba(1,0,42,0.4)",
                }}
              >
                Memuat postingan...
              </p>
            </div>
          )}

          {isError && (
            <div className="py-20 text-center">
              <p
                className="text-sm font-semibold text-red-500"
                style={{ fontFamily: "'DM Sans',sans-serif" }}
              >
                Gagal memuat postingan. Silakan coba lagi.
              </p>
            </div>
          )}

          {!isLoading && !isError && (
            <div>
              {posts.length > 0 ? (
                (page === 1 && !debouncedSearch && category === "All") ? (
                  <div className="space-y-12">
                    {/* Top Section: News Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left: Featured Post */}
                      <div className="lg:col-span-7 flex flex-col">
                        {(() => {
                          const featured = posts[0];
                          return (
                            <div
                              onClick={() => navigate(`/posts/${featured.slug}`)}
                              className="group cursor-pointer flex flex-col h-full bg-white border border-slate-100/60 rounded-[2rem] overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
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
                                <span className="text-sm font-bold text-[#5399EF] group-hover:translate-x-1.5 transition-transform inline-flex items-center gap-2 font-syne">
                                  Baca Selengkapnya 
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                                </span>
                              </div>
                            </div>
                          );
                        })()}
                      </div>

                      {/* Right: 4 smaller posts */}
                      <div className="lg:col-span-5 flex flex-col gap-4">
                        <h3 className="text-xs font-black text-[#01002A] uppercase tracking-[0.2em] mb-2 font-syne flex items-center gap-2">
                          <span>⚡</span> Berita Terbaru Lainnya
                        </h3>
                        {posts.slice(1, 5).map((post, idx) => (
                          <div
                            key={post.id}
                            onClick={() => navigate(`/posts/${post.slug}`)}
                            className="group cursor-pointer flex gap-4 p-4 bg-white hover:bg-slate-50/30 border border-slate-100/60 rounded-2xl transition-all duration-300 hover:shadow-md"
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
                                <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-[#5399EF] uppercase tracking-wide font-syne mb-1">
                                  <span>{post.category === 'Orasi' ? 'Kajian' : post.category}</span>
                                  <span className="text-slate-300">•</span>
                                  <span className="text-slate-400 font-medium normal-case font-dm">{formatDate(post.created_at)}</span>
                                </div>
                                <h4 className="text-sm sm:text-base font-extrabold text-[#01002A] group-hover:text-[#5399EF] transition-colors line-clamp-2 leading-snug font-syne">
                                  {post.title}
                                </h4>
                              </div>
                              <span className="text-xs font-bold text-[#01002A] group-hover:text-[#5399EF] inline-flex items-center gap-1 font-syne">
                                Baca Berita 
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Section: Remaining Posts */}
                    {posts.length > 5 && (
                      <div className="space-y-6 pt-10 border-t border-slate-100">
                        <h3 className="text-xl font-black text-[#01002A] font-syne">Arsip Berita & Kajian</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                          {posts.slice(5).map((post, index) => (
                            <PostCard
                              key={post.id || post.slug}
                              post={{
                                title: post.title,
                                slug: post.slug,
                                desc: post.short_description,
                                author: post.creator_name || "Admin",
                                date: formatDate(post.created_at),
                                category: post.category,
                                thumbnail: post.thumbnail,
                                status: post.status,
                              }}
                              index={index}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {posts.map((post, index) => (
                      <PostCard
                        key={post.id || post.slug}
                        post={{
                          title: post.title,
                          slug: post.slug,
                          desc: post.short_description,
                          author: post.creator_name || "Admin",
                          date: formatDate(post.created_at),
                          category: post.category,
                          thumbnail: post.thumbnail,
                          status: post.status,
                        }}
                        index={index}
                      />
                    ))}
                  </div>
                )
              ) : (
                <div
                  className="mt-4 py-20 flex flex-col items-center gap-3 rounded-2xl text-center"
                  style={{
                    background: "rgba(83,153,239,0.03)",
                    border: "1.5px dashed rgba(83,153,239,0.18)",
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: "rgba(83,153,239,0.09)" }}
                  >
                    <FileText size={24} style={{ color: "#5399EF" }} />
                  </div>
                  <p
                    className="text-sm font-bold"
                    style={{
                      fontFamily: "'Syne',sans-serif",
                      color: "rgba(1,0,42,0.5)",
                    }}
                  >
                    {debouncedSearch
                      ? `Tidak ada postingan cocok dengan "${debouncedSearch}"`
                      : "Belum ada postingan yang ditemukan."}
                  </p>
                  {(debouncedSearch || category !== "All") && (
                    <button
                      onClick={() => {
                        setSearchInput("");
                        setCategory("All");
                      }}
                      className="text-xs font-bold hover:underline mt-1"
                      style={{
                        color: "#5399EF",
                        fontFamily: "'Syne',sans-serif",
                      }}
                    >
                      Reset filter
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* BAGIAN BAWAH: INFO HALAMAN, PER PAGE & PAGINATION */}
          {!isLoading && !isError && posts.length > 0 && (
            <div className="mt-16 flex flex-col lg:flex-row items-center justify-between gap-6 border-t border-slate-100 pt-8">
              <div className="flex items-center gap-4">
                <select
                  value={perPage}
                  onChange={(e) => {
                    setPerPage(Number(e.target.value));
                    setPage(1);
                  }}
                  className="text-xs font-bold rounded-xl px-4 py-2.5 outline-none cursor-pointer transition-all"
                  style={{
                    fontFamily: "'Syne',sans-serif",
                    color: "#01002A",
                    background: "#f7f9fc",
                    border: "1.5px solid rgba(1,0,42,0.07)",
                    appearance: "none",
                  }}
                >
                  {PER_PAGE_OPTIONS.map((n) => (
                    <option key={n} value={n}>
                      Tampilkan {n} baris
                    </option>
                  ))}
                </select>

                <span
                  className="text-sm hidden sm:block"
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    color: "rgba(1,0,42,0.4)",
                  }}
                >
                  Menampilkan{" "}
                  <strong style={{ color: "#01002A" }}>{posts.length}</strong>{" "}
                  postingan
                </span>
              </div>

              {meta?.last_page > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
                      fontFamily: "'Syne',sans-serif",
                      background: page === 1 ? "#f3f4f6" : "#01002A",
                      color: page === 1 ? "#9ca3af" : "#fff",
                    }}
                  >
                    ← Prev
                  </button>

                  <div className="flex items-center gap-1 hidden sm:flex">
                    {pageNums.map((p, i) =>
                      p === "…" ? (
                        <span
                          key={`dot-${i}`}
                          className="px-2 text-sm"
                          style={{ color: "rgba(1,0,42,0.3)" }}
                        >
                          …
                        </span>
                      ) : (
                        <button
                          key={p}
                          onClick={() => setPage(p)}
                          className="w-9 h-9 rounded-xl text-sm font-bold transition-all"
                          style={{
                            fontFamily: "'Syne',sans-serif",
                            background: p === page ? "#5399EF" : "transparent",
                            color: p === page ? "#fff" : "rgba(1,0,42,0.55)",
                            border:
                              p === page
                                ? "none"
                                : "1px solid rgba(1,0,42,0.05)",
                          }}
                        >
                          {p}
                        </button>
                      ),
                    )}
                  </div>

                  <button
                    onClick={() =>
                      setPage((p) => (p < meta.last_page ? p + 1 : p))
                    }
                    disabled={page === meta.last_page}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
                      fontFamily: "'Syne',sans-serif",
                      background:
                        page === meta.last_page ? "#f3f4f6" : "#01002A",
                      color: page === meta.last_page ? "#9ca3af" : "#fff",
                    }}
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </GuestLayouts>
  );
}

export default PostPage;
