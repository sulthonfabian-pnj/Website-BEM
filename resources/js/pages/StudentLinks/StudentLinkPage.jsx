import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  ExternalLink,
  Loader2,
  Link2,
  X,
  FileText,
  Download,
  Award,
  Calendar,
  Trophy,
  Briefcase,
  Globe,
  Users,
  Tag,
  MapPin,
} from "lucide-react";
import GuestLayouts from "../../components/layout/GuestLayout";
import { usePortalLinks } from "../../hooks/usePortalLinks";
import { useDocuments } from "../../hooks/useDocuments";
import { useScholarships } from "../../hooks/useScholarships";
import { useCompetitions } from "../../hooks/useCompetitions";
import { useInternships } from "../../hooks/useInternships";
import LinkCard from "../../components/LinkCard";
import { motion } from "framer-motion";

const VALID_TABS = ["links", "documents", "scholarships", "competitions", "internships"];

const gridVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: "easeOut" },
  },
};

const DocumentCard = ({ doc }) => (
  <div className="flex flex-col bg-white rounded-2xl overflow-hidden group transition-all duration-300 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-0.5 p-5 shadow-sm text-left h-full">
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
  const buttonText =
    type === "scholarship"
      ? "Daftar Beasiswa"
      : type === "competition"
      ? "Daftar Lomba"
      : "Daftar Magang";

  const iconColorClass =
    type === "scholarship"
      ? "bg-blue-50 text-blue-600 border-blue-100"
      : type === "competition"
      ? "bg-amber-50 text-amber-600 border-amber-100"
      : "bg-purple-50 text-purple-600 border-purple-100";

  const Icon =
    type === "scholarship" ? Award : type === "competition" ? Trophy : Briefcase;

  return (
    <div className="flex flex-col bg-white rounded-2xl overflow-hidden group transition-all duration-300 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-0.5 p-5 shadow-sm text-left h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 border ${iconColorClass}`}
          >
            <Icon size={16} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-black text-[#01002A] leading-snug line-clamp-2 group-hover:text-[#5399EF] transition-colors font-syne">
              {item.title}
            </h3>
            <span className="text-[11px] font-semibold text-slate-400 font-dm block mt-0.5 line-clamp-1">
              {type === "internship" ? item.company || item.provider : `Penyelenggara: ${item.provider}`}
            </span>
          </div>
        </div>
        <span
          className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg font-syne shrink-0 ${
            isOpen
              ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
              : "bg-rose-50 text-rose-600 border border-rose-200"
          }`}
        >
          {item.status}
        </span>
      </div>

      {/* Badges untuk Lomba (Bidang, Skala, Individu/Tim) */}
      {type === "competition" && (
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          {item.category && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-[#5399EF] border border-blue-100 font-syne">
              <Tag size={10} />
              {item.category}
            </span>
          )}
          {item.scale && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-[#01002A]/5 text-[#01002A] border border-[#01002A]/10 font-syne">
              <Globe size={10} />
              {item.scale}
            </span>
          )}
          {item.participant_type && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200/70 font-syne">
              <Users size={10} />
              {item.participant_type}
            </span>
          )}
        </div>
      )}

      {/* Badges untuk Magang (Sistem Kerja & Lokasi) */}
      {type === "internship" && (item.work_system || item.location) && (
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          {item.work_system && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 border border-purple-200/70 font-syne">
              <Briefcase size={10} />
              {item.work_system}
            </span>
          )}
          {item.location && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg bg-slate-50 text-slate-600 border border-slate-200 font-dm">
              <MapPin size={10} />
              {item.location}
            </span>
          )}
        </div>
      )}

      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-5 flex-1 font-dm">
        {item.description || "Tidak ada deskripsi tersedia."}
      </p>

      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-4 font-dm">
        <Calendar size={13} className="text-[#5399EF]" />
        <span>Batas Pendaftaran: {item.deadline_formatted || "Tanpa Batas"}</span>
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

  const rawTab = searchParams.get("tab") || "links";
  const initialTab = VALID_TABS.includes(rawTab) ? rawTab : "links";
  const initialSearch = searchParams.get("search") || "";
  const initialPage = Math.max(1, parseInt(searchParams.get("page")) || 1);

  const [activeTab, setActiveTab] = useState(initialTab);
  const [searchInput, setSearchInput] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [page, setPage] = useState(initialPage);

  // Sync state when URL query params change externally (e.g. from SearchModal or Footer/Navbar links)
  useEffect(() => {
    const paramTab = searchParams.get("tab") || "links";
    const validTab = VALID_TABS.includes(paramTab) ? paramTab : "links";
    const paramSearch = searchParams.get("search") || "";
    const paramPage = Math.max(1, parseInt(searchParams.get("page")) || 1);

    if (validTab !== activeTab) {
      setActiveTab(validTab);
    }
    if (paramSearch !== debouncedSearch) {
      setSearchInput(paramSearch);
      setDebouncedSearch(paramSearch);
    }
    if (paramPage !== page) {
      setPage(paramPage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (debouncedSearch !== searchInput) {
        setDebouncedSearch(searchInput);
        setPage(1);
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [searchInput, debouncedSearch]);

  useEffect(() => {
    const params = { tab: activeTab };
    if (debouncedSearch) params.search = debouncedSearch;
    if (page > 1) params.page = String(page);
    setSearchParams(params, { replace: true });
  }, [debouncedSearch, page, activeTab, setSearchParams]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchInput("");
    setDebouncedSearch("");
    setPage(1);
  };

  // Connect all 5 tabs to database APIs
  const linksQuery = usePortalLinks(activeTab === "links" ? debouncedSearch : "", activeTab === "links" ? page : 1);
  const docsQuery = useDocuments(activeTab === "documents" ? debouncedSearch : "", "", activeTab === "documents" ? page : 1);
  const scholarshipsQuery = useScholarships(activeTab === "scholarships" ? debouncedSearch : "", "", activeTab === "scholarships" ? page : 1);
  const competitionsQuery = useCompetitions(activeTab === "competitions" ? debouncedSearch : "", "", activeTab === "competitions" ? page : 1);
  const internshipsQuery = useInternships(activeTab === "internships" ? debouncedSearch : "", "", activeTab === "internships" ? page : 1);

  const queryMap = {
    links: linksQuery,
    documents: docsQuery,
    scholarships: scholarshipsQuery,
    competitions: competitionsQuery,
    internships: internshipsQuery,
  };

  const currentQuery = queryMap[activeTab] || linksQuery;
  const isLoading = currentQuery.isLoading;
  const isError = currentQuery.isError;
  const items = currentQuery.data?.data || [];
  const lastPage = currentQuery.data?.meta?.last_page || 1;
  const totalItems = currentQuery.data?.meta?.total ?? items.length;

  const getPlaceholderText = () => {
    switch (activeTab) {
      case "links":
        return "Cari di tautan akademik...";
      case "documents":
        return "Cari di pusat unduhan berkas...";
      case "scholarships":
        return "Cari di info beasiswa...";
      case "competitions":
        return "Cari lomba, penyelenggara, atau bidang...";
      case "internships":
        return "Cari posisi atau perusahaan magang...";
      default:
        return "Cari informasi...";
    }
  };

  const getEmptyStateMessage = () => {
    if (debouncedSearch) {
      return `Tidak menemukan hasil pencarian untuk "${debouncedSearch}"`;
    }
    if (activeTab === "internships") {
      return "Belum ada lowongan magang saat ini";
    }
    switch (activeTab) {
      case "links":
        return "Belum ada tautan akademik saat ini.";
      case "documents":
        return "Belum ada dokumen unduhan saat ini.";
      case "scholarships":
        return "Belum ada informasi beasiswa saat ini.";
      case "competitions":
        return "Belum ada informasi lomba saat ini.";
      default:
        return "Belum ada data yang ditambahkan.";
    }
  };

  return (
    <GuestLayouts>
      <div className="min-h-screen bg-[#f8fafc]">
        {/* Banner Section */}
        <div
          className="pt-32 pb-12 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #01002A 0%, #070e24 100%)" }}
        >
          {/* SVG Mesh Grid */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Glowing blur decoration */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-xs font-black tracking-[0.18em] uppercase mb-3 font-syne text-[#5399EF]">
              Portal Layanan Mahasiswa
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div className="max-w-2xl text-left">
                <h1 className="text-4xl md:text-5xl font-black leading-none tracking-tight mb-4 font-syne text-white">
                  Pusat <span className="text-[#5399EF]">Layanan & Informasi</span>
                </h1>
                <p className="text-sm md:text-base text-blue-100/70 leading-relaxed font-dm">
                  Tempat terpadu untuk mengakses tautan akademik PNJ, mengunduh dokumen resmi IKM & panduan PKM, serta memantau informasi beasiswa, kompetisi, dan magang.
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
                    className="w-full pl-11 pr-10 py-3.5 rounded-2xl text-white placeholder:text-slate-400 outline-none transition-all border border-white/15 bg-white/10 focus:bg-white focus:text-[#01002A] focus:border-[#5399EF] focus:ring-4 focus:ring-blue-500/10 font-dm text-sm"
                  />

                  {searchInput && (
                    <button
                      onClick={() => setSearchInput("")}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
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
          <div className="flex border-b border-slate-200/60 mb-8 overflow-x-auto gap-2 pb-3">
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
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-black transition-all cursor-pointer whitespace-nowrap font-syne"
                  style={{
                    background: isSelected ? "#01002A" : "#ffffff",
                    color: isSelected ? "#ffffff" : "rgba(1,0,42,0.65)",
                    border: isSelected
                      ? "1.5px solid #01002A"
                      : "1.5px solid rgba(1,0,42,0.08)",
                    boxShadow: isSelected
                      ? "0 6px 18px rgba(1,0,42,0.16)"
                      : "none",
                  }}
                >
                  <Icon size={14} className={isSelected ? "text-[#f9d506]" : "text-[#5399EF]"} />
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
                <Loader2 size={22} className="animate-spin text-[#5399EF]" />
              </div>
              <p className="text-sm text-slate-400 font-dm">Memuat data...</p>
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
                  <p className="text-xs text-slate-500 mb-6 font-dm text-left">
                    Menampilkan{" "}
                    <span className="font-bold text-[#01002A]">{totalItems}</span>{" "}
                    data tersedia
                  </p>

                  <motion.div
                    key={`${activeTab}-${page}-${debouncedSearch}`}
                    variants={gridVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                  >
                    {activeTab === "links" &&
                      items.map((link) => (
                        <motion.div key={link.id} variants={cardVariants} className="h-full">
                          <LinkCard link={link} />
                        </motion.div>
                      ))}

                    {activeTab === "documents" &&
                      items.map((doc) => (
                        <motion.div key={doc.id} variants={cardVariants} className="h-full">
                          <DocumentCard doc={doc} />
                        </motion.div>
                      ))}

                    {activeTab === "scholarships" &&
                      items.map((scholarship) => (
                        <motion.div key={scholarship.id} variants={cardVariants} className="h-full">
                          <InfoCard item={scholarship} type="scholarship" />
                        </motion.div>
                      ))}

                    {activeTab === "competitions" &&
                      items.map((lomba) => (
                        <motion.div key={lomba.id} variants={cardVariants} className="h-full">
                          <InfoCard item={lomba} type="competition" />
                        </motion.div>
                      ))}

                    {activeTab === "internships" &&
                      items.map((magang) => (
                        <motion.div key={magang.id} variants={cardVariants} className="h-full">
                          <InfoCard item={magang} type="internship" />
                        </motion.div>
                      ))}
                  </motion.div>
                </>
              ) : (
                <div
                  className="py-20 px-6 text-center rounded-3xl flex flex-col items-center justify-center"
                  style={{
                    background: "rgba(83,153,239,0.04)",
                    border: "1.5px dashed rgba(83,153,239,0.22)",
                  }}
                >
                  <div className="w-14 h-14 rounded-2xl mb-4 flex items-center justify-center bg-blue-50 text-[#5399EF] border border-blue-100">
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
                  <h3 className="text-base font-black text-[#01002A] font-syne">
                    {getEmptyStateMessage()}
                  </h3>
                  {activeTab === "internships" && !debouncedSearch && (
                    <p className="text-xs text-slate-500 mt-2 max-w-md font-dm leading-relaxed">
                      Informasi lowongan magang mitra industri dan program kemahasiswaan terbaru akan segera diperbarui secara berkala oleh Departemen P&amp;K BEM PNJ.
                    </p>
                  )}
                  {debouncedSearch && (
                    <button
                      onClick={() => setSearchInput("")}
                      className="mt-4 text-xs font-bold text-[#5399EF] hover:underline font-syne cursor-pointer"
                    >
                      Reset pencarian
                    </button>
                  )}
                </div>
              )}
            </>
          )}

          {/* Pagination */}
          {!isLoading && !isError && lastPage > 1 && (
            <div className="mt-14 flex justify-start items-center gap-3">
              <button
                onClick={() => {
                  setPage((old) => Math.max(old - 1, 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={page === 1}
                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-syne"
                style={{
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
                        onClick={() => {
                          setPage(p);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="w-9 h-9 rounded-xl text-sm font-bold transition-all cursor-pointer font-syne"
                        style={{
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
                onClick={() => {
                  setPage((old) => (old === lastPage ? old : old + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={page === lastPage}
                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-syne"
                style={{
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
