import React, { useState, useEffect } from "react";
import OrgStructure from "../../LandingPage/Orgstructure";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import logoBEM from "../../../assets/images/logo.png";
import logoKabinet from "../../../assets/images/logo/Kabine.png";
import imgFilosofiLogo from "../../../assets/images/logo/filosofi-logo.jpg";

// Import Ketua & Wakil BEM photos
import fotoKetuaBEM from "../../../assets/images/ketua-wakil/ketua-bem.jpg";
import fotoWakilBEM from "../../../assets/images/ketua-wakil/wakil-bem.jpg";

// Import department logos
import logoBPI from "../../../assets/images/logo/BPI.png";
import logoBBU from "../../../assets/images/logo/Bendum.png";
import logoBSU from "../../../assets/images/logo/Sekum.png";
import logoBPP from "../../../assets/images/logo/PP.png";
import logoBK from "../../../assets/images/logo/Kemas.png";
import logoBRKM from "../../../assets/images/logo/RKM.png";
import logoKominfo from "../../../assets/images/logo/kominfo.png";

const DEPARTMENTS = [
  { id: "bpi", shortName: "BPI", fullName: "Badan Pengembangan Internal", logo: logoBPI, path: "/struktur-organisasi/bpi" },
  { id: "bbu", shortName: "BENDUM", fullName: "Biro Bendahara Umum", logo: logoBBU, path: "/struktur-organisasi/bbu" },
  { id: "bsu", shortName: "SEKUM", fullName: "Biro Sekretaris Umum", logo: logoBSU, path: "/struktur-organisasi/bsu" },
  { id: "bpp", shortName: "PP", fullName: "Bidang Pergerakan & Pengabdian", logo: logoBPP, path: "/struktur-organisasi/bpp" },
  { id: "bk", shortName: "KEMAS", fullName: "Bidang Kemahasiswaan", logo: logoBK, path: "/struktur-organisasi/bk" },
  { id: "brkm", shortName: "RKM", fullName: "Bidang Ruang Kreasi Mahasiswa", logo: logoBRKM, path: "/struktur-organisasi/brkm" },
  { id: "kominfo", shortName: "KOMINFO", fullName: "Bidang Komunikasi dan Informasi", logo: logoKominfo, path: "/struktur-organisasi/kominfo" },
];

