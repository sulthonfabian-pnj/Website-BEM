import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";

const dummyEvents = [
  {
    id: "proker-olimpiade",
    title: "Olimpiade Politeknik 2026",
    slug: "olimpiade-politeknik-2026",
    category: "Seni & Olahraga",
    status: "Published",
    startDate: "2026-06-21T08:00:00",
    endDate: "2026-07-11T23:59:59",
    date_text: "21 Juni - 11 Juli 2026",
    short_description: "Ajang kompetisi olahraga dan festival kesenian tahunan antar seluruh jurusan se-PNJ.",
    creator_name: "Dept. Seniora",
    location: "Kampus Politeknik Negeri Jakarta, Aula PUT Lt.4",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=60",
    link: "/struktur-organisasi/brkm"
  },
  {
    id: "proker-mengabdi",
    title: "PNJ Mengabdi 2026",
    slug: "pnj-mengabdi-2026",
    category: "Sosial",
    status: "Published",
    startDate: "2026-08-02T08:00:00",
    endDate: "2026-08-12T23:59:59",
    date_text: "2 - 12 Agustus 2026",
    short_description: "Implementasi Tri Dharma Perguruan Tinggi berupa pengabdian langsung di desa binaan BEM PNJ.",
    creator_name: "Dept. Sosma",
    location: "Desa Binaan BEM PNJ",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=60",
    link: "/struktur-organisasi/bpp"
  },
  {
    id: "proker-border",
    title: "BORDER (Born to Build Integrity & Leadership)",
    slug: "border-pnj-2026",
    category: "Sospol",
    status: "Published",
    startDate: "2026-07-04T08:00:00",
    endDate: "2026-10-31T23:59:59",
    date_text: "4 Juli - Oktober 2026",
    short_description: "Program pembekalan kepemimpinan, integritas, bordercamp, dan kunjungan instansi pemerintah.",
    creator_name: "Dept. Polkastrag",
    location: "Kampus Politeknik Negeri Jakarta",
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=600&q=60",
    link: "/struktur-organisasi/bpp"
  },
  {
    id: "proker-pena",
    title: "PENA (Pekan Edukasi & Penalaran)",
    slug: "pena-pnj-2026",
    category: "Keilmuan",
    status: "Published",
    startDate: "2026-07-14T08:00:00",
    endDate: "2026-09-15T23:59:59",
    date_text: "14 Juli - 15 September 2026",
    short_description: "Kompetisi ilmiah tingkat nasional (KTI, Essay, Infografis, Business Plan) & Seminar Nasional.",
    creator_name: "Dept. P&K",
    location: "Auditorium Perpustakaan PNJ",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=60",
    link: "/struktur-organisasi/bk"
  },
];

const getEventStatusInfo = (event) => {
  const now = new Date().getTime();
  const start = new Date(event.startDate).getTime();
  const end = new Date(event.endDate).getTime();

  if (now < start) {
    return {
      status: "Akan Datang",
      targetDate: event.startDate,
      badgeColor: "bg-[#5399EF] text-[#01002A] border border-blue-400/30",
      label: "⏳ Akan Datang",
      timerLabel: "DIMULAI DALAM"
    };
  } else if (now >= start && now <= end) {
    return {
      status: "Berjalan",
      targetDate: event.endDate,
      badgeColor: "bg-green-500/80 text-white border border-green-400/30 animate-pulse",
      label: "🔥 Sedang Berjalan",
      timerLabel: "BERAKHIR DALAM"
    };
  } else {
    return {
      status: "Selesai",
      targetDate: null,
      badgeColor: "bg-slate-600/80 text-slate-200 border border-slate-500/30",
      label: "✅ Selesai",
      timerLabel: "SELESAI"
    };
  }
};

