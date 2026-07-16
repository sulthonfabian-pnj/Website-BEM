import React, { useState, useEffect } from "react";
import GuestLayouts from "../../components/layout/GuestLayout";
import { Search, X, Award } from "lucide-react";
import { motion } from "framer-motion";

const gridVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.45, ease: "easeOut" } 
  }
};

const MOCK_PRESTASI_MAHASISWA = [
  {
    id: 1,
    name: "Muhammad Fadhil",
    jurusan: "Teknik Informatika & Komputer",
    lomba: "Juara 1 Pagelaran Mahasiswa Nasional Bidang Teknologi Informasi dan Komunikasi (GEMASTIK) 2025",
    foto: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600",
    date: "2025-11-20",
    dateText: "20 Nov 2025"
  },
  {
    id: 2,
    name: "Amanda Aulia",
    jurusan: "Akuntansi",
    lomba: "Juara 2 National Business Plan Competition Universitas Indonesia 2026",
    foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600",
    date: "2026-02-15",
    dateText: "15 Feb 2026"
  },
  {
    id: 3,
    name: "Rizky Pratama",
    jurusan: "Teknik Elektro",
    lomba: "Juara 1 Kontes Robot Indonesia (KRI) Divisi Robot Seni Tari 2025",
    foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    date: "2025-08-10",
    dateText: "10 Agt 2025"
  },
  {
    id: 4,
    name: "Siti Rahma",
    jurusan: "Administrasi Niaga",
    lomba: "Juara 3 Debat Bahasa Inggris National University Debating Championship (NUDC) 2026",
    foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    date: "2026-03-01",
    dateText: "01 Mar 2026"
  },
  {
    id: 5,
    name: "Kevin Sanjaya",
    jurusan: "Teknik Sipil",
    lomba: "Juara 1 Kompetisi Jembatan Indonesia (KJI) Kategori Jembatan Baja 2025",
    foto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
    date: "2025-10-05",
    dateText: "05 Okt 2025"
  },
  {
    id: 6,
    name: "Nabila Putri",
    jurusan: "Teknik Grafika & Penerbitan",
    lomba: "Juara 1 Lomba Desain Poster Nasional Pekan Ilmiah Mahasiswa Nasional (PIMNAS) 2025",
    foto: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600",
    date: "2025-12-12",
    dateText: "12 Des 2025"
  }
];

