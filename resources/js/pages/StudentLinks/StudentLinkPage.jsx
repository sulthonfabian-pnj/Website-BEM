import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, ExternalLink, Loader2, Link2, X, FileText, Download, Award, Calendar, Trophy, Briefcase } from "lucide-react";
import GuestLayouts from "../../components/layout/GuestLayout";
import { usePortalLinks } from "../../hooks/usePortalLinks";
import { useDocuments } from "../../hooks/useDocuments";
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
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.4, ease: "easeOut" } 
  }
};
import { useScholarships } from "../../hooks/useScholarships";
import LinkCard from "../../components/LinkCard";

const MOCK_LOMBAS = [
  {
    id: "lomba-1",
    title: "Olimpiade Sains Nasional (OSN) Pertamina 2026",
    provider: "Pertamina & Universitas Indonesia",
    status: "Buka",
    deadline_formatted: "30 September 2026",
    description: "Kompetisi sains nasional tingkat perguruan tinggi bidang Matematika, Fisika, Kimia, dan Biologi dengan total hadiah ratusan juta rupiah.",
    apply_url: "https://pertamina.osn2026.com"
  },
  {
    id: "lomba-2",
    title: "National Business Plan Competition (NBPC) 2026",
    provider: "BEM Politeknik Negeri Jakarta",
    status: "Buka",
    deadline_formatted: "15 Oktober 2026",
    description: "Kembangkan ide bisnis inovatif Anda dalam kompetisi perencanaan bisnis berskala nasional. Terbuka untuk seluruh mahasiswa aktif diploma dan sarjana.",
    apply_url: "https://nbpc.pnj.ac.id"
  },
  {
    id: "lomba-3",
    title: "Hackfest Indonesia 2026 (Hackathon)",
    provider: "Google Developer Student Clubs Indonesia",
    status: "Tutup",
    deadline_formatted: "10 Juli 2026",
    description: "Ajang kolaborasi 48 jam untuk menciptakan solusi teknologi inovatif guna memecahkan tantangan Sustainable Development Goals (SDGs) di Indonesia.",
    apply_url: "https://hackfest.gdsc.id"
  }
];

const MOCK_MAGANGS = [
  {
    id: "magang-1",
    title: "Magang Bersertifikat Kampus Merdeka (MSIB Batch 7)",
    provider: "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi",
    status: "Buka",
    deadline_formatted: "25 Agustus 2026",
    description: "Program magang terstruktur selama 1 semester di berbagai perusahaan mitra terkemuka di Indonesia, dengan konversi hingga 20 SKS akademik.",
    apply_url: "https://kampusmerdeka.kemdikbud.go.id"
  },
  {
    id: "magang-2",
    title: "Software Engineering Intern - Tokopedia",
    provider: "GoTo Group",
    status: "Buka",
    deadline_formatted: "15 September 2026",
    description: "Kesempatan belajar langsung di tim engineering Tokopedia. Kembangkan sistem berskala besar menggunakan teknologi Go, Java, dan React.",
    apply_url: "https://careers.tokopedia.com"
  },
  {
    id: "magang-3",
    title: "UI/UX Design Intern - Telkom Indonesia",
    provider: "PT Telkom Indonesia (Persero) Tbk",
    status: "Tutup",
    deadline_formatted: "1 Juli 2026",
    description: "Magang desain produk di Digital Business & Technology Telkom. Terlibat dalam riset pengguna, wireframing, prototyping, dan usability testing.",
    apply_url: "https://internship.telkom.co.id"
  }
];