const ProfileKabinet = () => {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);
  const [logoModalOpen, setLogoModalOpen] = useState(false);

  const SLIDES = [
    {
      id: "slide-1",
      layout: "ketua-visi", // Ketua BEM on Left, Visi on Right
      leader: {
        nama: "Muhammad Farrel Adyatma Izaaz",
        jabatan: "Ketua BEM PNJ 2026",
        jurusan: "Administrasi Niaga '23",
        foto: fotoKetuaBEM,
        deskripsi: "Sebagai nakhoda utama dan representasi arah gerak organisasi BEM PNJ 2026. Berkomitmen memimpin dengan integritas."
      },
      title: "Visi Kabinet 2026",
      content: (
        <div className="flex flex-col justify-center h-full text-left p-5 sm:p-7 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-3xl shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-28 h-28 bg-[#5399EF] rounded-full blur-3xl opacity-20" />
          <span className="text-[9px] font-black text-[#5399EF] tracking-[0.2em] uppercase mb-1.5 block font-syne">
            Arah Juang
          </span>
          <h4 className="text-xl sm:text-2xl font-black text-white font-syne mb-3 leading-tight uppercase">
            Visi BEM PNJ <span className="text-[#5399EF]">2026</span>
          </h4>
          <p className="text-sm sm:text-base font-medium leading-relaxed italic text-slate-100 font-dm">
            "Terwujudnya BEM PNJ yang <span className="text-[#5399EF] not-italic font-bold">aspiratif</span>, <span className="text-[#5399EF] not-italic font-bold">kolaboratif</span>, and <span className="text-[#5399EF] not-italic font-bold">progresif</span> sebagai pionir kebaikan bagi IKM PNJ dan Indonesia."
          </p>
        </div>
      )
    },
    {
      id: "slide-2",
      layout: "misi-wakil", // Misi on Left, Wakil BEM on Right
      leader: {
        nama: "Annatasya Cahya Putri",
        jabatan: "Wakil Ketua BEM PNJ 2026",
        jurusan: "Teknik Mesin '23",
        foto: fotoWakilBEM,
        deskripsi: "Sebagai mitra strategis ketua dan pengawas keselarasan organisasi BEM PNJ 2026. Fokus pada sinergi divisi."
      },
      title: "Misi Kabinet 2026",
      content: (
        <div className="flex flex-col justify-center h-full text-left p-5 sm:p-7 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-3xl shadow-xl relative overflow-hidden">
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-28 h-28 bg-[#5399EF] rounded-full blur-3xl opacity-20" />
          <span className="text-[9px] font-black text-[#5399EF] tracking-[0.2em] uppercase mb-1.5 block font-syne">
            Langkah Strategis
          </span>
          <h4 className="text-xl sm:text-2xl font-black text-white font-syne mb-3 leading-tight uppercase">
            Misi BEM PNJ <span className="text-[#5399EF]">2026</span>
          </h4>
          <ul className="space-y-2">
            {[
              "Mengakselerasi pelayanan advokasi yang responsif dan solutif guna menjamin hak mahasiswa.",
              "Mengorkestrasikan kolaborasi harmonis antar elemen IKM PNJ.",
              "Memanifestasikan pergerakan yang progresif, berbasis kajian dan inovasi sebagai garda terdepan.",
              "Meningkatkan kualitas internal BEM PNJ berlandaskan profesionalitas dan kekeluargaan."
            ].map((misi, index) => (
              <li key={index} className="flex gap-2 items-start">
                <div className="shrink-0 w-5 h-5 rounded-full bg-[#5399EF]/20 border border-[#5399EF]/30 flex items-center justify-center text-[9px] font-black text-[#5399EF] font-syne mt-0.5">
                  {index + 1}
                </div>
                <p className="text-xs text-slate-300 font-dm leading-relaxed">
                  {misi}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )
    }
  ];

  // Auto slide every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const currentSlide = SLIDES[activeSlide];

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen">
      {/* --- HERO SLIDER SECTION (VISI-MISI & PIMPINAN - GELAP BERGAYA BERITA) --- */}
      <section className="pt-28 pb-8 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #01002A 0%, #070e24 100%)" }}>
        {/* SVG Mesh Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%23ffffff' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }} />
        
        {/* Glowing blurs */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, x: activeSlide === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: activeSlide === 0 ? 30 : -30 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch lg:min-h-[300px]"
            >
              {/* Layout Ketua & Visi (Ketua di kiri, Visi di kanan) */}
              {currentSlide.layout === "ketua-visi" ? (
                <>
                  {/* Foto & Profil Pimpinan */}
                  <div className="lg:col-span-5 flex flex-row items-center gap-5 p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-xl text-white h-full">
                    <div className="w-20 sm:w-24 aspect-[3/4] rounded-2xl overflow-hidden border border-[#5399EF]/20 shadow-md shrink-0">
                      <img
                        src={currentSlide.leader.foto}
                        alt={currentSlide.leader.nama}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    </div>
                    <div className="text-left">
                      <span className="text-[9px] font-black text-[#5399EF] uppercase tracking-[0.2em] mb-1 block font-syne">
                        {currentSlide.leader.jabatan}
                      </span>
                      <h4 className="text-sm sm:text-base font-black text-white mb-0.5 font-syne leading-snug">
                        {currentSlide.leader.nama}
                      </h4>
                      <p className="text-slate-300 font-bold text-[10px] sm:text-xs mb-1.5 font-dm">
                        {currentSlide.leader.jurusan}
                      </p>
                      <p className="text-slate-300 text-[10px] leading-relaxed font-dm">
                        {currentSlide.leader.deskripsi}
                      </p>
                    </div>
                  </div>

                  {/* Visi Content Box */}
                  <div className="lg:col-span-7 h-full">
                    {currentSlide.content}
                  </div>
                </>
              ) : (
                /* Layout Misi & Wakil (Misi di kiri, Wakil di kanan) */
                <>
                  {/* Misi Content Box */}
                  <div className="lg:col-span-7 h-full order-2 lg:order-1">
                    {currentSlide.content}
                  </div>

                  {/* Foto & Profil Pimpinan */}
                  <div className="lg:col-span-5 flex flex-row items-center gap-5 p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-xl text-white order-1 lg:order-2 h-full">
                    <div className="w-20 sm:w-24 aspect-[3/4] rounded-2xl overflow-hidden border border-[#5399EF]/20 shadow-md shrink-0">
                      <img
                        src={currentSlide.leader.foto}
                        alt={currentSlide.leader.nama}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    </div>
                    <div className="text-left">
                      <span className="text-[9px] font-black text-[#5399EF] uppercase tracking-[0.2em] mb-1 block font-syne">
                        {currentSlide.leader.jabatan}
                      </span>
                      <h4 className="text-sm sm:text-base font-black text-white mb-0.5 font-syne leading-snug">
                        {currentSlide.leader.nama}
                      </h4>
                      <p className="text-slate-300 font-bold text-[10px] sm:text-xs mb-1.5 font-dm">
                        {currentSlide.leader.jurusan}
                      </p>
                      <p className="text-slate-300 text-[10px] leading-relaxed font-dm">
                        {currentSlide.leader.deskripsi}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Slider Navigation Controls */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <button
              onClick={prevSlide}
              className="w-8 h-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer active:scale-95"
              aria-label="Slide sebelumnya"
            >
              <LuChevronLeft size={16} />
            </button>
            
            {/* Dots Indicator */}
            <div className="flex gap-1.5">
              {SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === idx ? "w-5 bg-[#5399EF]" : "w-1.5 bg-white/20"}`}
                  aria-label={`Lihat slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-8 h-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer active:scale-95"
              aria-label="Slide berikutnya"
            >
              <LuChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* --- CONTENT CONTAINER (BELOW HERO) --- */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 space-y-12">
        
        {/* --- KABINET IDENTITY SECTION --- */}
        <section className="py-10 bg-white rounded-[2rem] border border-slate-100 px-6 sm:px-10 shadow-sm">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.25em] mb-1.5 block font-syne">
                Filosofi & Identitas
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#01002A] font-syne uppercase">
                Mengenal <span className="text-blue-500">Simpul Perubahan</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Makna Nama Kabinet */}
              <div className="lg:col-span-7 space-y-5 text-left">
                <div className="inline-block px-3 py-1 bg-blue-50 border border-blue-100 rounded-full">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider font-syne">
                    Nama Kabinet
                  </span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-[#01002A] font-syne">
                  Filosofi "Simpul Perubahan"
                </h4>
                <div className="space-y-4 text-slate-600 font-dm text-sm sm:text-base leading-relaxed">
                  <p>
                    <strong className="text-[#01002A]">Simpul</strong> merepresentasikan ikatan kolaborasi yang kokoh dan sinergi inklusif. BEM PNJ hadir sebagai wadah pemersatu yang merajut keberagaman aspirasi, latar belakang, dan potensi mahasiswa Politeknik Negeri Jakarta menjadi satu gerakan yang padu and solid.
                  </p>
                  <p>
                    <strong className="text-[#01002A]">Perubahan</strong> melambangkan arah gerakan yang progresif, dinamis, dan solutif. Kami berkomitmen untuk selalu melakukan transformasi positif yang adaptif terhadap perkembangan zaman guna membawa manfaat nyata bagi seluruh IKM PNJ serta masyarakat luas.
                  </p>
                </div>
              </div>

              {/* Filosofi Logo */}
              <div className="lg:col-span-5 p-6 bg-slate-50/50 border border-slate-100 rounded-[2rem] shadow-sm flex flex-col gap-6 items-center text-center">
                <img
                  src={logoKabinet}
                  alt="Logo Kabinet Simpul Perubahan"
                  className="w-28 h-28 object-contain shrink-0"
                />
                <div className="space-y-3 text-left w-full">
                  <div className="inline-block px-3 py-0.5 bg-yellow-50 border border-yellow-100 rounded-full">
                    <span className="text-[9px] font-bold text-yellow-600 uppercase tracking-wider font-syne">
                      Filosofi Lambang
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-[#01002A] font-syne">
                    Filosofi Logo Kabinet
                  </h4>
                  <p className="text-xs text-slate-500 font-dm leading-relaxed">
                    Lambang Kabinet Simpul Perubahan melambangkan ikatan kolaborasi yang kokoh (Simpul) dan komitmen arah gerak progresif yang dinamis (Perubahan) untuk mewujudkan kemajuan mahasiswa PNJ.
                  </p>
                  <button
                    onClick={() => setLogoModalOpen(true)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#5399EF] bg-blue-50 hover:bg-[#5399EF] hover:text-white transition-all cursor-pointer font-syne border border-blue-100 mt-2"
                  >
                    Buka Detail Filosofi Logo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- DIVISION NAVIGATION GRID --- */}
        <section className="py-10 bg-white rounded-[2rem] border border-slate-100 px-6 sm:px-10 shadow-sm">
          <div className="text-center mb-8">
            <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.25em] mb-1.5 block font-syne">
              Eksplorasi Departemen
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#01002A] font-syne uppercase">
              Daftar <span className="text-blue-500">Bidang & Biro</span>
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm font-dm mt-2">
              Pilih bidang atau biro di bawah ini untuk melihat program kerja, agenda, dan fungsionaris detail.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {DEPARTMENTS.map((dept, idx) => (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => navigate(dept.path)}
                className="flex flex-col items-center justify-between p-4 bg-slate-50/50 hover:bg-blue-50/20 border border-slate-150 rounded-2xl shadow-sm hover:shadow transition-all duration-300 cursor-pointer group text-center"
              >
                <div className="w-16 h-16 flex items-center justify-center p-2 mb-3 bg-white rounded-xl border border-slate-100 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={dept.logo}
                    alt={dept.shortName}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="text-xs font-black text-[#01002A] block font-syne group-hover:text-blue-600 transition-colors uppercase">
                    {dept.shortName}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold font-dm mt-1 block leading-tight">
                    {dept.fullName}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- BAGAN ORGANISASI SECTION --- */}
        <section className="py-10 bg-white rounded-[2rem] border border-slate-100 px-6 sm:px-10 shadow-sm">
          <div className="text-center mb-8">
            <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.25em] mb-1.5 block font-syne">
              Bagan Struktur
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#01002A] font-syne uppercase">
              Struktur <span className="text-blue-500">Organisasi BEM</span>
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm font-dm mt-2">
              Klik pada bidang atau departemen di bawah untuk langsung menuju halaman informasi detail.
            </p>
          </div>
          <OrgStructure />
        </section>

      </div>

      {/* Logo Philosophy Modal */}
      <AnimatePresence>
        {logoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                <h3 className="text-base sm:text-lg font-black text-[#01002A] font-syne uppercase">
                  Detail Filosofi Logo Kabinet
                </h3>
                <button
                  onClick={() => setLogoModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer font-bold transition-all text-sm"
                >
                  ✕
                </button>
              </div>
              <div className="flex-1 overflow-y-auto max-h-[70vh] rounded-2xl border border-slate-100/50 bg-slate-50/50 p-2">
                <img
                  src={imgFilosofiLogo}
                  alt="Filosofi Logo Kabinet Simpul Perubahan"
                  className="w-full h-auto object-contain rounded-xl"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileKabinet;