const OutstandingStudentCard = ({ student }) => (
  <motion.div 
    variants={cardVariants}
    className="flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group text-left h-full"
  >
    <div className="aspect-[4/5] w-full bg-slate-100 overflow-hidden relative border-b border-slate-100/60">
      <img
        src={student.foto}
        alt={student.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        onError={(e) => {
          e.target.src = "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600";
        }}
      />
      <div className="absolute top-4 left-4 bg-yellow-400 text-blue-950 text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-xl font-syne shadow-md">
        Prestasi
      </div>
    </div>
    <div className="p-5 flex flex-col flex-1 justify-between">
      <div className="space-y-2">
        <div className="text-[10px] font-black uppercase tracking-wider text-[#5399EF] font-syne flex items-center justify-between">
          <span>{student.jurusan}</span>
          <span className="text-slate-400 font-bold font-dm">{student.dateText}</span>
        </div>
        <h3 className="text-base md:text-lg font-black text-[#01002A] font-syne leading-tight line-clamp-1 group-hover:text-[#5399EF] transition-colors">
          {student.name}
        </h3>
        <p className="text-slate-500 text-xs leading-relaxed font-dm line-clamp-3">
          🏆 {student.lomba}
        </p>
      </div>
    </div>
  </motion.div>
);

function PrestasiPage() {
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [perPage, setPerPage] = useState(3);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("terbaru");

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setPage(1);
    }, 450);
    return () => clearTimeout(t);
  }, [searchInput]);

  // Filter outstanding students client-side & Sort
  const filteredStudents = MOCK_PRESTASI_MAHASISWA.filter(student => {
    if (!debouncedSearch) return true;
    const query = debouncedSearch.toLowerCase();
    return (
      student.name.toLowerCase().includes(query) ||
      student.jurusan.toLowerCase().includes(query) ||
      student.lomba.toLowerCase().includes(query)
    );
  }).sort((a, b) => {
    if (sortBy === "terbaru") {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    }
  });

  const totalItems = filteredStudents.length;
  const lastPage = Math.ceil(totalItems / perPage) || 1;
  const paginatedStudents = filteredStudents.slice((page - 1) * perPage, page * perPage);

  const pageNums = lastPage
    ? Array.from({ length: lastPage }, (_, i) => i + 1)
        .filter(
          (p) => p === 1 || p === lastPage || Math.abs(p - page) <= 1,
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
        {/* Banner Section */}
        <div className="pt-32 pb-12 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #01002A 0%, #070e24 100%)" }}>
          {/* SVG Mesh Grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }} />
          
          {/* Glowing blur */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
            {/* Judul & Search Box */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <span className="text-xs font-black tracking-[0.2em] uppercase text-[#5399EF] block mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  IKM Politeknik Negeri Jakarta
                </span>
                <h1
                  className="text-4xl md:text-5xl font-black text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Prestasi <span style={{ color: "#5399EF" }}>Mahasiswa</span>
                </h1>
                <p
                  className="text-sm mt-2 text-blue-100/70"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Jejak langkah membanggakan dari mahasiswa berprestasi Politeknik Negeri Jakarta.
                </p>
              </div>

              {/* Kotak Pencarian & Urutan */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
                <div className="w-full sm:w-[280px] relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Search size={16} className="text-[#5399EF]" />
                  </div>
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Cari mahasiswa, jurusan, lomba..."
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

                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setPage(1);
                  }}
                  className="w-full sm:w-[140px] text-xs font-bold rounded-2xl md:rounded-xl px-4 py-3 md:py-2.5 outline-none border transition-all bg-white/10 text-white border-white/15 cursor-pointer focus:bg-white focus:text-[#01002A] font-syne"
                >
                  <option value="terbaru" className="text-[#01002A]">Terbaru</option>
                  <option value="terlama" className="text-[#01002A]">Terlama</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
          {totalItems > 0 ? (
            <motion.div 
              variants={gridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {paginatedStudents.map((student) => (
                <OutstandingStudentCard key={student.id} student={student} />
              ))}
            </motion.div>
          ) : (
            <div
              className="mt-4 py-20 flex flex-col items-center gap-3 rounded-2xl text-center"
              style={{
                background: "rgba(83,153,239,0.03)",
                border: "1.5px dashed rgba(83,153,239,0.18)",
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center bg-blue-50 text-[#5399EF]"
              >
                <Award size={24} />
              </div>
              <p
                className="text-sm font-bold text-slate-600 font-syne"
              >
                {debouncedSearch
                  ? `Tidak ada mahasiswa berprestasi cocok dengan "${debouncedSearch}"`
                  : "Belum ada data mahasiswa berprestasi."}
              </p>
              {debouncedSearch && (
                <button
                  onClick={() => setSearchInput("")}
                  className="text-xs font-bold hover:underline mt-1 cursor-pointer font-syne text-[#5399EF]"
                >
                  Reset pencarian
                </button>
              )}
            </div>
          )}

          {/* BAGIAN BAWAH: INFO HALAMAN, PER PAGE & PAGINATION */}
          {totalItems > 0 && (
            <div className="mt-16 flex flex-col lg:flex-row items-center justify-between gap-6 border-t border-slate-100 pt-8">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <select
                    value={perPage}
                    onChange={(e) => {
                      setPerPage(Number(e.target.value));
                      setPage(1);
                    }}
                    className="text-xs font-bold rounded-xl px-4 py-2.5 outline-none cursor-pointer bg-[#f7f9fc] border border-slate-200/80 text-blue-950 font-syne"
                  >
                    {[3, 6, 12].map((n) => (
                      <option key={n} value={n}>
                        Tampilkan {n} baris
                      </option>
                    ))}
                  </select>
                </div>

                <span
                  className="text-sm hidden sm:block text-slate-500 font-dm text-left"
                >
                  Menampilkan <strong className="text-blue-950">{paginatedStudents.length}</strong> dari <strong className="text-blue-950">{totalItems}</strong> mahasiswa berprestasi
                </span>
              </div>

              {lastPage > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-syne"
                    style={{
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
                          className="px-2 text-sm text-slate-400 font-syne"
                        >
                          …
                        </span>
                      ) : (
                        <button
                          key={p}
                          onClick={() => setPage(p)}
                          className="w-9 h-9 rounded-xl text-sm font-bold transition-all cursor-pointer font-syne"
                          style={{
                            background: p === page ? "#5399EF" : "transparent",
                            color: p === page ? "#fff" : "rgba(1,0,42,0.55)",
                            border:
                              p === page
                                ? "none"
                                : "1px solid rgba(1,0,42,0.05)",
                            boxShadow:
                              p === page
                                ? "0 4px 14px rgba(83,153,239,0.35)"
                                : "none",
                          }}
                        >
                          {p}
                        </button>
                      ),
                    )}
                  </div>

                  <button
                    onClick={() =>
                      setPage((p) => (p < lastPage ? p + 1 : p))
                    }
                    disabled={page === lastPage}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-syne"
                    style={{
                      background:
                        page === lastPage ? "#f3f4f6" : "#01002A",
                      color: page === lastPage ? "#9ca3af" : "#fff",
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

export default PrestasiPage;
