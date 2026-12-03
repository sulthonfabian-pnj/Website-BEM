import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";

const socials = [
  {
    name: "Instagram (@bempnj)",
    href: "https://www.instagram.com/bempnj/",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Twitter / X",
    href: "",
    icon: null,
  },
  {
    name: "YouTube",
    href: "",
    icon: null,
  },
].filter((item) => item.href && item.href !== "#");

const quickLinks = [
  { label: "Tentang BEM PNJ", to: "/#about" },
  { label: "Link Mahasiswa", to: "/student-links" },
  { label: "Berita & Kajian", to: "/posts" },
  { label: "Prestasi Mahasiswa", to: "/prestasi" },
  { label: "Struktur Organisasi", to: "/struktur-organisasi" },
];

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (e, to) => {
    if (to.startsWith("/#")) {
      const targetId = to.split("#")[1];
      if (location.pathname === "/") {
        e.preventDefault();
        const elem = document.getElementById(targetId);
        if (elem) {
          elem.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", to);
        }
      } else {
        e.preventDefault();
        navigate(to);
      }
    }
  };

  return (
    <footer style={{ background: "#01002A" }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 mb-5 group">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-black text-base shrink-0 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={logo}
                  alt="Logo BEM PNJ"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div
                  className="font-black text-white text-base leading-none"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  BEM PNJ
                </div>
                <div
                  className="text-xs leading-none mt-1"
                  style={{
                    color: "#5399EF",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  Kabinet Simpul Perubahan 2026
                </div>
              </div>
            </Link>
            <p
              className="text-sm leading-relaxed mb-5 max-w-sm"
              style={{
                color: "rgba(255,255,255,0.6)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Mewakili, memperjuangkan, dan menginspirasi seluruh mahasiswa
              Politeknik Negeri Jakarta menuju kampus yang aspiratif,
              kolaboratif, dan progresif.
            </p>
            {socials.length > 0 && (
              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    aria-label={s.name}
                    className="inline-flex items-center gap-2 px-3.5 h-9 rounded-xl text-xs font-medium transition-all duration-200 hover:scale-105 active:scale-95"
                    style={{
                      color: "rgba(255,255,255,0.75)",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(83,153,239,0.2)";
                      e.currentTarget.style.color = "#5399EF";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "rgba(255,255,255,0.06)";
                      e.currentTarget.style.color = "rgba(255,255,255,0.75)";
                    }}
                  >
                    {s.icon}
                    <span>@bempnj</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <div
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ fontFamily: "'Syne', sans-serif", color: "#5399EF" }}
            >
              Navigasi
            </div>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    onClick={(e) => handleLinkClick(e, l.to)}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      color: "rgba(255,255,255,0.6)",
                    }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div
              className="text-xs font-bold tracking-widest uppercase mb-5"
              style={{ fontFamily: "'Syne', sans-serif", color: "#5399EF" }}
            >
              Kontak Resmi
            </div>
            <ul
              className="flex flex-col gap-3 text-sm"
              style={{
                color: "rgba(255,255,255,0.6)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <li className="leading-relaxed">
                Gedung Administrasi Jurusan, Kampus Baru UI Depok 16425
              </li>
              <li>
                <a
                  href="https://wa.me/6281386336243"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                  style={{ color: "#f9d506" }}
                >
                  <span>WA: 0813-8633-6243</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact.bempnj@gmail.com"
                  className="hover:text-white transition-colors break-all"
                  style={{ color: "#5399EF" }}
                >
                  contact.bempnj@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="h-px mb-6"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />

        <div
          className="flex flex-wrap items-center justify-between gap-4 text-xs"
          style={{
            color: "rgba(255,255,255,0.4)",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          <span>
            © 2026 Badan Eksekutif Mahasiswa Politeknik Negeri Jakarta. Seluruh
            hak dilindungi.
          </span>
          <span
            className="flex items-center gap-1.5 font-semibold"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            Kabinet Simpul Perubahan
          </span>
        </div>
      </div>
    </footer>
  );
}
