import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LuHouse, LuArrowLeft, LuCompass } from "react-icons/lu";
import logo from "../assets/images/logo.png";

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5 py-16 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #01002A 0%, #07133a 100%)",
      }}
    >
      {/* Subtle Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#5399EF]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#f9d506]/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="max-w-xl w-full text-center relative z-10 bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 sm:p-12 shadow-2xl"
      >
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 p-2.5 flex items-center justify-center shadow-lg">
            <img
              src={logo}
              alt="Logo BEM PNJ"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#5399EF]/15 border border-[#5399EF]/30 text-[#5399EF] text-xs font-bold tracking-[0.2em] uppercase font-syne mb-4">
          <LuCompass className="text-sm" />
          BEM PNJ 2026
        </span>

        <h1 className="text-6xl sm:text-8xl font-extrabold text-white font-syne tracking-tight leading-none mb-3">
          4<span className="text-[#f9d506]">0</span>4
        </h1>

        <h2 className="text-xl sm:text-2xl font-bold text-white font-syne mb-3">
          Halaman Tidak Ditemukan
        </h2>

        <p className="text-sm sm:text-base text-blue-100/70 font-dm leading-relaxed mb-8 max-w-md mx-auto">
          Maaf, halaman yang kamu tuju tidak tersedia, telah dipindahkan, atau
          tautannya sudah tidak aktif.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#f9d506] hover:bg-[#e5c305] text-[#01002A] font-bold text-sm font-syne transition-all shadow-lg shadow-[#f9d506]/20 active:scale-[0.98]"
          >
            <LuHouse size={18} />
            Kembali ke Beranda
          </Link>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm font-syne transition-all cursor-pointer active:scale-[0.98]"
          >
            <LuArrowLeft size={18} />
            Halaman Sebelumnya
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
