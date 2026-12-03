import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import {
  Loader2,
  FileText,
  Award,
  Trophy,
  Link2,
  Newspaper,
  Medal,
  Briefcase,
} from "lucide-react";
import { useDebounce } from "use-debounce";
import { useNavigate } from "react-router-dom";
import { useGlobalSearch } from "../hooks/usePosts";
import { RiSearch2Line } from "react-icons/ri";
import { FaArrowTurnUp } from "react-icons/fa6";
import {
  MdOutlineArticle,
  MdOutlineGroups,
  MdOutlineLink,
  MdOutlineEmojiEvents,
} from "react-icons/md";

const SHORTCUTS = [
  {
    id: "short-1",
    title: "Berita, Kajian & Event",
    description: "Publikasi resmi, rilis kajian strategis, dan liputan kegiatan BEM PNJ",
    type: "Halaman",
    url: "/posts",
    icon: <MdOutlineArticle className="text-xl" />,
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "short-2",
    title: "Pusat Layanan & Informasi",
    description: "Tautan akademik, pusat unduhan berkas, info beasiswa, lomba, dan magang",
    type: "Halaman",
    url: "/student-links",
    icon: <MdOutlineLink className="text-xl" />,
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "short-3",
    title: "Prestasi Mahasiswa",
    description: "Database apresiasi capaian mahasiswa berprestasi Politeknik Negeri Jakarta",
    type: "Halaman",
    url: "/prestasi",
    icon: <MdOutlineEmojiEvents className="text-xl" />,
    color: "bg-amber-100 text-amber-800",
  },
  {
    id: "short-4",
    title: "Struktur Organisasi",
    description: "Profil Kabinet Simpul Perubahan 2026, pimpinan, biro, dan departemen",
    type: "Halaman",
    url: "/struktur-organisasi",
    icon: <MdOutlineGroups className="text-xl" />,
    color: "bg-indigo-100 text-indigo-700",
  },
];

const getTypeBadgeStyle = (type, customColor) => {
  if (customColor) return customColor;
  switch (type) {
    case "Postingan":
      return "bg-blue-100 text-blue-700";
    case "Dokumen":
      return "bg-sky-100 text-sky-700";
    case "Beasiswa":
      return "bg-emerald-100 text-emerald-700";
    case "Lomba":
      return "bg-amber-100 text-amber-800";
    case "Magang":
      return "bg-purple-100 text-purple-700";
    case "Prestasi":
      return "bg-yellow-100 text-yellow-800";
    case "Link Portal":
    default:
      return "bg-indigo-100 text-indigo-700";
  }
};

const getTypeIcon = (item) => {
  if (item.icon) return item.icon;
  switch (item.type) {
    case "Postingan":
      return <Newspaper size={18} className="text-[#5399EF]" />;
    case "Dokumen":
      return <FileText size={18} className="text-sky-600" />;
    case "Beasiswa":
      return <Award size={18} className="text-emerald-600" />;
    case "Lomba":
      return <Trophy size={18} className="text-amber-600" />;
    case "Magang":
      return <Briefcase size={18} className="text-purple-600" />;
    case "Prestasi":
      return <Medal size={18} className="text-amber-500" />;
    case "Link Portal":
    default:
      return <Link2 size={18} className="text-indigo-600" />;
  }
};

