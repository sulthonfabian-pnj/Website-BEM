import { useState, useEffect, useRef } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Link as LinkIcon,
  FileText,
  Trophy,
  Menu,
  LogOut,
  X,
  AlertTriangle,
  Key,
  Loader2,
  User,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import toast from "react-hot-toast";
import BaseModal from "../modal/BaseModal";
import logoBEM from "../../assets/images/logo.png";
import {
  useSignOut,
  useChangePassword,
  useUpdateUser,
} from "../../hooks/useAuth";

export const BEM_DEPARTMENTS = [
  "Pimpinan Inti (Ketua & Wakil Ketua Umum)",
  "Badan Pengembangan Internal (BPI)",
  "Divisi Satuan Pengendali Internal (SPI)",
  "Divisi Pengembangan Sumber Daya Manusia (PSDM)",
  "Biro Sekretaris Umum",
  "Biro Bendahara Umum",
  "Bidang Pergerakan & Pengabdian (BPP)",
  "Departemen Politik, Kajian & Aksi Strategis (Polkastrag)",
  "Departemen Sosial Masyarakat (Sosma)",
  "Bidang Kemahasiswaan (Kemas)",
  "Departemen Advokasi",
  "Departemen Penalaran & Keilmuan (P&K)",
  "Bidang Ruang Kreasi Mahasiswa (BRKM)",
  "Departemen Seni & Olahraga (Seniora)",
  "Departemen Kerohanian",
  "Bidang Komunikasi & Informasi (Kominfo)",
  "Departemen Desain Kreator",
  "Departemen Hubungan Masyarakat (Humas)",
];

