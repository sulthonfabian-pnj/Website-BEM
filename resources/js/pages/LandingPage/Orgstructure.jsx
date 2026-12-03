import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const STRUKTUR = {
  ketua: { jabatan: "KETUA UMUM" },
  wakil: { jabatan: "WAKIL KETUA UMUM" },
  bpi: {
    jabatan: "BADAN PENGEMBANGAN INTERNAL",
    bawahan: [
      { jabatan: "DIVISI SATUAN PENGENDALI INTERNAL" },
      { jabatan: "DIVISI PENGEMBANGAN SUMBER DAYA MANUSIA" },
    ],
  },
  biro: [
    { jabatan: "BIRO BENDAHARA UMUM" },
    { jabatan: "BIRO SEKRETARIS UMUM" },
  ],
  bidang: [
    {
      jabatan: "BIDANG PERGERAKAN DAN PENGABDIAN",
      departemen: [
        { jabatan: "DEPARTEMEN POLITIK KAJIAN AKSI STRATEGIS" },
        { jabatan: "DEPARTEMEN SOSIAL MASYARAKAT" },
      ],
    },
    {
      jabatan: "BIDANG KEMAHASISWAAN",
      departemen: [
        { jabatan: "DEPARTEMEN ADVOKASI" },
        { jabatan: "DEPARTEMEN PENALARAN DAN KEILMUAN" },
      ],
    },
    {
      jabatan: "BIDANG RUANG KREASI MAHASISWA",
      departemen: [
        { jabatan: "DEPARTEMEN SENI DAN OLAHRAGA" },
        { jabatan: "DEPARTEMEN KEROHANIAN" },
      ],
    },
    {
      jabatan: "BIDANG KOMUNIKASI DAN INFORMASI",
      departemen: [
        { jabatan: "DEPARTEMEN HUBUNGAN MASYARAKAT" },
        { jabatan: "DEPARTEMEN DESAIN KREATOR" },
      ],
    },
  ],
};

const BOX = {
  ketua: {
    bg: "linear-gradient(135deg, #0b1e4f 0%, #01002A 100%)",
    text: "#fff",
    shadow: "0 10px 30px rgba(1,0,42,0.28)",
    minW: 200,
    px: 20,
    py: 16,
    fontSize: 13,
  },
  wakil: {
    bg: "linear-gradient(135deg, #163a7a 0%, #01002A 100%)",
    text: "#fff",
    shadow: "0 8px 24px rgba(1,0,42,0.25)",
    minW: 210,
    px: 16,
    py: 14,
    fontSize: 12,
  },
  bpi: {
    bg: "linear-gradient(135deg, #5399EF 0%, #1d4ed8 100%)",
    text: "#fff",
    shadow: "0 6px 20px rgba(83,153,239,0.3)",
    minW: 240,
    px: 16,
    py: 12,
    fontSize: 11,
  },
  divisi: {
    bg: "linear-gradient(135deg, #2563eb 0%, #0b1e4f 100%)",
    text: "#fff",
    shadow: "0 4px 14px rgba(1,0,42,0.22)",
    minW: 240,
    px: 12,
    py: 12,
    fontSize: 10,
  },
  biro: {
    bg: "linear-gradient(135deg, #01002A 0%, #163a7a 100%)",
    text: "#fff",
    shadow: "0 6px 20px rgba(1,0,42,0.25)",
    minW: 220,
    px: 14,
    py: 14,
    fontSize: 11,
  },
  bidang: {
    bg: "linear-gradient(135deg, #1d4ed8 0%, #01002A 100%)",
    text: "#fff",
    shadow: "0 6px 20px rgba(1,0,42,0.26)",
    minW: "100%",
    px: 12,
    py: 14,
    fontSize: 10,
  },
  departemen: {
    bg: "linear-gradient(135deg, #0b1e4f 0%, #01002A 100%)",
    text: "#fff",
    shadow: "0 4px 12px rgba(1,0,42,0.2)",
    minW: "100%",
    px: 10,
    py: 12,
    fontSize: 9,
  },
};

const LINE_COLOR = "#5399EF";
const LINE_WIDTH = 3;

