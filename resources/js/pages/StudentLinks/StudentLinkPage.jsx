import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, ExternalLink, Loader2, Link2, X, FileText, Download, Award, Calendar } from "lucide-react";
import GuestLayouts from "../../components/layout/GuestLayout";
import { usePortalLinks } from "../../hooks/usePortalLinks";
import { useDocuments } from "../../hooks/useDocuments";
import { useScholarships } from "../../hooks/useScholarships";
import LinkCard from "../../components/LinkCard";

const DocumentCard = ({ doc }) => (
  <div
    className="flex flex-col bg-white rounded-2xl overflow-hidden group transition-all duration-300 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-0.5 p-5 shadow-sm"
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

const ScholarshipCard = ({ scholarship }) => {
  const isOpen = scholarship.status === "Buka";
  return (
    <div
      className="flex flex-col bg-white rounded-2xl overflow-hidden group transition-all duration-300 border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:-translate-y-0.5 p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 bg-blue-50 text-[#5399EF] border border-blue-100">
            <Award size={16} />
          </div>
          <div>
            <h3 className="text-sm font-black text-[#01002A] leading-snug line-clamp-2 group-hover:text-[#5399EF] transition-colors font-syne">
              {scholarship.title}
            </h3>
            <span className="text-[10px] font-bold text-slate-400 font-dm">
              Oleh: {scholarship.provider}
            </span>
          </div>
        </div>
        <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg font-syne shrink-0 ${
          isOpen 
            ? "bg-green-50 text-green-600 border border-green-200" 
            : "bg-red-50 text-red-600 border border-red-200"
        }`}>
          {scholarship.status}
        </span>
      </div>
      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-5 flex-1 font-dm">
        {scholarship.description || "Tidak ada deskripsi tersedia."}
      </p>
      <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-4 font-dm">
        <Calendar size={13} />
        <span>Batas: {scholarship.deadline_formatted}</span>
      </div>
      {isOpen ? (
        <a
          href={scholarship.apply_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-200 text-white bg-[#5399EF] hover:bg-[#4085db] border border-[#5399EF] font-syne"
        >
          Daftar Beasiswa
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

  // Queries for the three tabs
  const linksQuery = usePortalLinks(debouncedSearch, page);
  const docsQuery = useDocuments(debouncedSearch, "", page);
  const scholarshipsQuery = useScholarships(debouncedSearch, "", page);

  // Determine active query and data
  let activeQuery;
  let items = [];
  
  if (activeTab === "links") {
    activeQuery = linksQuery;
    items = linksQuery.data?.data || [];
  } else if (activeTab === "documents") {
    activeQuery = docsQuery;
    items = docsQuery.data?.data || [];
  } else {
    activeQuery = scholarshipsQuery;
    items = scholarshipsQuery.data?.data || [];
  }

  const { isLoading, isError, data } = activeQuery;
  const meta = data?.meta || {};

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
                    placeholder={`Cari di ${activeTab === "links" ? "tautan" : activeTab === "documents" ? "unduhan berkas" : "info beasiswa"}...`}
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
                    Menampilkan <span className="font-bold text-[#01002A]">{items.length}</span> data
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {activeTab === "links" &&
                      items.map((link) => <LinkCard key={link.id} link={link} />)}

                    {activeTab === "documents" &&
                      items.map((doc) => <DocumentCard key={doc.id} doc={doc} />)}

                    {activeTab === "scholarships" &&
                      items.map((scholarship) => (
                        <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
                      ))}
                  </div>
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
                    ) : (
                      <Award size={24} />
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
          {!isLoading && !isError && meta?.last_page > 1 && (
            <div className="mt-14 flex justify-start items-center gap-3">
              <button
                onClick={() => setPage((old) => Math.max(old - 1, 1))}
                disabled={page === 1}
                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  background: page === 1 ? "#f3f4f6" : "#01002A",
                  color: page === 1 ? "#9ca3af" : "#fff",
                }}
              >
                ← Sebelumnya
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: meta.last_page }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === meta.last_page || Math.abs(p - page) <= 1)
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
                        className="w-9 h-9 rounded-xl text-sm font-bold transition-all"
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
                onClick={() => setPage((old) => (old === meta.last_page ? old : old + 1))}
                disabled={page === meta.last_page}
                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  background: page === meta.last_page ? "#f3f4f6" : "#01002A",
                  color: page === meta.last_page ? "#9ca3af" : "#fff",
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