const DocumentCard = ({ doc }) => (
  <div
    className="flex flex-col bg-white rounded-2xl overflow-hidden group transition-all duration-300 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-0.5 p-5 shadow-sm text-left h-full"
  >
    <div className="flex items-start justify-between gap-3 mb-3">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 bg-blue-50 text-[#5399EF] border border-blue-100">
          <FileText size={16} />
        </div>
        <div>
          <h3 className="text-sm font-black text-[#01002A] leading-snug line-clamp-2 group-hover:text-[#5399EF] transition-colors font-syne">
            {doc.title}
          </h3>
          <span className="text-[10px] font-extrabold text-[#5399EF] uppercase tracking-wider bg-blue-50/50 border border-blue-100 px-2.5 py-0.5 rounded-full inline-block mt-1 font-syne">
            {doc.category || "Umum"}
          </span>
        </div>
      </div>
    </div>
    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-5 flex-1 font-dm">
      {doc.description || "Tidak ada deskripsi tersedia."}
    </p>
    <a
      href={doc.file_url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 text-[#5399EF] bg-blue-50/80 hover:bg-[#5399EF] hover:text-white border border-blue-100 hover:border-[#5399EF] font-syne"
    >
      Unduh Berkas
      <Download size={13} />
    </a>
  </div>
);

const InfoCard = ({ item, type }) => {
  const isOpen = item.status === "Buka";
  const buttonText = type === "scholarship" ? "Daftar Beasiswa" : type === "competition" ? "Daftar Lomba" : "Daftar Magang";
  const iconColorClass = type === "scholarship" 
    ? "bg-blue-50 text-blue-600 border-blue-100" 
    : type === "competition" 
    ? "bg-amber-50 text-amber-600 border-amber-100" 
    : "bg-purple-50 text-purple-600 border-purple-100";
    
  const Icon = type === "scholarship" ? Award : type === "competition" ? Trophy : Briefcase;

  return (
    <div
      className="flex flex-col bg-white rounded-2xl overflow-hidden group transition-all duration-300 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-0.5 p-5 shadow-sm text-left h-full"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 border ${iconColorClass}`}>
            <Icon size={16} />
          </div>
          <div>
            <h3 className="text-sm font-black text-[#01002A] leading-snug line-clamp-2 group-hover:text-[#5399EF] transition-colors font-syne">
              {item.title}
            </h3>
            <span className="text-[10px] font-bold text-slate-400 font-dm">
              Penyelenggara: {item.provider}
            </span>
          </div>
        </div>
        <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg font-syne shrink-0 ${
          isOpen 
            ? "bg-green-50 text-green-600 border border-green-200" 
            : "bg-red-50 text-red-600 border border-red-200"
        }`}>
          {item.status}
        </span>
      </div>
      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-5 flex-1 font-dm">
        {item.description || "Tidak ada deskripsi tersedia."}
      </p>
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-4 font-dm">
        <Calendar size={13} />
        <span>Batas: {item.deadline_formatted}</span>
      </div>
      {isOpen ? (
        <a
          href={item.apply_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 text-white bg-[#5399EF] hover:bg-[#4085db] border border-[#5399EF] font-syne"
        >
          {buttonText}
          <ExternalLink size={13} />
        </a>
      ) : (
        <button
          disabled
          className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-400 bg-slate-50 border border-slate-200 cursor-not-allowed font-syne"
        >
          Pendaftaran Ditutup
        </button>
      )}
    </div>
  );
};

const StudentLinkPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialPage = parseInt(searchParams.get("page")) || 1;
  const initialTab = searchParams.get("tab") || "links";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (debouncedSearch !== searchInput) {
        setDebouncedSearch(searchInput);
        setPage(1);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchInput, debouncedSearch]);

  useEffect(() => {
    const params = { tab: activeTab };
    if (debouncedSearch) params.search = debouncedSearch;
    if (page > 1) params.page = page;
    setSearchParams(params);
  }, [debouncedSearch, page, activeTab, setSearchParams]);

  // Handle Tab Switch
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchInput("");
    setDebouncedSearch("");
    setPage(1);
  };

  // Queries for the three database tabs
  const linksQuery = usePortalLinks(debouncedSearch, page);
  const docsQuery = useDocuments(debouncedSearch, "", page);
  const scholarshipsQuery = useScholarships(debouncedSearch, "", page);

  // Determine active query and data, supporting mock data for Lomba & Magang
  let items = [];
  let isLoading = false;
  let isError = false;
  let lastPage = 1;
  let totalItems = 0;

  if (activeTab === "links") {
    isLoading = linksQuery.isLoading;
    isError = linksQuery.isError;
    items = linksQuery.data?.data || [];
    lastPage = linksQuery.data?.meta?.last_page || 1;
    totalItems = linksQuery.data?.meta?.total || items.length;
  } else if (activeTab === "documents") {
    isLoading = docsQuery.isLoading;
    isError = docsQuery.isError;
    items = docsQuery.data?.data || [];
    lastPage = docsQuery.data?.meta?.last_page || 1;
    totalItems = docsQuery.data?.meta?.total || items.length;
  } else if (activeTab === "scholarships") {
    isLoading = scholarshipsQuery.isLoading;
    isError = scholarshipsQuery.isError;
    items = scholarshipsQuery.data?.data || [];
    lastPage = scholarshipsQuery.data?.meta?.last_page || 1;
    totalItems = scholarshipsQuery.data?.meta?.total || items.length;
  } else if (activeTab === "competitions") {
    const filtered = MOCK_LOMBAS.filter(item => 
      !debouncedSearch || 
      item.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
      item.provider.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
      item.description.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    totalItems = filtered.length;
    lastPage = Math.ceil(totalItems / 9) || 1;
    items = filtered.slice((page - 1) * 9, page * 9);
  } else if (activeTab === "internships") {
    const filtered = MOCK_MAGANGS.filter(item => 
      !debouncedSearch || 
      item.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
      item.provider.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
      item.description.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    totalItems = filtered.length;
    lastPage = Math.ceil(totalItems / 9) || 1;
    items = filtered.slice((page - 1) * 9, page * 9);
  }

  const getPlaceholderText = () => {
    switch (activeTab) {
      case "links": return "Cari di tautan akademik...";
      case "documents": return "Cari di unduhan berkas...";
      case "scholarships": return "Cari di info beasiswa...";
      case "competitions": return "Cari di info lomba...";
      case "internships": return "Cari di info magang...";
      default: return "Cari...";
    }
  };

  return (
    <GuestLayouts>
      <div className="min-h-screen bg-[#f8fafc]">
        {/* Banner Section */}
        <div className="pt-32 pb-12 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #01002A 0%, #070e24 100%)" }}>
          {/* SVG Mesh Grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }} />
          
          {/* Glowing blur decoration */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-xs font-black tracking-[0.18em] uppercase mb-3 font-syne text-[#5399EF]">
              Portal Layanan Mahasiswa
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="max-w-2xl">
                <h1 className="text-4xl md:text-5xl font-black leading-none tracking-tight mb-4 font-syne text-white">
                  Pusat <span className="text-[#5399EF]">Layanan & Informasi</span>
                </h1>
                <p className="text-sm md:text-base text-blue-100/70 leading-relaxed font-dm">
                  Tempat terpadu untuk mengakses link akademik, mengunduh template berkas organisasi BEM, serta memantau informasi beasiswa aktif PNJ.
                </p>
              </div>

              {/* Search Box */}
              <div className="w-full lg:w-[380px] flex-shrink-0">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search size={16} className="text-[#5399EF]" />
                  </div>

                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder={getPlaceholderText()}
                    className="w-full pl-11 pr-10 py-3.5 rounded-2xl text-white placeholder:text-slate-400 outline-none transition-all border border-white/15 bg-white/10 focus:bg-white focus:text-[#01002A] focus:border-[#5399EF] focus:ring-4 focus:ring-blue-500/10"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  />

                  {searchInput && (
                    <button
                      onClick={() => setSearchInput("")}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-200/60 mb-8 overflow-x-auto gap-2 pb-2">
            {[
              { id: "links", label: "Tautan Akademik", icon: Link2 },
              { id: "documents", label: "Pusat Unduhan", icon: FileText },
              { id: "scholarships", label: "Info Beasiswa", icon: Award },
              { id: "competitions", label: "Info Lomba", icon: Trophy },
              { id: "internships", label: "Info Magang", icon: Briefcase },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-black transition-all cursor-pointer whitespace-nowrap"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    background: isSelected ? "#01002A" : "transparent",
                    color: isSelected ? "#ffffff" : "rgba(1,0,42,0.55)",
                    border: isSelected ? "1.5px solid #01002A" : "1.5px solid rgba(1,0,42,0.08)",
                  }}
                >
                  <Icon size={14} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Loading Indicator */}
          {isLoading && (
            <div className="py-20 flex flex-col items-center justify-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(83,153,239,0.1)" }}
              >
                <Loader2
                  size={22}
                  className="animate-spin text-[#5399EF]"
                />
              </div>
              <p className="text-sm text-slate-400 font-dm">
                Memuat data...
              </p>
            </div>
          )}

          {/* Error Indicator */}
          {isError && (
            <div className="py-20 text-center">
              <p className="text-sm font-semibold text-red-500 font-dm">
                Gagal memuat data. Silakan coba beberapa saat lagi.
              </p>
            </div>
          )}

          {/* Data Rendering */}
          {!isLoading && !isError && (
            <>
              {items.length > 0 ? (
                <>
                  <p className="text-xs text-slate-400 mb-6 font-dm">
                    Menampilkan <span className="font-bold text-[#01002A]">{totalItems}</span> data
                  </p>

                  <motion.div 
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                  >
                    {activeTab === "links" &&
                      items.map((link) => (
                        <motion.div key={link.id} variants={cardVariants}>
                          <LinkCard link={link} />
                        </motion.div>
                      ))}

                    {activeTab === "documents" &&
                      items.map((doc) => (
                        <motion.div key={doc.id} variants={cardVariants}>
                          <DocumentCard doc={doc} />
                        </motion.div>
                      ))}

                    {activeTab === "scholarships" &&
                      items.map((scholarship) => (
                        <motion.div key={scholarship.id} variants={cardVariants}>
                          <InfoCard item={scholarship} type="scholarship" />
                        </motion.div>
                      ))}

                    {activeTab === "competitions" &&
                      items.map((lomba) => (
                        <motion.div key={lomba.id} variants={cardVariants}>
                          <InfoCard item={lomba} type="competition" />
                        </motion.div>
                      ))}

                    {activeTab === "internships" &&
                      items.map((magang) => (
                        <motion.div key={magang.id} variants={cardVariants}>
                          <InfoCard item={magang} type="internship" />
                        </motion.div>
                      ))}
                  </motion.div>
                </>
              ) : (
                <div
                  className="py-20 text-center rounded-2xl"
                  style={{
                    background: "rgba(83,153,239,0.04)",
                    border: "1.5px dashed rgba(83,153,239,0.2)",
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-blue-50 text-[#5399EF]"
                  >
                    {activeTab === "links" ? (
                      <Link2 size={24} />
                    ) : activeTab === "documents" ? (
                      <FileText size={24} />
                    ) : activeTab === "scholarships" ? (
                      <Award size={24} />
                    ) : activeTab === "competitions" ? (
                      <Trophy size={24} />
                    ) : (
                      <Briefcase size={24} />
                    )}
                  </div>
                  <p
                    className="text-sm font-bold text-slate-500 font-syne"
                  >
                    {debouncedSearch
                      ? `Tidak menemukan hasil pencarian untuk "${debouncedSearch}"`
                      : "Belum ada data yang ditambahkan."}
                  </p>
                </div>
              )}
            </>
          )}

          {/* Pagination */}
          {!isLoading && !isError && lastPage > 1 && (
            <div className="mt-14 flex justify-start items-center gap-3">
              <button
                onClick={() => setPage((old) => Math.max(old - 1, 1))}
                disabled={page === 1}
                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  background: page === 1 ? "#f3f4f6" : "#01002A",
                  color: page === 1 ? "#9ca3af" : "#fff",
                }}
              >
                ← Sebelumnya
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: lastPage }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === lastPage || Math.abs(p - page) <= 1)
                  .reduce((acc, p, idx, arr) => {
                    if (idx > 0 && p - arr[idx - 1] > 1) acc.push("...");
                    acc.push(p);
                    return acc;
                  }, [])
                  .map((p, idx) =>
                    p === "..." ? (
                      <span key={`dot-${idx}`} className="px-2 text-slate-400 text-sm">
                        …
                      </span>
                    ) : (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className="w-9 h-9 rounded-xl text-sm font-bold transition-all cursor-pointer"
                        style={{
                          fontFamily: "'Syne', sans-serif",
                          background: p === page ? "#5399EF" : "rgba(83,153,239,0.08)",
                          color: p === page ? "#fff" : "rgba(1,0,42,0.6)",
                          border: p === page ? "none" : "1px solid rgba(83,153,239,0.2)",
                        }}
                      >
                        {p}
                      </button>
                    )
                  )}
              </div>

              <button
                onClick={() => setPage((old) => (old === lastPage ? old : old + 1))}
                disabled={page === lastPage}
                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  background: page === lastPage ? "#f3f4f6" : "#01002A",
                  color: page === lastPage ? "#9ca3af" : "#fff",
                }}
              >
                Berikutnya →
              </button>
            </div>
          )}
        </div>
      </div>
    </GuestLayouts>
  );
};

export default StudentLinkPage;