const useCountdown = (targetDate) => {
  const countDownDate = targetDate ? new Date(targetDate).getTime() : 0;
  const [countDown, setCountDown] = useState(
    countDownDate ? (countDownDate - new Date().getTime()) : 0
  );

  useEffect(() => {
    if (!countDownDate) {
      setCountDown(0);
      return;
    }
    const interval = setInterval(() => {
      setCountDown(countDownDate - new Date().getTime());
    }, 1000);
    return () => clearInterval(interval);
  }, [countDownDate]);

  if (countDown <= 0 || !countDownDate) {
    return { days: "00", hours: "00", minutes: "00", seconds: "00" };
  }

  const days = Math.floor(countDown / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (countDown % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((countDown % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((countDown % (1000 * 60)) / 1000);

  const format = (val) => val.toString().padStart(2, "0");

  return {
    days: format(days),
    hours: format(hours),
    minutes: format(minutes),
    seconds: format(seconds),
  };
};

const EventCard = ({ event }) => {
  const statusInfo = getEventStatusInfo(event);
  const { days, hours, minutes, seconds } = useCountdown(statusInfo.targetDate);

  return (
    <div
      className="w-full h-auto p-5 sm:p-7 rounded-[24px] sm:rounded-[28px] border border-white/10 flex flex-col relative overflow-hidden group shadow-2xl"
      style={{
        background: "linear-gradient(145deg, #0b1e4f, #02071a)",
      }}
    >
      {/* Background Image overlay for card */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 pointer-events-none"
        style={{ backgroundImage: `url(${event.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#02071a] via-[#02071a]/70 to-transparent pointer-events-none" />

      <div className="relative z-10 flex justify-between items-center mb-5">
        <span className="bg-white/10 text-white text-[9px] sm:text-xs font-black px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-full tracking-wider flex items-center gap-1 shadow-md border border-white/10 font-syne uppercase">
          <span>⚡</span> PROKER UTAMA
        </span>
        <span className="text-[9px] sm:text-xs font-bold text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-2 py-1 sm:px-2.5 sm:py-1 rounded-full uppercase tracking-widest font-syne">
          {event.category}
        </span>
      </div>

      <div className="relative z-10 flex-1">
        <h3
          className="text-white text-xl sm:text-2xl font-black mb-2 leading-snug group-hover:text-[#5399EF] transition-colors text-left"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {event.title}
        </h3>
        <p className="text-slate-300 text-xs leading-relaxed mb-4 font-dm line-clamp-2 text-left">
          {event.short_description}
        </p>
        <div
          className="flex flex-col gap-1.5 text-blue-200/80 text-xs mb-6 font-dm"
        >
          <div className="flex items-center gap-2 text-left">
            <span>📅</span>
            <span>{event.date_text}</span>
          </div>
          <div className="flex items-center gap-2 text-left">
            <span>📍</span>
            <span>{event.location}</span>
          </div>
        </div>
      </div>

      {/* Badge status directly above the Timer */}
      <div className="relative z-10 mb-3 flex items-center justify-between gap-2">
        <span className={`${statusInfo.badgeColor} text-[9px] sm:text-xs font-black px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full tracking-wider flex items-center gap-1 shadow-md font-syne uppercase shrink-0`}>
          {statusInfo.label}
        </span>
        <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 tracking-wider font-syne shrink-0">
          {statusInfo.timerLabel}
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-4 gap-2 sm:gap-3 mb-6">
        {[
          { label: "HARI", value: days },
          { label: "JAM", value: hours },
          { label: "MENIT", value: minutes },
          { label: "DETIK", value: seconds },
        ].map((time, idx) => (
          <div
            key={idx}
            className="bg-white/5 rounded-xl p-1.5 sm:p-3 flex flex-col items-center justify-center border border-white/10 backdrop-blur-md"
          >
            <span
              className="text-white text-xl sm:text-3xl font-black mb-1"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              {time.value}
            </span>
            <span className="text-blue-200/60 text-[8px] sm:text-[10px] font-bold tracking-widest">
              {time.label}
            </span>
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full h-1 bg-white/10 rounded-full mb-6 overflow-hidden">
        {statusInfo.status !== "Selesai" && (
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 top-0 h-full bg-[#5399EF] rounded-full"
          />
        )}
      </div>

      <Link to={event.link} className="relative z-10 w-full">
        <button className="w-full bg-[#5399EF] hover:bg-blue-600 transition-all active:scale-95 text-[#01002A] text-sm sm:text-base font-black px-5 py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 font-syne uppercase cursor-pointer">
          Detail Program <span className="text-lg">→</span>
        </button>
      </Link>
    </div>
  );
};

const stats = [
  { val: "100+", label: "Pengurus Aktif" },
  { val: "4+", label: "Program Kerja" },
  { val: "8K+", label: "Mahasiswa Terwakili" },
];

const ChevronDown = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden md:pt-26 pt-16 bg-[#01002A]"
    >
      {/* Premium background grid & floating aurora blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* SVG Mesh Grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }} />

        {/* Animated Aurora Blobs */}
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 40, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-500/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 60, 0],
            y: [0, 80, -60, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl"
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(249,213,6,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          <div className="text-center lg:text-left mt-8 lg:mt-0">
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.18,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="font-black leading-none tracking-tighter mb-4"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(46px, 6vw, 70px)",
                color: "#ffffff",
              }}
            >
              BADAN
              <br className="hidden lg:block" />
              <span style={{ color: "#f9d506" }}> EKSEKUTIF </span>
              <br className="hidden lg:block" />
              MAHASISWA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.38, duration: 0.5 }}
              className="font-bold mb-5"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 11,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Politeknik Negeri Jakarta
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.55 }}
              className="text-base sm:text-lg leading-relaxed mb-9 mx-auto lg:mx-0 max-w-md"
              style={{
                color: "rgba(255,255,255,0.75)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Mewakili, memperjuangkan, dan menginspirasi seluruh mahasiswa PNJ
              menuju kampus yang demokratis dan berdaya.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.5 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12"
            >
              <a
                href="#posts"
                className="px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105 active:scale-95 text-[#01002A] bg-white hover:bg-slate-100"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  boxShadow: "0 8px 28px rgba(255,255,255,0.1)",
                }}
              >
                Berita & Kajian
              </a>
              <a
                href="#aspirasi"
                className="px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  color: "#f9d506",
                  background: "rgba(249,213,6,0.08)",
                  border: "1.5px solid rgba(249,213,6,0.35)",
                }}
              >
                Sampaikan Aspirasi
              </a>
            </motion.div>

            {/* <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.82, duration: 0.6 }}
              className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-8"
              style={{
                borderTop: "1px solid rgba(1,0,42,0.07)",
                paddingTop: 28,
              }}
            >
              {stats.map(({ val, label }) => (
                <div key={label}>
                  <div
                    className="font-black"
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "clamp(22px,2.5vw,30px)",
                      color: "#5399EF",
                    }}
                  >
                    {val}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 11,
                      color: "rgba(1,0,42,0.4)",
                      marginTop: 3,
                    }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </motion.div> */}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="relative flex flex-col items-center justify-center w-full min-h-[450px] lg:min-h-[550px] mt-10 lg:mt-0"
          >
            <Swiper
              effect={"cards"}
              grabCursor={true}
              modules={[EffectCards]}
              className="w-[300px] sm:w-[360px] lg:w-[400px] h-auto"
              style={{
                boxShadow: "0 24px 60px rgba(1,0,42,0.15)",
                borderRadius: "24px",
              }}
            >
              {[...dummyEvents].sort((a, b) => {
                const statusA = getEventStatusInfo(a).status;
                const statusB = getEventStatusInfo(b).status;
                if (statusA === "Selesai" && statusB !== "Selesai") return 1;
                if (statusA !== "Selesai" && statusB === "Selesai") return -1;
                return 0;
              }).map((event) => (
                <SwiperSlide key={event.id} className="rounded-[24px]">
                  <EventCard event={event} />
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="mt-8 lg:mt-12 text-xs text-slate-400 font-medium animate-pulse flex items-center gap-2">
              <span>←</span> Geser kartu <span>→</span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ color: "rgba(1,0,42,0.25)" }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown />
        </motion.div>
      </motion.div>
    </section>
  );
}
