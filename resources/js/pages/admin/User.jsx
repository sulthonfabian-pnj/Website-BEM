import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Search, Loader2, X, Shield } from "lucide-react";
import { useDebounce } from "use-debounce";
import toast from "react-hot-toast";
import BaseModal from "../../components/modal/BaseModal";
import BaseConfirmModal from "../../components/modal/BaseConfirmModal";
import { BEM_DEPARTMENTS } from "../../components/layout/AdminLayout";
import {
  useUsers,
  useCreateAccount,
  useUpdateUser,
  useDeleteUser,
} from "../../hooks/useAuth";

export default function Users() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch] = useDebounce(searchTerm, 500);
  const [page, setPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    departemen: "",
    jabatan: "",
    role: "Admin",
  });

  const {
    data: responseData,
    isLoading,
    isError,
    isFetching,
  } = useUsers(debouncedSearch, page);

  const createMutation = useCreateAccount();
  const updateMutation = useUpdateUser();
  const deleteMutation = useDeleteUser();

  const users = responseData?.data || [];
  const meta = responseData?.meta;

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const openModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        username: user.username || "",
        email: user.email || "",
        password: "",
        departemen: user.departemen || "",
        jabatan: user.jabatan || "",
        role:
          (user.role || "").toLowerCase() === "superadmin"
            ? "SuperAdmin"
            : "Admin",
      });
    } else {
      setEditingUser(null);
      setFormData({
        username: "",
        email: "",
        password: "",
        departemen: "",
        jabatan: "",
        role: "Admin",
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingUser) {
      if (formData.password && formData.password.length < 8) {
        return toast.error("Password baru minimal 8 karakter.");
      }
      updateMutation.mutate(
        { id: editingUser.id, ...formData },
        {
          onSuccess: () => {
            toast.success("Data pengguna berhasil diperbarui!");
            setIsModalOpen(false);
          },
          onError: (error) =>
            toast.error(
              error.response?.data?.message || "Gagal memperbarui pengguna."
            ),
        }
      );
    } else {
      if (!formData.password || formData.password.length < 6) {
        return toast.error("Password wajib diisi minimal 6 karakter.");
      }
      createMutation.mutate(formData, {
        onSuccess: () => {
          toast.success("Pengguna baru berhasil dibuat!");
          setIsModalOpen(false);
        },
        onError: (error) =>
          toast.error(
            error.response?.data?.message || "Gagal membuat pengguna."
          ),
      });
    }
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      deleteMutation.mutate(itemToDelete.id, {
        onSuccess: () => {
          toast.success("Pengguna berhasil dihapus!");
          setIsDeleteModalOpen(false);
          setItemToDelete(null);
        },
        onError: (error) =>
          toast.error(
            error.response?.data?.message || "Gagal menghapus pengguna."
          ),
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 border-l-4 border-l-[#01002A]">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#01002A] font-syne">
            Kelola Pengguna
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Atur akun admin pengurus BEM PNJ 2026 dan hak akses SuperAdmin.
          </p>
        </div>
        <button
          onClick={() => openModal()}
          className="bg-[#01002A] text-white px-4 py-2.5 rounded-xl hover:bg-[#5399EF] hover:text-[#01002A] font-bold text-sm transition-colors shadow-sm flex items-center gap-2 cursor-pointer font-syne"
        >
          <Plus size={18} /> Tambah Pengguna
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Cari username, email, atau departemen..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 bg-[#f8fafc] border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#5399EF] outline-none text-sm transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>
        {isFetching && (
          <Loader2 className="animate-spin text-[#5399EF]" size={20} />
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden relative">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-[#f8fafc] text-[#01002A] border-b border-slate-200 font-syne">
              <tr>
                <th className="px-6 py-4 font-bold">Pengguna</th>
                <th className="px-6 py-4 font-bold">Bidang / Departemen</th>
                <th className="px-6 py-4 font-bold">Role</th>
                <th className="px-6 py-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>

            <tbody
              className={`divide-y divide-slate-100 transition-opacity duration-200 ${
                isFetching && !isLoading ? "opacity-50" : "opacity-100"
              }`}
            >
              {isLoading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4">
                      <div className="h-4 bg-slate-200 rounded w-32 mb-2" />
                      <div className="h-3 bg-slate-100 rounded w-40" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 bg-slate-200 rounded w-36 mb-2" />
                      <div className="h-3 bg-slate-100 rounded w-20" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-6 bg-slate-100 rounded w-20" />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="h-8 bg-slate-100 rounded w-20 ml-auto" />
                    </td>
                  </tr>
                ))
              ) : isError ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-8 text-center text-red-500 font-medium"
                  >
                    Gagal memuat data pengguna dari server.
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-8 text-center text-slate-500"
                  >
                    Tidak ada pengguna ditemukan.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const isSuper =
                    (user.role || "").toLowerCase() === "superadmin";
                  return (
                    <tr
                      key={user.id}
                      className="hover:bg-[#5399EF]/5 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <p className="font-bold text-[#01002A] font-syne">
                          {user.username}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {user.email}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-slate-800">
                          {user.departemen}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {user.jabatan}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 border rounded-full text-xs font-bold font-syne ${
                            isSuper
                              ? "bg-[#01002A] text-[#f9d506] border-[#01002A]"
                              : "bg-[#5399EF]/15 text-[#01002A] border-[#5399EF]/30"
                          }`}
                        >
                          <Shield size={12} />
                          {isSuper ? "SuperAdmin" : "Admin"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openModal(user)}
                            className="p-2 text-[#01002A] bg-slate-100 hover:bg-[#5399EF] hover:text-white rounded-lg transition-colors cursor-pointer"
                            title="Edit pengguna"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => {
                              setItemToDelete(user);
                              setIsDeleteModalOpen(true);
                            }}
                            className="p-2 text-red-600 bg-red-50 hover:bg-red-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                            title="Hapus pengguna"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {meta && meta.last_page > 1 && (
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 px-4 sm:px-6 py-4 border-t border-slate-200 bg-[#f8fafc] font-medium">
            <span className="text-xs sm:text-sm text-slate-500 text-center sm:text-left">
              Menampilkan {meta.from || 0} – {meta.to || 0} dari {meta.total} pengguna
            </span>

            <div className="flex justify-center sm:justify-end gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1 || isFetching}
                className="flex-1 sm:flex-none px-4 py-2 text-xs sm:text-sm border border-slate-300 bg-white rounded-xl hover:bg-slate-50 disabled:opacity-50 transition-all cursor-pointer"
              >
                Sebelumnya
              </button>

              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page === meta.last_page || isFetching}
                className="flex-1 sm:flex-none px-4 py-2 text-xs sm:text-sm border border-slate-300 bg-white rounded-xl hover:bg-slate-50 disabled:opacity-50 transition-all cursor-pointer"
              >
                Berikutnya
              </button>
            </div>
          </div>
        )}
      </div>

      <BaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingUser ? "Edit Data Pengguna" : "Tambah Pengguna Baru"}
        maxWidth="max-w-lg"
        footer={
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2.5 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              form="user-form"
              disabled={createMutation.isPending || updateMutation.isPending}
              className="px-5 py-2.5 bg-[#01002A] text-white font-bold rounded-xl hover:bg-[#5399EF] hover:text-[#01002A] flex items-center gap-2 disabled:opacity-60 transition-colors cursor-pointer font-syne"
            >
              {(createMutation.isPending || updateMutation.isPending) && (
                <Loader2 size={16} className="animate-spin" />
              )}
              Simpan
            </button>
          </div>
        }
      >
        <form id="user-form" onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Nama / Username
            </label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex justify-between">
              <span>Password</span>
              {editingUser && (
                <span className="text-slate-400 text-xs font-normal">
                  (Kosongkan jika tidak ingin mengubah)
                </span>
              )}
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
              placeholder={editingUser ? "Minimal 8 karakter jika diubah" : "Minimal 6 karakter"}
              required={!editingUser}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Bidang / Biro / Departemen BEM PNJ 2026
            </label>
            <select
              value={formData.departemen}
              onChange={(e) =>
                setFormData({ ...formData, departemen: e.target.value })
              }
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
              required
            >
              <option value="">Pilih Bidang / Biro / Departemen...</option>
              {formData.departemen &&
                !BEM_DEPARTMENTS.includes(formData.departemen) && (
                  <option value={formData.departemen}>
                    {formData.departemen}
                  </option>
                )}
              {BEM_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Jabatan
              </label>
              <input
                type="text"
                value={formData.jabatan}
                onChange={(e) =>
                  setFormData({ ...formData, jabatan: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
                placeholder="mis. Kepala Departemen / BPH / Staf"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Role Akses
              </label>
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#5399EF] text-sm"
              >
                <option value="Admin">Admin</option>
                <option value="SuperAdmin">SuperAdmin</option>
              </select>
            </div>
          </div>
        </form>
      </BaseModal>

      <BaseConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Hapus Pengguna"
        message={`Apakah Anda yakin ingin menghapus pengguna "${itemToDelete?.username}"? Tindakan ini tidak dapat dibatalkan.`}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}