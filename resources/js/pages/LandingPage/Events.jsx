import { motion } from "framer-motion";
import { Loader2, Calendar, MapPin, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../../hooks/usePosts";

export default function Events() {
  const navigate = useNavigate();
  const {
    data: responseData,
    isLoading,
    isError,
  } = usePosts({
    category: "Event",
    per_page: 5,
  });

  const rawEvents = responseData?.data || [];
  const now = new Date();
  const MS_PER_DAY = 1000 * 60 * 60 * 24;

  const mappedEvents = rawEvents
    .filter((post) => post.status === "Published")
    .map((post) => {
      const eventDateObj = post.event_date
        ? new Date(post.event_date)
        : new Date();

      const endDate = new Date(eventDateObj.getTime() + 10 * MS_PER_DAY);

      let eventStatus = "Akan Datang";
      if (now >= eventDateObj && now <= endDate) {
        eventStatus = "Sedang Berjalan";
      } else if (now > endDate) {
        eventStatus = "Selesai";
      }

      // Parse Date components
      const day = eventDateObj.getDate().toString().padStart(2, "0");
      const month = eventDateObj.toLocaleDateString("id-ID", { month: "short" }).toUpperCase();
      const year = eventDateObj.getFullYear();
      const time = eventDateObj.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB";

      return {
        id: post.id,
        slug: post.slug,
        title: post.title,
        desc: post.short_description || "Tidak ada deskripsi singkat.",
        dateStr: post.event_date || "Tanggal belum ditentukan",
        day,
        month,
        year,
        time,
        category: post.category,
        author: post.creator_name || "BEM PNJ",
        status: eventStatus,
        eventDateObj: eventDateObj,
      };
    })
    .filter((e) => e.status !== "Selesai") // Hanya tampilkan yang akan datang atau sedang berjalan
    .sort((a, b) => a.eventDateObj - b.eventDateObj);

  return (
    <section
      id="events"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:flex md:items-end md:justify-between text-center md:text-left"
        >
          <div className="max-w-2xl">
            <span
              className="text-xs font-black tracking-[0.2em] uppercase text-[#000097] block mb-3"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Agenda Terdekat
            </span>
            <h2
              className="text-4xl md:text-5xl font-black text-[#000033] leading-tight"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Kalender Kegiatan <span className="text-[#000097]">IKM PNJ</span>
            </h2>
          </div>
          <p
            className="text-slate-500 text-sm md:text-base leading-relaxed mt-4 md:mt-0 md:max-w-md"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Pantau linimasa program kerja BEM PNJ dan pastikan kamu tidak melewatkan momentum kolaborasi di kampus.
          </p>
        </motion.div>

        {isLoading && (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-[#000097]">
            <Loader2 className="animate-spin" size={32} />
            <p className="font-semibold text-slate-500 text-xs font-dm">
              Memuat data agenda...
            </p>
          </div>
        )}

        {isError && (
          <div className="py-20 text-center text-red-500 font-bold font-dm">
            Gagal memuat agenda kegiatan. Silakan coba beberapa saat lagi.
          </div>
        )}

        {!isLoading && !isError && mappedEvents.length > 0 && (
          <div className="flex flex-col gap-5">
            {mappedEvents.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                onClick={() => navigate(`/posts/${event.slug}`)}
                className="group cursor-pointer bg-white border border-slate-100 hover:border-blue-100/80 rounded-[2rem] p-5 md:p-6 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                {/* Left Side: Date Box */}
                <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col items-center justify-center group-hover:bg-[#01002A] group-hover:border-[#01002A] transition-all duration-300">
                  <span 
                    className="text-2xl md:text-3xl font-black text-[#01002A] leading-none group-hover:text-white transition-colors"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {event.day}
                  </span>
                  <span 
                    className="text-[9px] md:text-xs font-extrabold text-[#5399EF] tracking-widest mt-1 leading-none"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {event.month}
                  </span>
                </div>

                {/* Middle: Event Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`text-[9px] md:text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      event.status === "Sedang Berjalan" 
                        ? "bg-green-50 text-green-600 border border-green-100" 
                        : "bg-blue-50 text-[#5399EF] border border-blue-100"
                    }`}>
                      {event.status}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold font-dm">
                      {event.year}
                    </span>
                  </div>
                  <h3 
                    className="text-lg md:text-xl font-black text-[#01002A] leading-snug mb-2 group-hover:text-[#5399EF] transition-colors truncate"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {event.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-semibold font-dm">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={14} />
                      <span>Aula Utama PNJ / Hybrid</span>
                    </div>
                  </div>
                </div>

                {/* Right: Action Button */}
                <div className="flex-shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
                  <span className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-[#5399EF] bg-blue-50/80 group-hover:bg-[#5399EF] group-hover:text-white border border-blue-100 group-hover:border-[#5399EF] transition-all duration-300 w-full sm:w-auto font-syne">
                    Detail Kegiatan
                    <ExternalLink size={13} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {!isLoading && !isError && mappedEvents.length === 0 && (
          <div className="py-16 text-center text-slate-400 font-semibold border-2 border-dashed border-slate-200 rounded-3xl bg-white/50 font-dm">
            Belum ada agenda terdekat dalam waktu dekat.
          </div>
        )}
      </div>
    </section>
  );
}
