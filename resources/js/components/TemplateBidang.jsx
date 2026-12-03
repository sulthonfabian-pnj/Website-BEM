import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const DEPT_IMAGES = {
  sospol: "/images/forka/forka-3-01.webp",
  sosma: "/images/forka/forka-2-01.webp",
  advokasi: "/images/forka/forka-1-04.webp",
  penalaran: "/images/forka/pra-forka-03.webp",
  "seni-olahraga": "/images/forka/forka-1-06.webp",
  kerohanian: "/images/forka/forka-2-03.webp",
  "media-kreatif": "/images/forka/forka-1-08.webp",
  "humas-informasi": "/images/forka/forka-3-03.webp",
};

const AgendaSlider = ({ agendas, bgImage }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [agendas]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === agendas.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? agendas.length - 1 : prev - 1));
  };

  if (!agendas || agendas.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-[#01002A] to-[#081b4b] rounded-[2rem] p-6 md:p-8 shadow-xl relative overflow-hidden border border-[#5399EF]/25 h-full flex flex-col justify-between group">
      {bgImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700 pointer-events-none"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#01002A] via-[#01002A]/65 to-transparent pointer-events-none" />

      <div className="relative z-10">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-base md:text-lg font-black text-[#f9d506] uppercase tracking-widest font-syne">
            Daftar Agenda
          </h3>
          <div className="flex gap-2 z-10">
            <button
              onClick={prevSlide}
              aria-label="Agenda sebelumnya"
              className="w-10 h-10 rounded-full bg-white/10 border border-white/15 hover:bg-[#f9d506] text-white hover:text-[#01002A] flex items-center justify-center transition-all shadow-md cursor-pointer"
            >
              &#8592;
            </button>
            <button
              onClick={nextSlide}
              aria-label="Agenda berikutnya"
              className="w-10 h-10 rounded-full bg-white/10 border border-white/15 hover:bg-[#f9d506] text-white hover:text-[#01002A] flex items-center justify-center transition-all shadow-md cursor-pointer"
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
              <div key={index} className="w-full flex-shrink-0 px-1 text-left">
                <h4 className="text-2xl md:text-3xl font-extrabold text-white mb-4 font-syne">
                  {agenda.nama}
                </h4>
                <p className="text-blue-100/85 text-sm md:text-base leading-relaxed font-dm">
                  {agenda.deskripsi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8 relative z-10">
        {agendas.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Agenda ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === index ? "w-8 bg-[#f9d506]" : "w-2 bg-white/25"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export const PengurusSection = ({ pengurus, title = "Susunan Fungsionaris" }) => {
  if (!pengurus) return null;

  const groups = [
    {
      key: "pimpinan",
      label: pengurus.pimpinanLabel || "Kepala Departemen",
      badgeClass: "bg-[#01002A] text-[#f9d506]",
      items: pengurus.kadep ? [pengurus.kadep] : [],
    },
    {
      key: "bph",
      label: "Badan Pengurus Harian (BPH)",
      badgeClass: "bg-[#5399EF]/15 text-[#01002A]",
      items: pengurus.bph || [],
    },
    {
      key: "staf",
      label: "Staf",
      badgeClass: "bg-slate-100 text-slate-700",
      items: pengurus.staf || [],
    },
  ].filter((g) => g.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <div className="bg-white rounded-[2rem] border border-slate-200/70 p-6 sm:p-8 md:p-10 shadow-sm text-left space-y-6">
      <div>
        <span className="text-[10px] font-black text-[#5399EF] uppercase tracking-[0.2em] block mb-1 font-syne">
          Kabinet Simpul Perubahan 2026
        </span>
        <h3 className="text-xl md:text-2xl font-black text-[#01002A] font-syne uppercase">
          {title}
        </h3>
      </div>

      <div className="space-y-6">
        {groups.map((group) => (
          <div key={group.key} className="space-y-3">
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full font-syne ${group.badgeClass}`}
              >
                {group.label}
              </span>
              <span className="text-xs text-slate-400 font-dm">
                ({group.items.length} orang)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {group.items.map((person, idx) => (
                <div
                  key={`${person.nama}-${idx}`}
                  className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/70 hover:border-[#5399EF]/50 transition-colors flex flex-col justify-between"
                >
                  <div className="font-bold text-sm text-[#01002A] font-syne leading-snug">
                    {person.nama}
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-2">
                    <span className="text-xs text-slate-500 font-dm">
                      {person.prodi}
                    </span>
                    <span className="text-[10px] font-bold text-[#5399EF] uppercase tracking-wider font-syne shrink-0">
                      {person.jabatan}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [hash, data.departemen]);

  if (!data) return <div>Loading...</div>;

  const currentDept = data.departemen.find((d) => d.id === activeDept);

  return (
    <div className="space-y-8 pb-16 relative overflow-hidden">
      {/* Subtle Background Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v2H0V0zm0 0v40h2V0H0z' fill='%2301002A' fill-opacity='0.5' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {activeDept === null ? (
        // Overview Mode
        <div className="space-y-10">
          <motion.section
            id={data.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
            className="relative p-6 md:p-10 bg-white rounded-3xl border border-slate-200/70 shadow-sm overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row items-center gap-10">
              {/* TEKS & DESKRIPSI (Kiri) */}
              <div className="flex-1 order-1 flex flex-col items-center lg:items-start">
                <img
                  src={data.logo}
                  alt={`Logo ${data.namaBidang}`}
                  className="w-16 md:w-24 mb-4 md:mb-6 object-contain mx-auto lg:mx-0"
                />
                <h1 className="text-2xl md:text-5xl font-black text-[#01002A] leading-tight font-syne uppercase text-center lg:text-left">
                  {data.namaBidang}
                </h1>
                <p className="text-[#5399EF] font-bold mt-2 md:mt-3 tracking-[0.2em] uppercase text-xs md:text-sm text-center lg:text-left font-syne">
                  {data.tahun} • #SimpulPerubahan
                </p>

                {data.namaKabid && (
                  <div className="mt-4 inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-xl bg-[#f8fafc] border border-slate-200/80 text-xs font-dm">
                    <span className="font-bold text-[#01002A] font-syne uppercase tracking-wider">
                      Kepala Bidang:
                    </span>
                    <span className="font-semibold text-slate-700">
                      {data.namaKabid}
                    </span>
                    {data.prodiKabid && (
                      <span className="text-slate-400">({data.prodiKabid})</span>
                    )}
                  </div>
                )}

                <div className="mt-6 md:mt-8 border-l-4 border-[#f9d506] pl-4 md:pl-6 py-1 md:py-2 text-left w-full">
                  <p className="text-slate-400 italic font-medium text-sm md:text-base mb-2 font-dm">
                    "{data.tagline}"
                  </p>
                  <p className="text-slate-700 text-base md:text-xl font-bold leading-snug font-syne">
                    {data.deskripsiUtama}
                  </p>
                </div>
              </div>

              <div className="w-full max-w-[280px] md:max-w-sm order-2">
                <div className="aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border-4 border-[#f9d506] shadow-xl relative group mx-auto bg-[#01002A]">
                  <img
                    src={data.fotoKabid}
                    alt={`Foto Kepala ${data.namaBidang}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.section>

          {/* Department Selection Grid */}
          <div className="space-y-6 text-center lg:text-left">
            <h3 className="text-xl font-black text-[#01002A] font-syne uppercase tracking-wider text-center lg:text-left">
              Departemen di Bawah {data.namaBidang}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.departemen.map((dept) => (
                <div
                  key={dept.id}
                  onClick={() => {
                    window.location.hash = dept.id;
                  }}
                  className="group cursor-pointer bg-white border border-slate-200/70 hover:border-[#5399EF]/60 rounded-[2rem] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/5] w-full bg-slate-100 rounded-2xl overflow-hidden relative border border-slate-200/60 shadow-sm">
                      <img
                        src={dept.foto}
                        alt={dept.nama}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = "/images/forka/forka-1-01.webp";
                        }}
                      />
                      {dept.logo && (
                        <div className="absolute top-3 left-3 w-12 h-12 rounded-xl bg-white/95 backdrop-blur-sm p-1.5 shadow-md border border-slate-100 flex items-center justify-center">
                          <img
                            src={dept.logo}
                            alt={`Logo ${dept.nama}`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                    </div>
                    <div className="flex items-start gap-3">
                      <div>
                        <h4 className="text-xl font-extrabold text-[#01002A] group-hover:text-[#5399EF] transition-colors font-syne">
                          {dept.nama}
                        </h4>
                        <p className="text-slate-500 text-sm font-dm leading-relaxed mt-1">
                          {dept.tugasFungsi}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-xs font-bold text-[#5399EF] group-hover:text-[#01002A] uppercase tracking-wider font-syne transition-colors">
                    <span>Lihat Agenda, Proker & Pengurus</span>
                    <span className="text-base group-hover:translate-x-1.5 transition-transform">
                      →
                    </span>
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
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
              className="scroll-mt-28 space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* FOTO DEPARTEMEN */}
                <div className="lg:col-span-5">
                  <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-[#f9d506] shadow-xl relative group bg-[#01002A]">
                    {currentDept.foto ? (
                      <img
                        src={currentDept.foto}
                        alt={currentDept.nama}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-slate-400 font-bold font-syne text-xs">
                          {currentDept.nama.toUpperCase()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* TEKS, LOGO & TUPOKSI */}
                <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 bg-white rounded-[2rem] border border-slate-200/70 shadow-sm flex flex-col justify-center">
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4">
                      {currentDept.logo && (
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-2.5 flex items-center justify-center shrink-0">
                          <img
                            src={currentDept.logo}
                            alt={`Logo ${currentDept.nama}`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <div className="text-center sm:text-left">
                        <span className="text-[10px] font-black text-[#5399EF] uppercase tracking-[0.2em] block mb-1 font-syne">
                          {data.namaBidang}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-black text-[#01002A] font-syne uppercase leading-tight">
                          {currentDept.nama}
                        </h2>
                      </div>
                    </div>

                    <div className="h-1 w-16 bg-[#f9d506] rounded-full mx-auto sm:mx-0" />

                    <div className="space-y-2 mt-4 text-left">
                      <h3 className="text-xs font-black text-[#5399EF] uppercase tracking-[0.18em] font-syne">
                        {currentDept.tugasFungsi}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-sm md:text-base font-dm">
                        {currentDept.deskripsi}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* PROKER & AGENDA */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {currentDept.proker && (
                  <div className="lg:col-span-1 bg-gradient-to-br from-[#0b1e4f] to-[#01002A] rounded-[2rem] p-6 md:p-8 shadow-xl border border-[#f9d506]/30 flex flex-col h-full relative overflow-hidden group text-left">
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                      style={{
                        backgroundImage: `url(${
                          DEPT_IMAGES[currentDept.id] ||
                          "/images/forka/forka-1-01.webp"
                        })`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#01002A] via-[#01002A]/70 to-transparent pointer-events-none" />

                    <div className="relative z-10">
                      <span className="text-xs font-black text-[#f9d506] tracking-widest uppercase mb-2 block font-syne">
                        Program Kerja Utama
                      </span>
                      <h3 className="text-2xl font-extrabold text-white mb-4 font-syne leading-tight">
                        {currentDept.proker.nama}
                      </h3>
                    </div>
                    <p className="text-blue-100/85 text-sm md:text-base leading-relaxed mt-auto relative z-10 font-dm">
                      {currentDept.proker.deskripsi}
                    </p>
                    <div className="bg-white/10 border border-[#f9d506]/30 px-4 py-2 rounded-xl backdrop-blur-sm inline-block w-fit mt-5 relative z-10">
                      <span className="text-[#f9d506] font-bold text-xs font-syne uppercase tracking-wider">
                        Pelaksanaan: {currentDept.proker.waktu}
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
                    <AgendaSlider
                      agendas={currentDept.agenda}
                      bgImage={
                        DEPT_IMAGES[currentDept.id] ||
                        "/images/forka/forka-1-01.webp"
                      }
                    />
                  </div>
                )}
              </div>

              {/* SUSUNAN PENGURUS DEPARTEMEN */}
              {currentDept.pengurus && (
                <PengurusSection
                  pengurus={currentDept.pengurus}
                  title={`Pengurus ${currentDept.nama}`}
                />
              )}
            </motion.section>
          </div>
        )
      )}
    </div>
  );
};

export default TemplateBidang;