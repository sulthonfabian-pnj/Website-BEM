import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import GuestLayouts from "../../components/layout/GuestLayout";
import { useAchievements } from "../../hooks/useAchievements";
import {
  Search,
  X,
  Award,
  Users,
  User,
  Calendar,
  GraduationCap,
  Trophy,
  Loader2,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const JURUSAN_LIST = [
  "Semua",
  "Teknik Sipil",
  "Teknik Mesin",
  "Teknik Elektro",
  "Akuntansi",
  "Administrasi Niaga",
  "Teknik Grafika & Penerbitan",
  "Teknik Informatika & Komputer",
];

const KATEGORI_LIST = ["Semua", "Individu", "Kelompok"];
const JENIS_LIST = ["Semua", "Akademik", "Non-Akademik"];
const PER_PAGE_OPTIONS = [9, 18, 36];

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
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const parseMultilineList = (rawText) => {
  if (!rawText) return [];
  return String(rawText)
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*(?:\(\d+\)|\d+[.)]|[-•])\s*/, "").trim())
    .filter(Boolean);
};

const buildTeamMembers = (achievement) => {
  const names = parseMultilineList(achievement.student_name);
  const nims = parseMultilineList(achievement.nim);
  const prodis = parseMultilineList(achievement.prodi);

  if (names.length === 0) {
    return [
      {
        name: achievement.student_name || "-",
        nim: achievement.nim || "",
        prodi: achievement.prodi || "",
      },
    ];
  }

  return names.map((name, idx) => ({
    name,
    nim: nims[idx] || (names.length === 1 ? nims[0] : "") || "",
    prodi: prodis[idx] || (prodis.length === 1 ? prodis[0] : "") || "",
  }));
};

