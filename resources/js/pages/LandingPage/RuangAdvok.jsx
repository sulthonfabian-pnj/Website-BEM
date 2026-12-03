import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const WaIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const MailIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ChevronRight = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const CONTACT_OPTIONS = [
  {
    id: 1,
    title: "WhatsApp Resmi BEM PNJ",
    desc: "Chat langsung dengan tim advokasi (0813-8633-6243)",
    icon: <WaIcon />,
    url: "https://wa.me/6281386336243?text=Halo%20Advokasi%20BEM%20PNJ,%20saya%20ingin%20menyampaikan%20aspirasi...",
  },
  {
    id: 2,
    title: "Email Resmi BEM PNJ",
    desc: "contact.bempnj@gmail.com",
    icon: <MailIcon />,
    url: "mailto:contact.bempnj@gmail.com",
  },
];

const RuangAdvok = () => {
  const [nama, setNama] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [kategori, setKategori] = useState("");
  const [pesan, setPesan] = useState("");
  const [isAnonim, setIsAnonim] = useState(false);
  const [loading, setLoading] = useState(false);

  const getUserIP = async () => {
    try {
      const response = await fetch("https://api.ipify.org?format=json");
      const data = await response.json();
      return data.ip;
    } catch (error) {
      return "ip_fallback_" + Math.random().toString(36).substring(7);
    }
  };

  const checkFrontendRateLimit = () => {
    const now = Date.now();
    const TIME_WINDOW = 60 * 1000;
    const MAX_SUBMITS = 5;

    const historyStr = localStorage.getItem("advokasi_submits");
    let history = historyStr ? JSON.parse(historyStr) : [];

    history = history.filter((time) => now - time < TIME_WINDOW);

    if (history.length >= MAX_SUBMITS) {
      localStorage.setItem("advokasi_submits", JSON.stringify(history));
      return false;
    }

    history.push(now);
    localStorage.setItem("advokasi_submits", JSON.stringify(history));
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAnonim && nama.trim() === "") {
      toast.error("Mohon isi nama kamu, atau centang 'Kirim secara anonim'.");
      return;
    }
    if (jurusan === "") {
      toast.error("Mohon pilih Jurusan terlebih dahulu.");
      return;
    }
    if (kategori === "") {
      toast.error("Mohon pilih Kategori terlebih dahulu.");
      return;
    }
    if (pesan.trim() === "") {
      toast.error("Kolom Aspirasi / Masukan tidak boleh kosong.");
      return;
    }

    if (!checkFrontendRateLimit()) {
      toast.error(
        "Terlalu banyak pengiriman dalam waktu singkat. Tunggu beberapa saat."
      );
      return;
    }

    setLoading(true);
    const currentIP = await getUserIP();
    const submitData = new URLSearchParams();

    submitData.append("nama", isAnonim ? "Anonim" : nama);
    submitData.append("jurusan", jurusan);
    submitData.append("kategori", kategori);
    submitData.append("pesan", pesan);
    submitData.append("user_ip", currentIP);

    try {
      const response = await fetch(import.meta.env.VITE_URL_APPS_SCRIPT, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: submitData,
      });

      const result = await response.json();

      if (
        result.status === "error" &&
        result.message === "RATE_LIMIT_EXCEEDED"
      ) {
        toast.error("Kamu terlalu banyak mengirim.");
      } else if (result.status === "success") {
        toast.success("Aspirasi berhasil dikirim!");
        setNama("");
        setJurusan("");
        setKategori("");
        setPesan("");
        setIsAnonim(false);
      } else {
        toast.error("Gagal mengirim: " + (result.message || "Kesalahan sistem"));
      }
    } catch (err) {
      toast.error("Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="py-20 lg:py-28 overflow-hidden scroll-mt-20"
      id="aspirasi"
      style={{
        background: "linear-gradient(135deg, #01002A 0%, #081b4b 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 flex flex-col pt-4"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="text-[#f9d506] text-xs font-black tracking-[0.2em] uppercase font-syne">
              Aspirasi Mahasiswa
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl text-white mb-6 leading-tight font-black font-syne">
            Ada yang ingin
            <br />
            kamu sampaikan?
          </h2>

          <p className="text-blue-100/75 text-sm md:text-base leading-relaxed mb-10 font-dm">
            Kami adalah simpul aspirasi mahasiswa PNJ. Setiap masukan, keluhan,
            atau ide yang kamu sampaikan akan kami terima, catat, dan
            perjuangkan. Tidak ada suara yang terlalu kecil.
          </p>

          <div className="flex flex-col gap-3">
            {CONTACT_OPTIONS.map((contact) => (
              <a
                key={contact.id}
                href={contact.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-[#5399EF]/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#5399EF]/15 flex items-center justify-center text-[#5399EF] group-hover:bg-[#f9d506] group-hover:text-[#01002A] border border-white/10 transition-colors">
                    {contact.icon}
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-bold group-hover:text-[#f9d506] transition-colors font-syne">
                      {contact.title}
                    </h4>
                    <p className="text-blue-100/60 text-xs mt-0.5 font-dm">
                      {contact.desc}
                    </p>
                  </div>
                </div>
                <div className="text-white/40 group-hover:text-[#f9d506] transition-colors">
                  <ChevronRight />
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-[0_20px_60px_rgba(1,0,42,0.25)] border border-slate-100"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2.5 h-8 rounded-full bg-[#5399EF]" />
            <h3 className="text-xl font-black tracking-tight text-[#01002A] font-syne">
              Form Aspirasi & Masukan
            </h3>
          </div>

          <form
            className="flex flex-col gap-5 font-dm"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-[#01002A]">
                  Nama (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Nama kamu..."
                  value={isAnonim ? "Anonim" : nama}
                  onChange={(e) => setNama(e.target.value)}
                  disabled={isAnonim}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f8fafc] text-sm focus:ring-2 focus:ring-[#5399EF]/50 focus:border-[#5399EF] outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-[#01002A]">
                  Jurusan <span className="text-red-500">*</span>
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f8fafc] text-sm text-slate-700 focus:ring-2 focus:ring-[#5399EF]/50 focus:border-[#5399EF] outline-none cursor-pointer"
                  onChange={(e) => setJurusan(e.target.value)}
                  value={jurusan}
                >
                  <option value="">Pilih Jurusan</option>
                  <option value="tik">Teknik Informatika & Komputer</option>
                  <option value="sipil">Teknik Sipil</option>
                  <option value="mesin">Teknik Mesin</option>
                  <option value="elektro">Teknik Elektro</option>
                  <option value="akuntansi">Akuntansi</option>
                  <option value="an">Administrasi Niaga</option>
                  <option value="tgp">Teknik Grafika & Penerbitan</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#01002A]">
                Kategori <span className="text-red-500">*</span>
              </label>
              <select
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f8fafc] text-sm text-slate-700 focus:ring-2 focus:ring-[#5399EF]/50 focus:border-[#5399EF] outline-none cursor-pointer"
                onChange={(e) => setKategori(e.target.value)}
                value={kategori}
              >
                <option value="">Pilih Kategori</option>
                <option value="fasilitas">Fasilitas</option>
                <option value="akademik">Akademik</option>
                <option value="ukt">UKT / Keuangan</option>
                <option value="organisasi">Organisasi</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#01002A]">
                Aspirasi / Masukan <span className="text-red-500">*</span>
              </label>
              <textarea
                rows="4"
                value={pesan}
                placeholder="Tuliskan aspirasi, keluhan, atau ide-idemu di sini..."
                onChange={(e) => setPesan(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-[#f8fafc] text-sm focus:ring-2 focus:ring-[#5399EF]/50 focus:border-[#5399EF] outline-none transition-all resize-none"
              />
            </div>

            <div className="flex items-center gap-3 mt-1">
              <input
                type="checkbox"
                id="anonim"
                checked={isAnonim}
                onChange={(e) => setIsAnonim(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 accent-[#01002A] focus:ring-[#5399EF] cursor-pointer"
              />
              <label
                htmlFor="anonim"
                className="text-sm text-slate-600 font-medium cursor-pointer"
              >
                Kirim secara anonim
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#01002A] hover:bg-[#5399EF] hover:text-[#01002A] text-white font-black py-4 rounded-xl shadow-lg shadow-[#01002A]/20 transition-all active:scale-[0.98] mt-2 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed font-syne uppercase tracking-wide cursor-pointer"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  Mengirim...
                </>
              ) : (
                <>Kirim Aspirasi →</>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default RuangAdvok;