export default function SearchModal({ open, onClose }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [debouncedQuery] = useDebounce(query, 450);
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef(null);

  const { data: searchResults, isFetching } = useGlobalSearch(debouncedQuery);

  const isTyping = query !== debouncedQuery;
  const isLoading = isFetching || isTyping;

  const isInputEmpty = query.trim().length === 0;
  const results = isInputEmpty ? SHORTCUTS : searchResults || [];

  const resolveDestinationUrl = (item) => {
    if (item.url) return item.url;

    const encodedSearch = encodeURIComponent(item.title || debouncedQuery || "");
    switch (item.type) {
      case "Postingan":
        return item.slug ? `/posts/${item.slug}` : "/posts";
      case "Dokumen":
        return `/student-links?tab=documents${encodedSearch ? `&search=${encodedSearch}` : ""}`;
      case "Beasiswa":
        return `/student-links?tab=scholarships${encodedSearch ? `&search=${encodedSearch}` : ""}`;
      case "Lomba":
        return `/student-links?tab=competitions${encodedSearch ? `&search=${encodedSearch}` : ""}`;
      case "Magang":
        return `/student-links?tab=internships${encodedSearch ? `&search=${encodedSearch}` : ""}`;
      case "Prestasi":
        return `/prestasi${encodedSearch ? `?search=${encodedSearch}` : ""}`;
      case "Link Portal":
        return `/student-links?tab=links${encodedSearch ? `&search=${encodedSearch}` : ""}`;
      default:
        return "/student-links";
    }
  };

  const navigateToResult = (item) => {
    const dest = resolveDestinationUrl(item);
    if (/^https?:\/\//i.test(dest)) {
      window.open(dest, "_blank", "noopener,noreferrer");
    } else {
      navigate(dest);
    }
    onClose();
  };

  useEffect(() => {
    if (open) {
      setQuery("");
      setHighlighted(0);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  useEffect(() => {
    const handler = (e) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlighted((v) => Math.min(v + 1, Math.max(results.length - 1, 0)));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlighted((v) => Math.max(v - 1, 0));
      }
      if (e.key === "Enter" && results[highlighted]) {
        e.preventDefault();
        navigateToResult(results[highlighted]);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, results, highlighted, navigate, onClose]);

  useEffect(() => {
    setHighlighted(0);
  }, [query]);

  const handleItemClick = (e, item) => {
    e.preventDefault();
    navigateToResult(item);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[999] flex items-start justify-center"
          style={{
            paddingTop: "clamp(60px, 12vh, 120px)",
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          {/* BACKDROP HITAM DENGAN EFEK BLUR HALUS */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "rgba(0, 0, 0, 0.6)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            onClick={onClose}
          />

          {/* KOTAK MODAL PENCARIAN */}
          <motion.div
            className="relative w-full z-10"
            style={{ maxWidth: 640 }}
            initial={{ opacity: 0, y: -28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
          >
            <div
              className="rounded-2xl overflow-hidden flex flex-col max-h-[82vh]"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow:
                  "0 32px 80px rgba(0,0,0,0.4), 0 4px 16px rgba(0,0,0,0.2)",
              }}
            >
              {/* Header Search Input */}
              <div
                className="flex items-center gap-3 px-5 py-4 shrink-0"
                style={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}
              >
                <RiSearch2Line className="text-[#5399EF] text-xl shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari berita, kajian, berkas PKM, beasiswa, lomba, atau prestasi..."
                  className="flex-1 text-sm sm:text-base outline-none bg-transparent font-dm"
                  style={{
                    color: "#01002A",
                    caretColor: "#5399EF",
                  }}
                />

                {isLoading && !isInputEmpty && (
                  <Loader2 className="animate-spin text-[#5399EF] shrink-0" size={18} />
                )}

                <button
                  onClick={onClose}
                  className="shrink-0 text-xs px-2.5 py-1 rounded-lg transition-all duration-200 hover:bg-gray-100 flex items-center gap-1 cursor-pointer font-syne font-bold text-gray-500 border border-gray-200"
                >
                  <IoClose size={18} />
                  ESC
                </button>
              </div>

              {/* Results Area */}
              <div className="py-2 overflow-y-auto flex-1 min-h-[100px]">
                {!isInputEmpty && query.trim().length < 2 ? (
                  <div className="px-5 py-8 text-center text-gray-400 text-sm font-dm">
                    Ketik minimal 2 huruf untuk mulai mencari...
                  </div>
                ) : !isInputEmpty && isLoading && query.trim().length >= 2 ? (
                  <div className="px-5 py-10 flex flex-col items-center justify-center gap-3 text-gray-400 text-sm font-dm">
                    <Loader2 className="animate-spin text-[#5399EF]" size={28} />
                    <span>Mencari data...</span>
                  </div>
                ) : !isInputEmpty && results.length === 0 && !isLoading ? (
                  <div className="px-5 py-8 text-center text-gray-400 text-sm font-dm">
                    Tidak ada hasil untuk{" "}
                    <strong className="text-[#5399EF]">"{query}"</strong>
                  </div>
                ) : (
                  <>
                    <div className="px-5 pb-1.5 pt-2 text-[11px] font-bold tracking-widest text-gray-400 font-syne uppercase flex items-center gap-2">
                      {isInputEmpty ? "Pintasan Halaman" : `Hasil Pencarian (${results.length})`}
                    </div>

                    <AnimatePresence mode="popLayout">
                      {results.map((r, i) => (
                        <motion.a
                          key={`${r.type}-${r.id || r.url}`}
                          href={resolveDestinationUrl(r)}
                          onClick={(e) => handleItemClick(e, r)}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ delay: Math.min(i * 0.025, 0.2), duration: 0.18 }}
                          className="flex items-center gap-3.5 px-4 py-3 mx-2 rounded-xl transition-all duration-150 group cursor-pointer no-underline text-left"
                          style={{
                            background:
                              highlighted === i
                                ? "rgba(83,153,239,0.08)"
                                : "transparent",
                            border:
                              highlighted === i
                                ? "1px solid rgba(83,153,239,0.2)"
                                : "1px solid transparent",
                          }}
                          onMouseEnter={() => setHighlighted(i)}
                        >
                          {r.thumbnail ? (
                            <img
                              src={r.thumbnail}
                              alt={r.title}
                              className="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-200 bg-slate-100"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = "/images/prestasi/default-avatar.webp";
                              }}
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-slate-50 border border-slate-100 text-slate-600 shadow-xs group-hover:scale-105 transition-transform">
                              {getTypeIcon(r)}
                            </div>
                          )}

                          <div className="flex-1 min-w-0 flex justify-between items-center gap-2">
                            <div className="overflow-hidden w-full">
                              <div className="text-sm font-bold truncate text-[#01002A] font-syne">
                                {r.title?.replace(/\s*\n\s*/g, ", ")}
                              </div>
                              <div className="text-xs truncate mt-0.5 text-gray-500 font-dm">
                                {r.description}
                              </div>
                            </div>

                            <span
                              className={`text-[10px] font-bold px-2.5 py-1 rounded-lg shrink-0 font-syne ${getTypeBadgeStyle(
                                r.type,
                                r.color
                              )}`}
                            >
                              {r.type}
                            </span>
                          </div>

                          <span className="shrink-0 transition-all duration-200 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 text-[#5399EF]">
                            <FaArrowTurnUp className="rotate-90" />
                          </span>
                        </motion.a>
                      ))}
                    </AnimatePresence>
                  </>
                )}
              </div>

              {/* Footer Shortcut Keys */}
              <div
                className="flex items-center justify-between px-5 py-3 text-xs shrink-0 font-dm"
                style={{
                  borderTop: "1px solid rgba(0,0,0,0.05)",
                  color: "rgba(1,0,42,0.45)",
                }}
              >
                <div className="flex gap-4">
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 border border-gray-200 font-bold text-[10px]">
                      ↑↓
                    </kbd>{" "}
                    navigasi
                  </span>
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 border border-gray-200 font-bold text-[10px]">
                      ↵
                    </kbd>{" "}
                    buka
                  </span>
                  <span>
                    <kbd className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 border border-gray-200 font-bold text-[10px]">
                      ESC
                    </kbd>{" "}
                    tutup
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