const OutstandingStudentCard = ({ achievement, onSelect }) => {
  const members = buildTeamMembers(achievement);
  const isTeam = achievement.team_category === "Kelompok" || members.length > 1;
  const fallbackImg = isTeam
    ? "/images/prestasi/default-team.webp"
    : "/images/prestasi/default-avatar.webp";

  const primaryDisplay = isTeam
    ? members.length > 1
      ? `${members[0].name} & ${members.length - 1} Anggota`
      : members[0]?.name
    : members[0]?.name || achievement.student_name;

  return (
    <motion.div
      variants={cardVariants}
      onClick={() => onSelect(achievement)}
      className="flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-[#5399EF]/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group text-left h-full cursor-pointer"
    >
      <div className="aspect-[4/5] w-full bg-slate-100 overflow-hidden relative border-b border-slate-100/80">
        <img
          src={achievement.photo_url || fallbackImg}
          alt={primaryDisplay}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackImg;
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#01002A]/85 via-[#01002A]/30 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
          <span className="bg-[#f9d506] text-[#01002A] text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-xl font-syne shadow-md line-clamp-1 max-w-[70%]">
            🏆 {achievement.award}
          </span>
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1.5 rounded-xl backdrop-blur-md shadow-sm font-syne shrink-0 ${
              isTeam
                ? "bg-[#01002A]/85 text-white border border-white/15"
                : "bg-white/90 text-[#01002A]"
            }`}
          >
            {isTeam ? <Users size={11} /> : <User size={11} />}
            {achievement.team_category}
          </span>
        </div>

        {/* Bottom Overlay Info */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#5399EF]/90 text-white font-syne">
            {achievement.achievement_type}
          </span>
          {achievement.achieved_at_formatted && achievement.achieved_at_formatted !== "-" && (
            <span className="text-[11px] font-medium text-blue-100 font-dm flex items-center gap-1">
              <Calendar size={11} />
              {achievement.achieved_at_formatted}
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-2.5">
          <div className="text-[10px] font-black uppercase tracking-wider text-[#5399EF] font-syne line-clamp-1">
            {achievement.jurusan}
          </div>

          <h3 className="text-base md:text-lg font-black text-[#01002A] font-syne leading-snug line-clamp-2 group-hover:text-[#5399EF] transition-colors">
            {primaryDisplay}
          </h3>

          {isTeam && members.length > 1 && (
            <div className="flex flex-wrap gap-1 pt-0.5">
              {members.slice(0, 3).map((m, idx) => (
                <span
                  key={idx}
                  className="text-[11px] bg-slate-50 text-slate-600 border border-slate-200/70 px-2 py-0.5 rounded-md font-dm truncate max-w-[160px]"
                >
                  {m.name}
                </span>
              ))}
              {members.length > 3 && (
                <span className="text-[11px] bg-blue-50 text-[#5399EF] font-semibold px-2 py-0.5 rounded-md font-dm">
                  +{members.length - 3} lainnya
                </span>
              )}
            </div>
          )}

          <p className="text-slate-600 text-xs leading-relaxed font-dm line-clamp-2 font-medium pt-0.5">
            {achievement.competition_name}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#01002A] group-hover:text-[#5399EF] transition-colors font-syne">
          <span>{isTeam ? `Lihat Detail Tim (${members.length} Orang)` : "Lihat Detail Prestasi"}</span>
          <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};

const AchievementDetailModal = ({ achievement, onClose }) => {
  useEffect(() => {
    if (!achievement) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [achievement, onClose]);

  if (!achievement) return null;

  const members = buildTeamMembers(achievement);
  const isTeam = achievement.team_category === "Kelompok" || members.length > 1;
  const fallbackImg = isTeam
    ? "/images/prestasi/default-team.webp"
    : "/images/prestasi/default-avatar.webp";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#01002A]/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#01002A] text-white shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#f9d506] text-[#01002A] flex items-center justify-center">
                <Trophy size={16} />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#5399EF] font-bold font-syne">
                  Detail Capaian Prestasi
                </p>
                <h4 className="text-sm font-black font-syne text-white line-clamp-1">
                  {achievement.award}
                </h4>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Tutup modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-left">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Photo */}
              <div className="md:col-span-5">
                <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70 shadow-sm">
                  <img
                    src={achievement.photo_url || fallbackImg}
                    alt={achievement.student_name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackImg;
                    }}
                  />
                </div>
              </div>

              {/* Details */}
              <div className="md:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#f9d506]/25 text-[#01002A] border border-[#f9d506] font-syne">
                    🏆 {achievement.award}
                  </span>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-50 text-[#5399EF] border border-blue-100 font-syne">
                    {achievement.team_category}
                  </span>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-syne">
                    {achievement.achievement_type}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-bold text-[#5399EF] uppercase tracking-wider font-syne block mb-1">
                    Nama Kompetisi / Ajang
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#01002A] font-syne leading-snug">
                    {achievement.competition_name}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase font-syne mb-1">
                      <GraduationCap size={13} className="text-[#5399EF]" />
                      Jurusan
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#01002A] font-dm">
                      {achievement.jurusan}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase font-syne mb-1">
                      <Calendar size={13} className="text-[#5399EF]" />
                      Tanggal Capaian
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#01002A] font-dm">
                      {achievement.achieved_at_formatted || "-"}
                    </p>
                  </div>
                </div>

                {achievement.description && (
                  <div className="p-4 rounded-2xl bg-blue-50/40 border border-blue-100/70">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#5399EF] uppercase font-syne mb-1.5">
                      <BookOpen size={13} />
                      Deskripsi Capaian
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-dm">
                      {achievement.description}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Daftar Mahasiswa / Anggota Tim */}
            <div className="border-t border-slate-100 pt-5">
              <h4 className="text-xs font-black uppercase tracking-[0.16em] text-[#01002A] font-syne mb-3 flex items-center gap-2">
                {isTeam ? <Users size={15} className="text-[#5399EF]" /> : <User size={15} className="text-[#5399EF]" />}
                {isTeam ? `Daftar Anggota Tim (${members.length} Mahasiswa)` : "Profil Mahasiswa Berprestasi"}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {members.map((member, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50/90 border border-slate-200/60"
                  >
                    <div className="w-7 h-7 rounded-xl bg-[#01002A] text-white text-xs font-black flex items-center justify-center shrink-0 font-syne mt-0.5">
                      {index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#01002A] font-syne leading-snug">
                        {member.name}
                      </p>
                      {(member.nim || member.prodi) && (
                        <p className="text-xs text-slate-500 font-dm mt-0.5 leading-relaxed">
                          {member.nim && <span>NIM: {member.nim}</span>}
                          {member.nim && member.prodi && <span> • </span>}
                          {member.prodi && <span>{member.prodi}</span>}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

function PrestasiPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState(searchParams.get("search") || "");
  const [debouncedSearch, setDebouncedSearch] = useState(searchParams.get("search") || "");
  const [jurusan, setJurusan] = useState(searchParams.get("jurusan") || "Semua");
  const [teamCategory, setTeamCategory] = useState(searchParams.get("kategori") || "Semua");
  const [achievementType, setAchievementType] = useState(searchParams.get("jenis") || "Semua");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "terbaru");
  const [perPage, setPerPage] = useState(() => {
    const p = Number(searchParams.get("per_page"));
    return PER_PAGE_OPTIONS.includes(p) ? p : 9;
  });
  const [page, setPage] = useState(() => Math.max(1, Number(searchParams.get("page")) || 1));
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    if (urlSearch !== debouncedSearch) {
      setSearchInput(urlSearch);
      setDebouncedSearch(urlSearch);
      setPage(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.get("search")]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (debouncedSearch !== searchInput) {
        setDebouncedSearch(searchInput);
        setPage(1);
      }
    }, 450);
    return () => clearTimeout(t);
  }, [searchInput, debouncedSearch]);

  useEffect(() => {
    const params = {};
    if (debouncedSearch) params.search = debouncedSearch;
    if (jurusan !== "Semua") params.jurusan = jurusan;
    if (teamCategory !== "Semua") params.kategori = teamCategory;
    if (achievementType !== "Semua") params.jenis = achievementType;
    if (sortBy !== "terbaru") params.sort = sortBy;
    if (perPage !== 9) params.per_page = String(perPage);
    if (page > 1) params.page = String(page);
    setSearchParams(params, { replace: true });
  }, [debouncedSearch, jurusan, teamCategory, achievementType, sortBy, perPage, page, setSearchParams]);

  const queryParams = {
    page,
    per_page: perPage,
    sort: sortBy,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(jurusan !== "Semua" && { jurusan }),
    ...(teamCategory !== "Semua" && { team_category: teamCategory }),
    ...(achievementType !== "Semua" && { achievement_type: achievementType }),
  };

  const { data, isLoading, isError } = useAchievements(queryParams);
  const achievements = data?.data || [];
  const meta = data?.meta || {};
  const totalItems = meta.total ?? achievements.length;
  const lastPage = meta.last_page || 1;

  const hasActiveFilter =
    Boolean(debouncedSearch) ||
    jurusan !== "Semua" ||
    teamCategory !== "Semua" ||
    achievementType !== "Semua";

  const resetAllFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setJurusan("Semua");
    setTeamCategory("Semua");
    setAchievementType("Semua");
    setSortBy("terbaru");
    setPage(1);
  };

  const pageNums = lastPage
    ? Array.from({ length: lastPage }, (_, i) => i + 1)
        .filter((p) => p === 1 || p === lastPage || Math.abs(p - page) <= 1)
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

          {/* Glowing blur */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10 space-y-8">
            {/* Judul & Search Box */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="text-left max-w-2xl">
                <span className="text-xs font-black tracking-[0.2em] uppercase text-[#5399EF] block mb-2 font-syne">
                  IKM Politeknik Negeri Jakarta
                </span>
                <h1 className="text-4xl md:text-5xl font-black text-white font-syne">
                  Prestasi <span className="text-[#5399EF]">Mahasiswa</span>
                </h1>
                <p className="text-sm md:text-base mt-3 text-blue-100/75 font-dm leading-relaxed">
                  Apresiasi atas jejak langkah dan capaian membanggakan mahasiswa Politeknik Negeri Jakarta di kancah nasional maupun internasional.
                </p>
              </div>

              {/* Kotak Pencarian & Urutan */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
                <div className="w-full sm:w-[300px] relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Search size={16} className="text-[#5399EF]" />
                  </div>
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Cari nama, NIM, kompetisi, juara..."
                    className="w-full pl-10 pr-10 py-3 md:py-2.5 rounded-2xl md:rounded-xl text-sm outline-none border border-white/15 bg-white/10 text-white placeholder:text-slate-400 focus:bg-white focus:text-[#01002A] focus:border-[#5399EF] focus:ring-4 focus:ring-blue-500/10 transition-all font-dm"
                  />
                  {searchInput && (
                    <button
                      onClick={() => setSearchInput("")}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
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
                  className="w-full sm:w-[155px] text-xs font-bold rounded-2xl md:rounded-xl px-4 py-3 md:py-2.5 outline-none border transition-all bg-white/10 text-white border-white/15 cursor-pointer focus:bg-white focus:text-[#01002A] font-syne"
                >
                  <option value="terbaru" className="text-[#01002A]">
                    Terbaru
                  </option>
                  <option value="terlama" className="text-[#01002A]">
                    Terlama
                  </option>
                  <option value="nama_az" className="text-[#01002A]">
                    Nama (A–Z)
                  </option>
                </select>
              </div>
            </div>

            {/* Filter Bar: Jurusan, Kategori, Jenis */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-4 md:p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Dropdown Jurusan */}
                <div className="md:col-span-5 text-left">
                  <label className="block text-[10px] font-black uppercase tracking-[0.18em] text-blue-200/70 mb-1.5 font-syne">
                    Jurusan PNJ
                  </label>
                  <select
                    value={jurusan}
                    onChange={(e) => {
                      setJurusan(e.target.value);
                      setPage(1);
                    }}
                    className="w-full text-xs font-bold rounded-xl px-3.5 py-2.5 outline-none border border-white/15 bg-white/10 text-white focus:bg-white focus:text-[#01002A] transition-all cursor-pointer font-syne"
                  >
                    {JURUSAN_LIST.map((j) => (
                      <option key={j} value={j} className="text-[#01002A]">
                        {j === "Semua" ? "Semua Jurusan (7 Jurusan)" : j}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Pill Kategori (Individu / Kelompok) */}
                <div className="md:col-span-3 text-left">
                  <label className="block text-[10px] font-black uppercase tracking-[0.18em] text-blue-200/70 mb-1.5 font-syne">
                    Kategori Peserta
                  </label>
                  <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 gap-1">
                    {KATEGORI_LIST.map((kat) => {
                      const active = teamCategory === kat;
                      return (
                        <button
                          key={kat}
                          onClick={() => {
                            setTeamCategory(kat);
                            setPage(1);
                          }}
                          className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer font-syne ${
                            active
                              ? "bg-[#5399EF] text-white shadow-sm"
                              : "text-blue-100/70 hover:text-white"
                          }`}
                        >
                          {kat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Pill Jenis (Akademik / Non-Akademik) */}
                <div className="md:col-span-4 text-left">
                  <label className="block text-[10px] font-black uppercase tracking-[0.18em] text-blue-200/70 mb-1.5 font-syne">
                    Jenis Prestasi
                  </label>
                  <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 gap-1">
                    {JENIS_LIST.map((jns) => {
                      const active = achievementType === jns;
                      return (
                        <button
                          key={jns}
                          onClick={() => {
                            setAchievementType(jns);
                            setPage(1);
                          }}
                          className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold transition-all cursor-pointer font-syne whitespace-nowrap ${
                            active
                              ? "bg-[#f9d506] text-[#01002A] shadow-sm"
                              : "text-blue-100/70 hover:text-white"
                          }`}
                        >
                          {jns}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {hasActiveFilter && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
                  <span className="text-blue-100/80 font-dm">
                    Ditemukan <strong className="text-white">{totalItems}</strong> data prestasi sesuai filter aktif.
                  </span>
                  <button
                    onClick={resetAllFilters}
                    className="text-[#f9d506] hover:underline font-bold font-syne cursor-pointer"
                  >
                    Reset Semua Filter
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
          {isLoading ? (
            <div className="py-24 flex flex-col items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-blue-50 text-[#5399EF]">
                <Loader2 size={24} className="animate-spin" />
              </div>
              <p className="text-sm text-slate-500 font-dm">
                Memuat data prestasi mahasiswa...
              </p>
            </div>
          ) : isError ? (
            <div className="py-20 text-center">
              <p className="text-sm font-semibold text-red-500 font-dm">
                Gagal memuat data prestasi mahasiswa. Silakan muat ulang halaman.
              </p>
            </div>
          ) : achievements.length > 0 ? (
            <motion.div
              key={`${page}-${perPage}-${jurusan}-${teamCategory}-${achievementType}-${sortBy}-${debouncedSearch}`}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {achievements.map((achievement) => (
                <OutstandingStudentCard
                  key={achievement.id}
                  achievement={achievement}
                  onSelect={setSelectedAchievement}
                />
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
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-blue-50 text-[#5399EF]">
                <Award size={24} />
              </div>
              <p className="text-sm font-bold text-slate-600 font-syne">
                {hasActiveFilter
                  ? "Tidak ada data prestasi mahasiswa yang cocok dengan filter pencarian."
                  : "Belum ada data mahasiswa berprestasi."}
              </p>
              {hasActiveFilter && (
                <button
                  onClick={resetAllFilters}
                  className="text-xs font-bold hover:underline mt-1 cursor-pointer font-syne text-[#5399EF]"
                >
                  Reset filter & pencarian
                </button>
              )}
            </div>
          )}

          {/* BAGIAN BAWAH: INFO HALAMAN, PER PAGE & PAGINATION */}
          {!isLoading && !isError && totalItems > 0 && (
            <div className="mt-14 flex flex-col lg:flex-row items-center justify-between gap-6 border-t border-slate-200/70 pt-8">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                <div className="relative">
                  <select
                    value={perPage}
                    onChange={(e) => {
                      setPerPage(Number(e.target.value));
                      setPage(1);
                    }}
                    className="text-xs font-bold rounded-xl px-4 py-2.5 outline-none cursor-pointer bg-white border border-slate-200 text-[#01002A] font-syne shadow-xs"
                  >
                    {PER_PAGE_OPTIONS.map((n) => (
                      <option key={n} value={n}>
                        Tampilkan {n} data
                      </option>
                    ))}
                  </select>
                </div>

                <span className="text-sm text-slate-500 font-dm text-left">
                  Menampilkan{" "}
                  <strong className="text-[#01002A]">
                    {meta.from || 1}–{meta.to || achievements.length}
                  </strong>{" "}
                  dari <strong className="text-[#01002A]">{totalItems}</strong> capaian prestasi
                </span>
              </div>

              {lastPage > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setPage((p) => Math.max(p - 1, 1));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    disabled={page === 1}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-syne"
                    style={{
                      background: page === 1 ? "#f3f4f6" : "#01002A",
                      color: page === 1 ? "#9ca3af" : "#fff",
                    }}
                  >
                    ← Prev
                  </button>

                  <div className="hidden sm:flex items-center gap-1">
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
                          onClick={() => {
                            setPage(p);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="w-9 h-9 rounded-xl text-sm font-bold transition-all cursor-pointer font-syne"
                          style={{
                            background: p === page ? "#5399EF" : "#fff",
                            color: p === page ? "#fff" : "rgba(1,0,42,0.65)",
                            border:
                              p === page
                                ? "none"
                                : "1px solid rgba(1,0,42,0.08)",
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
                    onClick={() => {
                      setPage((p) => (p < lastPage ? p + 1 : p));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    disabled={page === lastPage}
                    className="px-4 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer font-syne"
                    style={{
                      background: page === lastPage ? "#f3f4f6" : "#01002A",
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

        {/* Modal Detail Prestasi & Anggota Tim */}
        <AchievementDetailModal
          achievement={selectedAchievement}
          onClose={() => setSelectedAchievement(null)}
        />
      </div>
    </GuestLayouts>
  );
}

export default PrestasiPage;
