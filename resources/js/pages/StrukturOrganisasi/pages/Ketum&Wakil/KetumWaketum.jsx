import React from "react";
import { motion } from "framer-motion";
import logoBem from "../../../../assets/images/logo.png";

const KetumWaketum = () => {
  const dataPimpinan = {
    id: "pimpinan-bem",
    namaBidang: "Ketua & Wakil Ketua Umum",
    tahun: "BEM PNJ 2026",
    logo: logoBem,
    pimpinan: [
      {
        id: "ketua-umum",
        jabatan: "Ketua BEM PNJ 2026",
        nama: "Muhammad Farrel Adyatma Izaaz",
        jurusan: "Administrasi Niaga '23",
        foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=60",
        deskripsi:
          "Kabinet Simpul Perubahan BEM PNJ Periode 2026 resmi melangkah! Sebagai nakhoda utama dan representasi arah gerak organisasi BEM PNJ 2026, mari berkenalan dengan Ketua BEM PNJ 2026 🦁🧭",
      },
      {
        id: "wakil-ketua",
        jabatan: "Wakil Ketua BEM PNJ 2026",
        nama: "Annatasya Cahya Putri",
        jurusan: "Teknik Mesin '23",
        foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=60",
        deskripsi:
          "Kabinet Simpul Perubahan BEM PNJ Periode 2026 resmi melangkah! Sebagai mitra strategis ketua dan pengawas sinergi organisasi BEM PNJ 2026, mari berkenalan dengan Wakil Ketua BEM PNJ 2026 🤝📈",
      },
    ],
  };

  return (
    <div className="relative overflow-hidden space-y-12 md:space-y-20 pb-10">
      {/* Background decorations for Pimpinan page */}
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

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="flex flex-col sm:flex-row items-center justify-between gap-6"
      >
        <div>
          <img
            src={dataPimpinan.logo}
            alt="Logo BEM PNJ"
            className="w-20 object-contain"
          />
        </div>

        <div className="text-center sm:text-right">
          <h1 className="text-3xl md:text-4xl font-black text-[#01002A] font-syne uppercase leading-[1.1] md:leading-[0.9]">
            Ketua & Wakil <span className="text-blue-500">Ketua Umum</span>
          </h1>
          <p className="text-yellow-600 font-bold mt-3 md:mt-4 tracking-[0.2em] uppercase text-[10px] md:text-sm">
            {dataPimpinan.tahun} • #SimpulPerubahan
          </p>
        </div>
      </motion.div>

      {/* PROFIL PIMPINAN SECTION */}
      <div className="space-y-20 md:space-y-32">
        {dataPimpinan.pimpinan.map((person, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col md:flex-row items-center gap-10 md:gap-16"
            >
              {/* TEKS PROFIL */}
              <div
                className={`flex-1 text-center md:text-left order-1 ${!isEven ? "md:order-2" : "md:order-1"}`}
              >
                <span className="text-xs md:text-sm font-black text-blue-500 uppercase tracking-[0.3em] mb-2 block">
                  {person.jabatan}
                </span>
                <h3 className="text-2xl md:text-4xl font-black text-[#01002A] font-syne mb-1">
                  {person.nama}
                </h3>
                <p className="text-slate-400 font-bold text-sm md:text-base mb-6 font-dm">
                  {person.jurusan}
                </p>
                <div className="border-l-4 border-yellow-500 pl-4 py-1 text-left">
                  <p className="text-slate-600 text-base md:text-lg leading-relaxed font-dm">
                    {person.deskripsi}
                  </p>
                </div>
              </div>

              {/* FOTO PROFIL */}
              <div
                className={`w-full max-w-[280px] md:max-w-sm order-2 ${!isEven ? "md:order-1" : "md:order-2"}`}
              >
                <div className="aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border-[6px] md:border-8 border-slate-50 shadow-xl relative group">
                  <img
                    src={person.foto}
                    alt={person.nama}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#01002A]/40 to-transparent pointer-events-none" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default KetumWaketum;
