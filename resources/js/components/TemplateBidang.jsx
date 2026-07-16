import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";

const DEPT_IMAGES = {
  sospol: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=500&q=60",
  sosma: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=500&q=60",
  advokasi: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=500&q=60",
  penalaran: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=500&q=60",
  "seni-olahraga": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=500&q=60",
  kerohanian: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=500&q=60",
  "media-kreatif": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=500&q=60",
  "humas-informasi": "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=500&q=60",
};

const AgendaSlider = ({ agendas, bgImage }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === agendas.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? agendas.length - 1 : prev - 1));
  };

  if (!agendas || agendas.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-blue-900 to-[#0a1f4d] rounded-[2rem] p-6 md:p-8 shadow-2xl relative overflow-hidden border border-yellow-500/30 h-full flex flex-col justify-between group">
      {bgImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 pointer-events-none" 
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f4d] via-[#0a1f4d]/50 to-transparent pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg md:text-xl font-black text-yellow-500 uppercase tracking-widest drop-shadow-md font-syne">
            Daftar Agenda
          </h3>
          <div className="flex gap-2 z-10">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-blue-800/80 border border-yellow-500/30 hover:bg-yellow-500 text-yellow-400 hover:text-blue-900 flex items-center justify-center transition-all shadow-md cursor-pointer"
            >
              &#8592;
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-blue-800/80 border border-yellow-500/30 hover:bg-yellow-500 text-yellow-400 hover:text-blue-900 flex items-center justify-center transition-all shadow-md cursor-pointer"
            >
              &#8594;
            </button>
          </div>
        </div>

        <div className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {agendas.map((agenda, index) => (
              <div key={index} className="w-full flex-shrink-0 px-1">
                <h4 className="text-2xl md:text-3xl font-extrabold text-white mb-4 drop-shadow-sm font-syne">
                  {agenda.nama}
                </h4>
                <p className="text-blue-100 text-base md:text-lg leading-relaxed font-light font-dm">
                  {agenda.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8 relative z-10">
        {agendas.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 shadow-sm ${
              currentIndex === index
                ? "w-8 bg-yellow-400"
                : "w-2 bg-blue-700/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const TemplateBidang = ({ data }) => {
  const { hash } = useLocation();
  const [activeDept, setActiveDept] = useState(null);

  useEffect(() => {
    const cleanHash = hash.replace("#", "");
    if (cleanHash && data.departemen.some((d) => d.id === cleanHash)) {
      setActiveDept(cleanHash);
    } else {
      setActiveDept(null);
    }
    // Scroll to top on navigation/state change
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [hash, data.departemen]);

  if (!data) return <div>Loading...</div>;

  const currentDept = data.departemen.find((d) => d.id === activeDept);

  return (
    <div className="space-y-8 pb-20 px-4 md:px-0 relative overflow-hidden">
      {/* Background decorations for Bidang detail pages */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%2301002A' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }} />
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
          className="absolute top-1/4 -left-48 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -60, 80, 0],
            y: [0, 60, -40, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      {activeDept === null ? (
        // Overview Mode
        <div className="space-y-8">

          <motion.section
            id={data.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="relative p-6 md:p-10 bg-white rounded-3xl border border-slate-100/80 shadow-sm overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row items-center gap-10">
              {/* TEKS & DESKRIPSI (Kiri) */}
              <div className="flex-1 order-1 flex flex-col items-center lg:items-start">
                <img
                  src={data.logo}
                  alt={`Logo ${data.namaBidang}`}
                  className="w-16 md:w-24 mb-4 md:mb-6 object-contain mx-auto lg:mx-0"
                />
                <h1 className="text-2xl md:text-5xl font-black text-blue-900 leading-tight font-syne uppercase text-center lg:text-left">
                  {data.namaBidang}
                </h1>
                <p className="text-yellow-600 font-bold mt-2 md:mt-3 tracking-[0.2em] uppercase text-xs md:text-sm text-center lg:text-left">
                  {data.tahun}
                </p>

                <div className="mt-6 md:mt-8 border-l-4 border-yellow-500 pl-4 md:pl-6 py-1 md:py-2 text-left w-full">
                  <p className="text-slate-400 italic font-medium text-sm md:text-lg mb-2 font-dm">
                    "{data.tagline}"
                  </p>
                  <p className="text-slate-700 text-lg md:text-2xl font-bold leading-snug font-syne">
                    {data.deskripsiUtama}
                  </p>
                </div>
              </div>

              <div className="w-full max-w-[280px] md:max-w-sm order-2">
                <div className="aspect-[4/5] rounded-[2rem] md:rounded-[3rem] overflow-hidden border-4 border-yellow-400 shadow-xl relative group mx-auto">
                  <img
                    src={data.fotoKabid}
                    alt="Foto Kepala Bidang"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.section>

          {/* Department Selection Grid */}
          <div className="space-y-8 mt-12 text-center lg:text-left">
            <h3 className="text-xl font-black text-blue-900 font-syne uppercase tracking-wider text-center lg:text-left">
              Departemen Terkait
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.departemen.map((dept) => (
                <div
                  key={dept.id}
                  onClick={() => {
                    window.location.hash = dept.id;
                  }}
                  className="group cursor-pointer bg-white border border-slate-100/60 hover:border-blue-100/80 rounded-[2rem] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/5] w-full bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-100/60 shadow-sm">
                      <img
                        src={dept.foto}
                        alt={dept.nama}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-152202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=60";
                        }}
                      />
                    </div>
                    <h4 className="text-xl font-extrabold text-blue-900 group-hover:text-blue-600 transition-colors font-syne">
                      {dept.nama}
                    </h4>
                    <p className="text-slate-500 text-sm font-dm leading-relaxed">
                      {dept.tugasFungsi}
                    </p>
                  </div>
                  <div className="mt-6 flex justify-between items-center text-xs font-bold text-[#5399EF] group-hover:text-[#01002A] uppercase tracking-wider font-syne transition-colors">
                    <span>Lihat Agenda & Proker</span>
                    <span className="text-base group-hover:translate-x-1.5 transition-transform">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // Department Detail Mode
        currentDept && (
          <div className="space-y-8">

            <motion.section
              key={currentDept.id}
              id={currentDept.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="scroll-mt-28 space-y-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* FOTO DEPARTEMEN (Kiri, dengan border kuning) */}
                <div className="lg:col-span-5">
                  <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-yellow-400 shadow-xl relative group bg-slate-50">
                    {currentDept.foto ? (
                      <img
                        src={currentDept.foto}
                        alt={currentDept.nama}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-slate-400 font-bold font-syne text-xs">
                          LOGO {currentDept.nama.toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* TEKS & TUPOKSI (Kanan) */}
                <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 bg-white rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-center">
                  <div className="space-y-4">
                    <h2 className="text-2xl md:text-4xl font-extrabold text-blue-900 font-syne uppercase text-center lg:text-left">
                      {currentDept.nama}
                    </h2>
                    <div className="h-1 w-16 bg-yellow-500 rounded-full mx-auto lg:mx-0" />
                    <div className="space-y-2 mt-4 text-left">
                      <h3 className="text-xs font-black text-yellow-600 uppercase tracking-[0.2em] font-syne text-left">
                        {currentDept.tugasFungsi}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-base md:text-lg font-dm text-left">
                        {currentDept.deskripsi}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {currentDept.proker && (
                  <div className="lg:col-span-1 bg-gradient-to-br from-blue-800 to-blue-950 rounded-[2rem] p-6 md:p-8 shadow-2xl border border-yellow-500/30 flex flex-col h-full relative overflow-hidden group text-left">
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay group-hover:scale-105 transition-transform duration-700 pointer-events-none" 
                      style={{ backgroundImage: `url(${DEPT_IMAGES[currentDept.id] || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=60"})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/55 to-transparent pointer-events-none" />
                    
                    <div className="relative z-10">
                      <span className="text-xs md:text-sm font-bold text-yellow-500 tracking-widest uppercase mb-2 block drop-shadow-md font-syne">
                        Program Kerja
                      </span>
                      <h3 className="text-2xl font-extrabold text-white mb-4 font-syne leading-tight">
                        {currentDept.proker.nama}
                      </h3>
                    </div>
                    <p className="text-blue-100 text-sm md:text-base leading-relaxed font-light mt-auto relative z-10 font-dm">
                      {currentDept.proker.deskripsi}
                    </p>
                    <div className="bg-blue-900/60 border border-yellow-500/20 px-4 py-2 rounded-xl backdrop-blur-sm inline-block w-fit mt-4 relative z-10">
                      <span className="text-yellow-300 font-semibold text-xs md:text-sm">
                        ⏱️ Pelaksanaan: {currentDept.proker.waktu}
                      </span>
                    </div>
                  </div>
                )}

                {currentDept.agenda && currentDept.agenda.length > 0 && (
                  <div
                    className={`w-full h-full ${
                      currentDept.proker ? "lg:col-span-2" : "lg:col-span-3"
                    }`}
                  >
                    <AgendaSlider agendas={currentDept.agenda} bgImage={DEPT_IMAGES[currentDept.id] || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=60"} />
                  </div>
                )}
              </div>
            </motion.section>
          </div>
        )
      )}
    </div>
  );
};

export default TemplateBidang;