const normalizeRole = (role) =>
  (role || "").toLowerCase() === "superadmin" ? "SuperAdmin" : "Admin";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState({
    id: "",
    name: "",
    email: "",
    role: "",
    departemen: "",
    jabatan: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    old_password: "",
    new_password: "",
    new_password_confirmation: "",
  });

  const [profileForm, setProfileForm] = useState({
    username: "",
    departemen: "",
    jabatan: "",
    role: "Admin",
  });

  const signOutMutation = useSignOut();
  const changePasswordMutation = useChangePassword();
  const updateProfileMutation = useUpdateUser();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        const normalized = normalizeRole(parsedUser.role);
        setCurrentUser({ ...parsedUser, role: normalized });
        setProfileForm({
          username: parsedUser.name || parsedUser.username || "",
          departemen: parsedUser.departemen || "",
          jabatan: parsedUser.jabatan || "",
          role: normalized,
        });
      } catch {
        navigate("/auth/sign-in");
      }
    } else {
      navigate("/auth/sign-in");
    }
  }, [navigate]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isSuperAdmin = (currentUser.role || "").toLowerCase() === "superadmin";

  const menuItems = [
    {
      title: "Dashboard",
      path: "/admin/dashboard",
      icon: <LayoutDashboard size={19} />,
    },
    {
      title: "Kelola Publikasi",
      path: "/admin/posts",
      icon: <FileText size={19} />,
    },
    {
      title: "Prestasi Mahasiswa",
      path: "/admin/achievements",
      icon: <Trophy size={19} />,
    },
    {
      title: "Pusat Layanan",
      path: "/admin/student-links",
      icon: <LinkIcon size={19} />,
    },
  ];

  if (isSuperAdmin) {
    menuItems.push({
      title: "Kelola Pengguna",
      path: "/admin/users",
      icon: <Users size={19} />,
    });
  }

  const isActivePath = (path) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  const activeTitle =
    menuItems.find((item) => isActivePath(item.path))?.title || "Admin Panel";

  const confirmLogout = () => {
    signOutMutation.mutate(undefined, {
      onSettled: () => {
        localStorage.removeItem("user");
        localStorage.removeItem("auth_token");
        setIsLogoutModalOpen(false);
        navigate("/auth/sign-in");
        toast.success("Berhasil keluar dari SIGAP Portal.");
      },
    });
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordForm.new_password !== passwordForm.new_password_confirmation) {
      return toast.error("Konfirmasi password baru tidak cocok!");
    }
    changePasswordMutation.mutate(passwordForm, {
      onSuccess: () => {
        toast.success("Password berhasil diubah!");
        setIsChangePasswordOpen(false);
        setPasswordForm({
          old_password: "",
          new_password: "",
          new_password_confirmation: "",
        });
      },
      onError: (err) =>
        toast.error(err.response?.data?.message || "Gagal mengubah password."),
    });
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();

    if (!currentUser.id) {
      return toast.error("ID User tidak ditemukan. Silakan login ulang.");
    }

    updateProfileMutation.mutate(
      { id: currentUser.id, ...profileForm },
      {
        onSuccess: () => {
          toast.success("Profil berhasil diperbarui!");
          const updatedUser = {
            ...currentUser,
            name: profileForm.username,
            departemen: profileForm.departemen,
            jabatan: profileForm.jabatan,
          };
          setCurrentUser(updatedUser);
          localStorage.setItem("user", JSON.stringify(updatedUser));
          setIsEditProfileOpen(false);
        },
        onError: (err) =>
          toast.error(
            err.response?.data?.message ||
              "Gagal memperbarui profil. Hanya SuperAdmin yang dapat mengubah data akun."
          ),
      }
    );
  };

  return (
    <div className="h-screen bg-[#f8fafc] flex overflow-hidden font-dm text-[#01002A]">
      {/* BACKDROP MOBILE */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#01002A]/60 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR SIGAP BEM PNJ */}
      <aside
        className={`bg-[#01002A] text-white border-r border-white/10 fixed inset-y-0 left-0 z-40 w-72 lg:w-64 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        } lg:relative lg:translate-x-0 flex flex-col h-full`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-white/10 shrink-0">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-3 text-white"
          >
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center p-1.5 shrink-0">
              <img
                src={logoBEM}
                alt="Logo BEM PNJ"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight block leading-none font-syne">
                SIGAP <span className="text-[#f9d506]">PNJ</span>
              </span>
              <span className="text-[10px] text-blue-200/70 font-medium tracking-wider uppercase block mt-0.5">
                Admin Portal 2026
              </span>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 -mr-1 text-blue-200/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
            aria-label="Tutup navigasi"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-1.5 flex-1 overflow-y-auto custom-scrollbar">
          <div className="text-[10px] font-bold text-blue-200/50 uppercase tracking-[0.18em] mb-3 px-3 mt-1 font-syne">
            Menu Utama
          </div>
          {menuItems.map((item) => {
            const active = isActivePath(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm transition-all duration-200 ${
                  active
                    ? "bg-[#5399EF] text-[#01002A] font-bold shadow-lg shadow-[#5399EF]/20"
                    : "text-blue-100/80 font-medium hover:bg-white/10 hover:text-white"
                }`}
              >
                <div className={active ? "text-[#01002A]" : "text-[#5399EF]"}>
                  {item.icon}
                </div>
                <span className="font-syne">{item.title}</span>
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-white/10">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold text-blue-200/80 hover:text-[#f9d506] hover:bg-white/5 transition-colors"
            >
              <span>Lihat Website Publik</span>
              <ExternalLink size={14} />
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-white/10 shrink-0">
          <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#f9d506] text-[#01002A] flex items-center justify-center font-extrabold text-sm font-syne shrink-0">
              {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : "A"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate font-syne">
                {currentUser.name || "Pengurus"}
              </p>
              <p className="text-[10px] font-semibold text-[#5399EF] uppercase tracking-wider mt-0.5 truncate">
                {currentUser.role || "Admin"}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative">
        <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-20 shrink-0 sticky top-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-[#01002A] hover:bg-slate-100 rounded-xl transition-colors"
              aria-label="Buka navigasi"
            >
              <Menu size={22} />
            </button>
            <div>
              <h2 className="font-bold text-base sm:text-lg text-[#01002A] font-syne leading-tight">
                {activeTitle}
              </h2>
              <p className="hidden sm:block text-[11px] text-slate-400">
                Kabinet Simpul Perubahan • BEM PNJ 2026
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-3 ml-auto relative"
            ref={dropdownRef}
          >
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2.5 hover:bg-slate-50 p-1.5 pl-3 rounded-xl border border-transparent hover:border-slate-200 transition-all group cursor-pointer"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-[#01002A] leading-none font-syne">
                  {currentUser.name}
                </p>
                <p className="text-[10px] text-[#5399EF] font-bold mt-1 uppercase tracking-wider">
                  {currentUser.role}
                </p>
              </div>
              <div className="w-9 h-9 bg-[#01002A] text-[#f9d506] rounded-full flex items-center justify-center font-bold uppercase shadow-sm group-hover:bg-[#5399EF] group-hover:text-[#01002A] transition-all font-syne">
                {currentUser.name ? currentUser.name.charAt(0) : "A"}
              </div>
              <ChevronDown
                size={14}
                className={`text-slate-400 transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-60 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden py-2">
                <div className="px-4 py-2.5 border-b border-slate-100 mb-1 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#01002A]/10 flex items-center justify-center font-bold text-[#01002A] font-syne shrink-0">
                    {currentUser.name ? currentUser.name.charAt(0) : "A"}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#01002A] truncate font-syne">
                      {currentUser.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {currentUser.email}
                    </p>
                  </div>
                </div>

                <div className="p-1.5 space-y-0.5">
                  {isSuperAdmin && (
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        setIsEditProfileOpen(true);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#5399EF] rounded-xl transition-colors cursor-pointer"
                    >
                      <User size={16} /> Edit Profil
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      setIsChangePasswordOpen(true);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#5399EF] rounded-xl transition-colors cursor-pointer"
                  >
                    <Key size={16} /> Ubah Password
                  </button>
                </div>

                <hr className="my-1 border-slate-100" />

                <div className="p-1.5">
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      setIsLogoutModalOpen(true);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                  >
                    <LogOut size={16} /> Keluar
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative z-0">
          <Outlet />
        </div>
      </main>

      {/* MODAL EDIT PROFIL */}
      <BaseModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        title="Perbarui Profil"
        maxWidth="max-w-md"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setIsEditProfileOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              form="profile-form"
              disabled={updateProfileMutation.isPending}
              className="px-5 py-2 bg-[#01002A] text-white rounded-xl text-sm font-bold hover:bg-[#5399EF] hover:text-[#01002A] disabled:opacity-60 flex items-center gap-2 transition-all cursor-pointer"
            >
              {updateProfileMutation.isPending && (
                <Loader2 size={16} className="animate-spin" />
              )}
              Simpan Perubahan
            </button>
          </div>
        }
      >
        <form id="profile-form" onSubmit={handleUpdateProfile} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email (Read Only)
            </label>
            <input
              type="text"
              value={currentUser.email}
              readOnly
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed outline-none text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Nama / Username
            </label>
            <input
              type="text"
              value={profileForm.username}
              onChange={(e) =>
                setProfileForm({ ...profileForm, username: e.target.value })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#5399EF] outline-none text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Bidang / Biro / Departemen
            </label>
            <select
              value={profileForm.departemen}
              onChange={(e) =>
                setProfileForm({ ...profileForm, departemen: e.target.value })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white focus:ring-2 focus:ring-[#5399EF] outline-none text-sm"
              required
            >
              <option value="">Pilih Departemen...</option>
              {profileForm.departemen &&
                !BEM_DEPARTMENTS.includes(profileForm.departemen) && (
                  <option value={profileForm.departemen}>
                    {profileForm.departemen}
                  </option>
                )}
              {BEM_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Jabatan
            </label>
            <input
              type="text"
              value={profileForm.jabatan}
              onChange={(e) =>
                setProfileForm({ ...profileForm, jabatan: e.target.value })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-[#5399EF] outline-none text-sm"
              required
            />
          </div>
        </form>
      </BaseModal>

      {/* MODAL UBAH PASSWORD */}
      <BaseModal
        isOpen={isChangePasswordOpen}
        onClose={() =>
          !changePasswordMutation.isPending && setIsChangePasswordOpen(false)
        }
        title="Ubah Password"
        maxWidth="max-w-md"
        footer={
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsChangePasswordOpen(false)}
              className="px-4 py-2 border border-slate-300 rounded-xl text-sm font-medium text-slate-600 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              form="change-password-form"
              disabled={changePasswordMutation.isPending}
              className="px-5 py-2 bg-[#01002A] text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-[#5399EF] hover:text-[#01002A] transition-all disabled:opacity-60 cursor-pointer"
            >
              {changePasswordMutation.isPending && (
                <Loader2 size={16} className="animate-spin" />
              )}
              Simpan Password
            </button>
          </div>
        }
      >
        <form
          id="change-password-form"
          onSubmit={handleChangePassword}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Password Lama
            </label>
            <input
              type="password"
              value={passwordForm.old_password}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  old_password: e.target.value,
                })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
              required
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Password Baru
            </label>
            <input
              type="password"
              value={passwordForm.new_password}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  new_password: e.target.value,
                })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
              required
              minLength={6}
              placeholder="Minimal 6 karakter"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Konfirmasi Password Baru
            </label>
            <input
              type="password"
              value={passwordForm.new_password_confirmation}
              onChange={(e) =>
                setPasswordForm({
                  ...passwordForm,
                  new_password_confirmation: e.target.value,
                })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
              required
              placeholder="••••••••"
            />
          </div>
        </form>
      </BaseModal>

      {/* MODAL LOGOUT */}
      <BaseModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        maxWidth="max-w-sm"
        footer={
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => setIsLogoutModalOpen(false)}
              disabled={signOutMutation.isPending}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              onClick={confirmLogout}
              disabled={signOutMutation.isPending}
              className="px-5 py-2.5 rounded-xl text-sm font-bold bg-red-600 text-white hover:bg-red-700 flex items-center gap-2 transition-all disabled:opacity-60 cursor-pointer"
            >
              {signOutMutation.isPending && (
                <Loader2 size={16} className="animate-spin" />
              )}
              Ya, Keluar
            </button>
          </div>
        }
      >
        <div className="text-center pt-2">
          <div className="mx-auto w-14 h-14 bg-red-50 border-4 border-red-100 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="text-red-500" size={26} />
          </div>
          <h3 className="text-lg font-bold text-[#01002A] mb-2 font-syne">
            Keluar dari SIGAP Portal?
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed px-2">
            Sesi Anda akan berakhir. Pastikan seluruh perubahan data telah
            disimpan sebelum keluar.
          </p>
        </div>
      </BaseModal>
    </div>
  );
}