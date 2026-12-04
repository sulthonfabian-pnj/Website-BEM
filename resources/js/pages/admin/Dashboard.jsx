import { Link } from "react-router-dom";
import {
  FileText,
  Trophy,
  Award,
  Link as LinkIcon,
  FolderDown,
  Briefcase,
  Users,
  RefreshCw,
  ArrowUpRight,
  Plus,
  AlertCircle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAdminStats } from "../../hooks/useAdminStats";

const PIE_COLORS = ["#01002A", "#5399EF", "#f9d506", "#10b981", "#6366f1"];

const shortJurusanLabel = (name = "") => {
  const map = {
    "Teknik Informatika dan Komputer": "TIK",
    "Teknik Elektro": "TE",
    "Teknik Mesin": "TM",
    "Teknik Sipil": "TS",
    "Teknik Grafika dan Penerbitan": "TGP",
    "Administrasi Niaga": "AN",
    Akuntansi: "AK",
  };
  return map[name] || (name.length > 14 ? `${name.slice(0, 12)}…` : name);
};

export default function Dashboard() {
  const { data: stats, isLoading, isError, refetch, isFetching } = useAdminStats();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 bg-slate-200/80 rounded-2xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-slate-200/80 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 h-80 bg-slate-200/80 rounded-2xl" />
          <div className="lg:col-span-5 h-80 bg-slate-200/80 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (isError || !stats) {
    return (
      <div className="bg-white border border-red-200 rounded-2xl p-8 text-center max-w-lg mx-auto my-12">
        <AlertCircle className="mx-auto text-red-500 mb-3" size={36} />
        <h3 className="text-lg font-bold text-[#01002A] font-syne mb-1">
          Gagal Memuat Statistik Dashboard
        </h3>
        <p className="text-sm text-slate-500 mb-5">
          Pastikan server API Laravel berjalan dan sesi login Anda masih aktif.
        </p>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#01002A] text-white text-sm font-bold hover:bg-[#5399EF] hover:text-[#01002A] transition-colors cursor-pointer"
        >
          <RefreshCw size={16} /> Coba Lagi
        </button>
      </div>
    );
  }

  const { counts, distributions, recent } = stats;

  const jurusanChartData = (distributions?.achievements_by_jurusan || []).map(
    (item) => ({
      ...item,
      shortName: shortJurusanLabel(item.jurusan),
    })
  );

  const postCategoryData = distributions?.posts_by_category || [];
  const teamCategoryData = distributions?.achievements_by_team_category || [];
  const achievementTypeData = distributions?.achievements_by_type || [];

  const primaryCards = [
    {
      title: "Total Publikasi",
      value: counts.posts,
      sub: `${counts.posts_published} Published • ${counts.posts_draft} Draft`,
      icon: FileText,
      to: "/admin/posts",
      iconBg: "bg-[#01002A] text-[#f9d506]",
    },
    {
      title: "Prestasi Mahasiswa",
      value: counts.achievements,
      sub: "Capaian terpublikasi IKM PNJ",
      icon: Trophy,
      to: "/admin/achievements",
      iconBg: "bg-[#5399EF]/15 text-[#01002A]",
    },
    {
      title: "Beasiswa & Lomba Aktif",
      value: counts.scholarships_open + counts.competitions_open,
      sub: `${counts.scholarships_open}/${counts.scholarships} Beasiswa • ${counts.competitions_open}/${counts.competitions} Lomba`,
      icon: Award,
      to: "/admin/student-links",
      iconBg: "bg-[#f9d506]/25 text-[#01002A]",
    },
    {
      title: "Dokumen & Tautan",
      value: counts.documents + counts.portal_links,
      sub: `${counts.documents} Dokumen • ${counts.portal_links} Tautan`,
      icon: FolderDown,
      to: "/admin/student-links",
      iconBg: "bg-emerald-100 text-emerald-700",
    },
  ];

  return (
    <div className="space-y-6">
      {/* HERO BANNER */}
      <div className="bg-gradient-to-r from-[#01002A] to-[#0b1e4f] text-white rounded-2xl p-6 sm:p-7 shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#f9d506] mb-1.5 font-syne">
              SIGAP PNJ • Ringkasan Real-Time
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-syne leading-tight">
              Panel Kontrol BEM PNJ 2026
            </h1>
            <p className="text-blue-100/75 text-sm mt-1 max-w-xl">
              Pantau statistik publikasi, direktori prestasi mahasiswa, dan pusat
              layanan informasi IKM PNJ secara langsung dari database.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/admin/posts/create"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f9d506] text-[#01002A] font-bold text-xs sm:text-sm hover:brightness-105 transition-all font-syne"
            >
              <Plus size={16} /> Buat Publikasi
            </Link>
            <Link
              to="/admin/achievements"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white font-bold text-xs sm:text-sm hover:bg-white/20 transition-all font-syne"
            >
              <Trophy size={15} /> Kelola Prestasi
            </Link>
            <button
              onClick={() => refetch()}
              disabled={isFetching}
              title="Muat ulang statistik"
              className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-blue-100 hover:bg-white/20 transition-all cursor-pointer"
            >
              <RefreshCw size={16} className={isFetching ? "animate-spin" : ""} />
            </button>
          </div>
        </div>
      </div>

      {/* 4 KARTU METRIK UTAMA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {primaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              to={card.to}
              className="group bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-[#5399EF] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                >
                  <Icon size={20} />
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-slate-300 group-hover:text-[#5399EF] transition-colors"
                />
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold text-slate-500">
                  {card.title}
                </p>
                <h3 className="text-3xl font-extrabold text-[#01002A] font-syne mt-0.5">
                  {card.value}
                </h3>
                <p className="text-[11px] text-slate-400 mt-1">{card.sub}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* BARIS METRIK SEKUNDER */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white px-5 py-4 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-slate-100 text-[#01002A]">
              <Briefcase size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Info Magang Aktif</p>
              <p className="text-lg font-bold text-[#01002A] font-syne">
                {counts.internships_open}{" "}
                <span className="text-xs font-normal text-slate-400">
                  / {counts.internships} total
                </span>
              </p>
            </div>
          </div>
          <Link
            to="/admin/student-links"
            className="text-xs font-bold text-[#5399EF] hover:underline"
          >
            Kelola
          </Link>
        </div>

        <div className="bg-white px-5 py-4 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-slate-100 text-[#01002A]">
              <LinkIcon size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Tautan Akademik</p>
              <p className="text-lg font-bold text-[#01002A] font-syne">
                {counts.portal_links}
              </p>
            </div>
          </div>
          <Link
            to="/admin/student-links"
            className="text-xs font-bold text-[#5399EF] hover:underline"
          >
            Kelola
          </Link>
        </div>

        <div className="bg-white px-5 py-4 rounded-xl border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-slate-100 text-[#01002A]">
              <Users size={18} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Akun Pengurus Terdaftar</p>
              <p className="text-lg font-bold text-[#01002A] font-syne">
                {counts.users}
              </p>
            </div>
          </div>
          <Link
            to="/admin/users"
            className="text-xs font-bold text-[#5399EF] hover:underline"
          >
            Detail
          </Link>
        </div>
      </div>

      {/* GRAFIK RECHARTS NYATA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Prestasi per Jurusan */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-[#01002A] font-syne">
                Distribusi Prestasi per Jurusan
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Jumlah capaian mahasiswa terdata berdasarkan 7 jurusan PNJ
              </p>
            </div>
          </div>
          <div className="h-72">
            {jurusanChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={jurusanChartData}
                  margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />
                  <XAxis
                    dataKey="shortName"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#475569", fontWeight: 600 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                    tick={{ fontSize: 12, fill: "#64748B" }}
                  />
                  <Tooltip
                    cursor={{ fill: "#F1F5F9" }}
                    formatter={(value) => [`${value} prestasi`, "Total"]}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.jurusan || ""
                    }
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #E2E8F0",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="total"
                    fill="#01002A"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={44}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-slate-400">
                Belum ada data prestasi.
              </div>
            )}
          </div>
        </div>

        {/* Distribusi Kategori Publikasi & Ringkasan Prestasi */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-[#01002A] font-syne">
              Publikasi per Kategori
            </h3>
            <p className="text-xs text-slate-400 mt-0.5 mb-3">
              Proporsi Berita, Kajian, dan Event BEM PNJ
            </p>

            <div className="h-48">
              {postCategoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={postCategoryData}
                      dataKey="total"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={78}
                      paddingAngle={4}
                    >
                      {postCategoryData.map((entry, idx) => (
                        <Cell
                          key={entry.category}
                          fill={PIE_COLORS[idx % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value, name) => [`${value} artikel`, name]}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E2E8F0",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-sm text-slate-400">
                  Belum ada data publikasi.
                </div>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {postCategoryData.map((item, idx) => (
                <div
                  key={item.category}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      backgroundColor: PIE_COLORS[idx % PIE_COLORS.length],
                    }}
                  />
                  <span>
                    {item.category} ({item.total})
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 mt-4 border-t border-slate-100">
            <div className="p-3 rounded-xl bg-[#f8fafc] border border-slate-200/70">
              <p className="text-[11px] font-bold text-slate-400 uppercase font-syne">
                Kategori Tim
              </p>
              <div className="mt-1 space-y-0.5 text-xs text-[#01002A] font-semibold">
                {teamCategoryData.map((t) => (
                  <div key={t.team_category} className="flex justify-between">
                    <span className="text-slate-600 font-normal">
                      {t.team_category}
                    </span>
                    <span>{t.total}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#f8fafc] border border-slate-200/70">
              <p className="text-[11px] font-bold text-slate-400 uppercase font-syne">
                Jenis Prestasi
              </p>
              <div className="mt-1 space-y-0.5 text-xs text-[#01002A] font-semibold">
                {achievementTypeData.map((t) => (
                  <div key={t.achievement_type} className="flex justify-between">
                    <span className="text-slate-600 font-normal">
                      {t.achievement_type}
                    </span>
                    <span>{t.total}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AKTIVITAS TERBARU: PUBLIKASI & PRESTASI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Publikasi Terbaru */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-base font-bold text-[#01002A] font-syne">
              Publikasi Terbaru
            </h3>
            <Link
              to="/admin/posts"
              className="text-xs font-bold text-[#5399EF] hover:underline"
            >
              Lihat Semua →
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {(recent?.posts || []).length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-400">
                Belum ada publikasi.
              </div>
            ) : (
              recent.posts.map((post) => (
                <div
                  key={post.id}
                  className="px-6 py-3.5 hover:bg-slate-50/80 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <Link
                      to={`/admin/posts/edit/${post.id}`}
                      className="text-sm font-bold text-[#01002A] hover:text-[#5399EF] line-clamp-1 font-syne"
                    >
                      {post.title}
                    </Link>
                    <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                      <span>{post.category}</span>
                      <span>•</span>
                      <span>{post.creator_name}</span>
                      <span>•</span>
                      <span>{post.created_at}</span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      post.status === "Published"
                        ? "bg-emerald-100 text-emerald-700"
                        : post.status === "Draft"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {post.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Prestasi Terbaru */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-base font-bold text-[#01002A] font-syne">
              Prestasi Mahasiswa Terbaru
            </h3>
            <Link
              to="/admin/achievements"
              className="text-xs font-bold text-[#5399EF] hover:underline"
            >
              Lihat Semua →
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {(recent?.achievements || []).length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-400">
                Belum ada data prestasi.
              </div>
            ) : (
              recent.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className="px-6 py-3.5 hover:bg-slate-50/80 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#01002A] line-clamp-1 font-syne">
                      {ach.student_name}
                    </p>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {ach.award} — {ach.competition_name}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {ach.jurusan} • {ach.achieved_at}
                    </p>
                  </div>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#5399EF]/15 text-[#01002A]">
                    {ach.team_category}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}