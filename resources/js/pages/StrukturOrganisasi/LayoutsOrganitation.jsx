import React from "react";
import { Outlet, useLocation, useNavigate, Link } from "react-router-dom";
import GuestLayouts from "../../components/layout/GuestLayout";

const BREADCRUMB_MAP = {
  "/struktur-organisasi/bpi": {
    parent: "Badan Pengembangan Internal",
    depts: {
      psdm: "Divisi Pengembangan Sumber Daya Manusia",
      spi: "Divisi Satuan Pengendali Internal",
    },
  },
  "/struktur-organisasi/bbu": {
    parent: "Biro Bendahara Umum",
  },
  "/struktur-organisasi/bsu": {
    parent: "Biro Sekretaris Umum",
  },
  "/struktur-organisasi/bpp": {
    parent: "Bidang Pergerakan & Pengabdian",
    depts: {
      sospol: "Departemen Politik Kajian Aksi Strategis",
      sosma: "Departemen Sosial Masyarakat",
    },
  },
  "/struktur-organisasi/bk": {
    parent: "Bidang Kemahasiswaan",
    depts: {
      advokasi: "Departemen Advokasi",
      penalaran: "Departemen Penalaran dan Keilmuan",
    },
  },
  "/struktur-organisasi/brkm": {
    parent: "Bidang Ruang Kreasi Mahasiswa",
    depts: {
      "seni-olahraga": "Departemen Seni dan Olahraga",
      kerohanian: "Departemen Kerohanian",
    },
  },
  "/struktur-organisasi/kominfo": {
    parent: "Bidang Komunikasi dan Informasi",
    depts: {
      "humas-informasi": "Departemen Hubungan Masyarakat",
      "media-kreatif": "Departemen Desain Kreator",
    },
  },
};

const LayoutsOrganitation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isIndex =
    location.pathname === "/struktur-organisasi" ||
    location.pathname === "/struktur-organisasi/";

  const currentPath = location.pathname.replace(/\/$/, "");
  const config = BREADCRUMB_MAP[currentPath];
  const hash = location.hash.replace("#", "");

  const handleParentClick = () => {
    if (location.hash) {
      navigate(currentPath);
    }
  };

  return (
    <GuestLayouts>
      <div className="w-full bg-[#f8fafc] min-h-screen">
        {!isIndex && (
          <div className="pt-28 pb-12 max-w-7xl mx-auto px-5 md:px-8">
            {config && (
              <nav className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs font-bold text-slate-400 font-syne mb-8 text-left">
                <Link
                  to="/struktur-organisasi"
                  className="hover:text-[#5399EF] transition-colors uppercase tracking-wider"
                >
                  Struktur Organisasi
                </Link>
                <span className="text-slate-300">/</span>
                {hash && config.depts && config.depts[hash] ? (
                  <>
                    <button
                      onClick={handleParentClick}
                      className="hover:text-[#5399EF] transition-colors uppercase tracking-wider bg-transparent border-none p-0 cursor-pointer font-bold font-syne text-[10px] sm:text-xs text-slate-400"
                    >
                      {config.parent}
                    </button>
                    <span className="text-slate-300">/</span>
                    <span className="text-[#01002A] font-black uppercase tracking-wider">
                      {config.depts[hash]}
                    </span>
                  </>
                ) : (
                  <span className="text-[#01002A] font-black uppercase tracking-wider">
                    {config.parent}
                  </span>
                )}
              </nav>
            )}
            <Outlet />
          </div>
        )}
        {isIndex && <Outlet />}
      </div>
    </GuestLayouts>
  );
};

export default LayoutsOrganitation;