function Box({ type = "ketua", jabatan, delay = 0, isMobile = false }) {
  const navigate = useNavigate();
  const s = BOX[type];

  const getPath = () => {
    const title = (jabatan || "").toUpperCase();
    if (title.includes("WAKIL KETUA UMUM")) {
      return "/struktur-organisasi#wakil";
    }
    if (title.includes("KETUA UMUM")) {
      return "/struktur-organisasi#ketua";
    }
    if (title.includes("PENGENDALI INTERNAL") || title.includes("PENGAWASAN INTERNAL")) {
      return "/struktur-organisasi/bpi#spi";
    }
    if (title.includes("PENGEMBANGAN SUMBER DAYA")) {
      return "/struktur-organisasi/bpi#psdm";
    }
    if (title.includes("BADAN PENGEMBANGAN INTERNAL")) {
      return "/struktur-organisasi/bpi";
    }
    if (title.includes("BENDAHARA")) {
      return "/struktur-organisasi/bbu";
    }
    if (title.includes("SEKRETARIS")) {
      return "/struktur-organisasi/bsu";
    }
    if (title.includes("POLITIK KAJIAN AKSI STRATEGIS")) {
      return "/struktur-organisasi/bpp#sospol";
    }
    if (title.includes("SOSIAL MASYARAKAT")) {
      return "/struktur-organisasi/bpp#sosma";
    }
    if (title.includes("PERGERAKAN")) {
      return "/struktur-organisasi/bpp";
    }
    if (title.includes("ADVOKASI")) {
      return "/struktur-organisasi/bk#advokasi";
    }
    if (title.includes("PENALARAN")) {
      return "/struktur-organisasi/bk#penalaran";
    }
    if (title.includes("KEMAHASISWAAN")) {
      return "/struktur-organisasi/bk";
    }
    if (title.includes("SENI DAN OLAHRAGA") || title.includes("SENI & OLAHRAGA")) {
      return "/struktur-organisasi/brkm#seni-olahraga";
    }
    if (title.includes("KEROHANIAN")) {
      return "/struktur-organisasi/brkm#kerohanian";
    }
    if (title.includes("KREASI MAHASISWA")) {
      return "/struktur-organisasi/brkm";
    }
    if (title.includes("HUBUNGAN MASYARAKAT") || title.includes("HUBUNGAN MAHASISWA")) {
      return "/struktur-organisasi/kominfo#humas-informasi";
    }
    if (title.includes("DESAIN KREATOR")) {
      return "/struktur-organisasi/kominfo#media-kreatif";
    }
    if (title.includes("KOMUNIKASI")) {
      return "/struktur-organisasi/kominfo";
    }
    return null;
  };

  const path = getPath();
  const clickable = !!path;

  const handleClick = () => {
    if (!path) return;
    navigate(path);
    if (path === "/struktur-organisasi#ketua" || path === "/struktur-organisasi#wakil") {
      const el = document.getElementById("pimpinan");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const fontSize = isMobile ? Math.max(10, s.fontSize - 1) : s.fontSize;
  const py = isMobile ? Math.max(8, s.py - 4) : s.py;
  const px = isMobile ? Math.max(10, s.px - 6) : s.px;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      onClick={handleClick}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={(e) => {
        if (clickable && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleClick();
        }
      }}
      className={`${isMobile ? "w-full" : ""} ${
        clickable
          ? "cursor-pointer hover:scale-[1.03] hover:brightness-110 active:scale-[0.98] transition-all duration-200"
          : ""
      }`}
      style={{
        background: s.bg,
        color: s.text,
        boxShadow: s.shadow,
        borderRadius: 10,
        width: isMobile ? "100%" : s.minW,
        padding: `${py}px ${px}px`,
        textAlign: "center",
        position: "relative",
        zIndex: 10,
        border:
          type === "ketua" || type === "wakil"
            ? "1px solid rgba(249,213,6,0.45)"
            : "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <div
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: fontSize,
          lineHeight: 1.3,
          letterSpacing: "0.02em",
          wordBreak: "break-word",
          overflowWrap: "break-word",
        }}
      >
        {jabatan}
      </div>
    </motion.div>
  );
}

const SpineRow = ({ left, right, dashed = false, doubleLine = false }) => (
  <div className="flex w-full justify-center">
    <div
      className="w-1/2 flex items-center justify-end pr-11 ml-[2px] relative"
      style={{ borderRight: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
    >
      {left && left}
    </div>

    <div className="w-1/2 flex items-center justify-start pl-8 relative">
      {right && (
        <>
          {doubleLine ? (
            <>
              <div
                className="absolute left-[-2.5px] top-1/2 w-8 -translate-y-[60%]"
                style={{
                  height: "50%",
                  borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                  borderLeft: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                  borderTopLeftRadius: 16,
                  zIndex: 2,
                }}
              />
              <div
                className="absolute left-[-2.5px] top-1/2 w-8 -translate-y-[40%]"
                style={{
                  height: "50%",
                  marginTop: `${LINE_WIDTH + 1}px`,
                  borderTop: `${LINE_WIDTH}px dashed ${LINE_COLOR}`,
                  zIndex: 1,
                }}
              />
            </>
          ) : (
            <div
              className="absolute left-[-2.5px] top-1/4 w-8"
              style={{
                height: "50%",
                borderTop: dashed
                  ? `${LINE_WIDTH}px dashed ${LINE_COLOR}`
                  : `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                borderLeft: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                borderTopLeftRadius: dashed ? 0 : 16,
              }}
            />
          )}
          {right}
        </>
      )}
    </div>
  </div>
);

const BpiWithDivisi = () => (
  <div className="flex flex-col my-10 relative w-full">
    <Box type="bpi" jabatan={STRUKTUR.bpi.jabatan} delay={0.15} />
    <div
      className="absolute top-[40px] left-[234px] bottom-[24px] w-6"
      style={{
        borderBottom: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
        borderRight: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
        borderBottomRightRadius: 16,
        zIndex: 0,
      }}
    />
    <div
      className="absolute top-10 left-[234px] w-6 h-[3px]"
      style={{ background: LINE_COLOR }}
    />
    <div className="mt-5 flex flex-col gap-3 pr-[48px]">
      {STRUKTUR.bpi.bawahan.map((d, i) => (
        <div key={i} className="flex items-center relative">
          {i === 0 && (
            <div
              className="absolute left-[234px] w-6 h-[3px]"
              style={{ background: LINE_COLOR }}
            />
          )}
          <Box type="divisi" jabatan={d.jabatan} delay={0.2 + i * 0.1} />
        </div>
      ))}
    </div>
  </div>
);

const BidangWithDepartemen = ({ data, index }) => (
  <div className="flex flex-col items-start relative w-full">
    <div className="w-full flex justify-center z-10">
      <Box type="bidang" jabatan={data.jabatan} delay={0.4 + index * 0.1} />
    </div>
    <div
      className="absolute top-[40px] left-[20px] bottom-[28px] w-5"
      style={{
        borderBottom: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
        borderLeft: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
        borderBottomLeftRadius: 16,
        zIndex: 0,
      }}
    />
    <div className="mt-5 flex flex-col gap-3 pl-[40px] w-full">
      {data.departemen.map((d, j) => (
        <div key={j} className="flex items-center w-full relative">
          {j === 0 && (
            <div
              className="absolute -left-[20px] w-5 h-[3px]"
              style={{ background: LINE_COLOR }}
            />
          )}
          <div className="flex-1">
            <Box
              type="departemen"
              jabatan={d.jabatan}
              delay={0.5 + index * 0.1 + j * 0.1}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default function OrgStructure() {
  return (
    <section id="struktur" className="pt-2 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-2 md:px-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="inline-block bg-[#f8fafc] border border-slate-200 rounded-xl shadow-sm p-4 mt-2">
            <div className="text-xs font-bold text-[#01002A] mb-3 font-syne uppercase tracking-wider">
              Keterangan Garis
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center gap-3 text-xs text-slate-600 font-dm font-medium">
                <div
                  style={{
                    width: 40,
                    height: LINE_WIDTH,
                    background: LINE_COLOR,
                    borderRadius: 2,
                  }}
                />
                <span>Komando</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-600 font-dm font-medium">
                <div
                  style={{
                    width: 40,
                    borderTop: `${LINE_WIDTH}px dashed ${LINE_COLOR}`,
                  }}
                />
                <span>Komando Koordinatif</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* VIEW MOBILE */}
        <div className="block lg:hidden w-full">
          <div className="flex flex-col gap-2 w-full">
            <Box type="ketua" jabatan={STRUKTUR.ketua.jabatan} delay={0} isMobile />

            <div
              className="ml-6 pl-5 py-2 flex flex-col gap-6"
              style={{ borderLeft: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
            >
              <div className="relative w-full">
                <div
                  className="absolute -left-5 top-1/2 w-5 rounded-tl-lg"
                  style={{ borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
                />
                <Box type="wakil" jabatan={STRUKTUR.wakil.jabatan} delay={0.1} isMobile />
              </div>

              <div className="relative w-full">
                <div className="absolute -left-5 top-6 w-5 h-[14px]">
                  <div
                    className="absolute top-[-10px] left-0 right-0"
                    style={{ borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}`, zIndex: 2 }}
                  />
                  <div
                    className="absolute left-0 right-0"
                    style={{
                      top: `${LINE_WIDTH + 3}px`,
                      borderTop: `${LINE_WIDTH}px dashed ${LINE_COLOR}`,
                      zIndex: 1,
                    }}
                  />
                </div>

                <Box type="bpi" jabatan={STRUKTUR.bpi.jabatan} delay={0.2} isMobile />

                <div
                  className="ml-5 pl-5 mt-4 flex flex-col gap-3"
                  style={{ borderLeft: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
                >
                  {STRUKTUR.bpi.bawahan.map((d, i) => (
                    <div className="relative w-full" key={i}>
                      <div
                        className="absolute -left-5 top-1/2 w-5"
                        style={{ borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
                      />
                      <Box type="divisi" jabatan={d.jabatan} delay={0.3 + i * 0.1} isMobile />
                    </div>
                  ))}
                </div>
              </div>

              {STRUKTUR.biro.map((b, i) => (
                <div className="relative w-full" key={`biro-${i}`}>
                  <div
                    className="absolute -left-5 top-1/2 w-5"
                    style={{ borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
                  />
                  <Box type="biro" jabatan={b.jabatan} delay={0.4} isMobile />
                </div>
              ))}

              {STRUKTUR.bidang.map((b, i) => (
                <div className="relative w-full" key={`bidang-${i}`}>
                  <div
                    className="absolute -left-5 top-6 w-5"
                    style={{ borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
                  />
                  <Box type="bidang" jabatan={b.jabatan} delay={0.5} isMobile />

                  <div
                    className="ml-5 pl-5 mt-4 flex flex-col gap-3"
                    style={{ borderLeft: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
                  >
                    {b.departemen.map((d, j) => (
                      <div className="relative w-full" key={j}>
                        <div
                          className="absolute -left-5 top-1/2 w-5"
                          style={{ borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
                        />
                        <Box
                          type="departemen"
                          jabatan={d.jabatan}
                          delay={0.6 + j * 0.1}
                          isMobile
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* VIEW DESKTOP */}
        <div className="hidden lg:block w-full">
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div className="flex justify-center relative z-10">
              <Box type="ketua" jabatan={STRUKTUR.ketua.jabatan} delay={0} />
            </div>

            <div className="flex w-full justify-center h-8">
              <div
                className="w-1/2 -mr-[2px]"
                style={{ borderRight: `${LINE_WIDTH}px solid ${LINE_COLOR}` }}
              />
              <div className="w-1/2" />
            </div>

            <SpineRow
              right={<Box type="wakil" jabatan={STRUKTUR.wakil.jabatan} delay={0.1} />}
            />

            <SpineRow doubleLine right={<BpiWithDivisi />} />

            <div className="flex w-full justify-center">
              <div className="w-1/2 flex flex-col items-center relative">
                <div
                  className="absolute top-0 right-0 w-1/2 h-8"
                  style={{
                    borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                    borderLeft: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                    borderTopLeftRadius: 16,
                  }}
                />
                <div className="mt-8 z-10">
                  <Box type="biro" jabatan={STRUKTUR.biro[0].jabatan} delay={0.3} />
                </div>
              </div>
              <div className="w-1/2 flex flex-col items-center relative">
                <div
                  className="absolute top-0 left-[-3px] w-1/2 h-8"
                  style={{
                    borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                    borderRight: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                    borderTopRightRadius: 16,
                  }}
                />
                <div className="mt-8 z-10">
                  <Box type="biro" jabatan={STRUKTUR.biro[1].jabatan} delay={0.3} />
                </div>
              </div>
            </div>

            <div className="flex justify-center relative h-[118px] -mt-[77px]">
              <div className="w-[2.4px] h-full" style={{ background: LINE_COLOR }} />
            </div>

            <div className="relative w-full">
              <div
                className="absolute top-0"
                style={{
                  left: "12.5%",
                  right: "12.5%",
                  height: 24,
                  borderTop: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                  borderLeft: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                  borderRight: `${LINE_WIDTH}px solid ${LINE_COLOR}`,
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                }}
              />
              <div
                className="absolute top-0 w-[3px] h-6"
                style={{ left: "37.5%", background: LINE_COLOR, marginLeft: -1.5 }}
              />
              <div
                className="absolute top-0 w-[3px] h-6"
                style={{ left: "62.5%", background: LINE_COLOR, marginLeft: -1.5 }}
              />

              <div className="grid grid-cols-4 gap-6 pt-6 relative z-10">
                {STRUKTUR.bidang.map((b, i) => (
                  <BidangWithDepartemen key={i} data={b} index={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}