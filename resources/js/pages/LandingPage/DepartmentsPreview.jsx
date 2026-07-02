import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

const DEPARTMENTS = [
  {
    id: "bpi",
    name: "Badan Pengembangan Internal (BPI)",
    desc: "Mengawasi stabilitas internal BEM PNJ secara objektif (SPI) serta merumuskan pembinaan dan pengembangan kapasitas SDM (PSDM).",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    url: "/struktur-organisasi/bpi",
    color: "from-blue-500 to-indigo-600",
    bgImage: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80", // Glass of iced lemon drink against a blue sky
  },
  {
    id: "biro",
    name: "Biro Sekretaris & Bendahara Umum",
    desc: "Biro Sekretaris dan Bendahara Umum mengelola alur persuratan kesekretariatan serta manajemen sirkulasi keuangan kas BEM PNJ.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" ry="2"/>
        <line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
    url: "/struktur-organisasi/bsu",
    color: "from-purple-500 to-pink-600",
    bgImage: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80", // Folded black t-shirt on dark green grass
  },
  {
    id: "bpp",
    name: "Bidang Pergerakan & Pengabdian (BPP)",
    desc: "Mengawal kajian aksi strategis, orasi politik (Polkastrag), serta menjalankan program pengabdian masyarakat (Sosma) di desa binaan.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
      </svg>
    ),
    url: "/struktur-organisasi/bpp",
    color: "from-red-500 to-orange-600",
    bgImage: "https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=600&q=80", // Black cap against red magma/abstract backdrop
  },
  {
    id: "bk",
    name: "Bidang Kemahasiswaan (BK)",
    desc: "Pusat jaringan advokasi keluhan akademik, UKT, fasilitas kampus (Advok), serta pembinaan riset dan beasiswa (Penalaran & Keilmuan).",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="7"/>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
      </svg>
    ),
    url: "/struktur-organisasi/bk",
    color: "from-emerald-500 to-teal-600",
    bgImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", // Hands holding a white can
  },
  {
    id: "brkm",
    name: "Bidang Ruang Kreasi Mahasiswa (BRKM)",
    desc: "Mewadahi penyaluran minat bakat kesenian, keolahragaan mahasiswa (Seniora), serta pembinaan toleransi spiritual keagamaan (Kerohanian).",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    url: "/struktur-organisasi/brkm",
    color: "from-pink-500 to-rose-600",
    bgImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80", // Person in a white oversized sweater standing among wild green foliage
  },
  {
    id: "kominfo",
    name: "Bidang Komunikasi & Informasi (Kominfo)",
    desc: "Pengelolaan branding digital kabinet, produksi multimedia (Deskre), serta penyebaran informasi satu pintu dan hubungan masyarakat (Humas).",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    ),
    url: "/struktur-organisasi/kominfo",
    color: "from-amber-500 to-yellow-600",
    bgImage: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80", // Strawberry drink glass bottle
  },
];

// Sub-component for individual 3D cards to prevent re-rendering the parent container
const Card3D = ({ dept, idx, rotation, navigate, controlsRef }) => {
  const baseAngle = idx * 60; // 6 cards total spaced at 60 deg

  // Map rotation MotionValue directly to CSS styles via useTransform (Zero re-renders)
  const cardTransform = useTransform(rotation, (rot) => {
    const currentAngle = (baseAngle + rot) % 360;
    const angleRad = (currentAngle * Math.PI) / 180;
    
    const cosVal = Math.cos(angleRad);
    const sinVal = Math.sin(angleRad);
    
    // Scale peaks at the center-front (cosVal = 1) for a pronounced convex bulge
    const scale = 0.68 + 0.32 * cosVal;
    
    // 2D skew-tilt along the curve path
    const rotate2D = sinVal * -8;
    
    // 3D rotation around Y-axis for convex bulging effect
    const rotateY = sinVal * -32;

    return `translate(-50%, -50%) translateX(calc(${sinVal} * var(--radius-x))) translateY(calc(${(1 - cosVal)} * var(--radius-y))) scale(${scale}) rotate(${rotate2D}deg) rotateY(${rotateY}deg)`;
  });

  const cardOpacity = useTransform(rotation, (rot) => {
    const currentAngle = (baseAngle + rot) % 360;
    const angleRad = (currentAngle * Math.PI) / 180;
    const cosVal = Math.cos(angleRad);
    // Smoothly fade cards out as they move to the back
    return cosVal < -0.3 ? 0 : (cosVal + 0.3) / 1.3;
  });

  const cardZIndex = useTransform(rotation, (rot) => {
    const currentAngle = (baseAngle + rot) % 360;
    const angleRad = (currentAngle * Math.PI) / 180;
    const cosVal = Math.cos(angleRad);
    // Stack front cards over back cards
    return Math.round((cosVal + 1) * 100);
  });

  const handleClick = () => {
    const currentRot = rotation.get();
    const currentAngle = (baseAngle + currentRot) % 360;
    const angleRad = (currentAngle * Math.PI) / 180;
    const cosVal = Math.cos(angleRad);
    
    const isFocus = cosVal > 0.92;
    if (isFocus) {
      navigate(dept.url);
    } else {
      // Calculate shortest angular distance to snap clicked card to front
      let diff = currentAngle;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      
      const target = currentRot - diff;
      
      // Stop the continuous loop and run a spring-dampened snap animation
      controlsRef.current?.stop();
      animate(rotation, target, {
        type: "spring",
        stiffness: 85,
        damping: 20
      });
    }
  };

  return (
    <motion.div
      onClick={handleClick}
      className={`absolute top-1/2 left-1/2 rounded-[2rem] bg-white border border-slate-100 p-5 md:p-6 flex flex-col justify-between shadow-lg hover:shadow-2xl hover:border-blue-100/40 transition-shadow duration-300 cursor-pointer`}
      style={{
        width: "var(--card-width)",
        height: "var(--card-height)",
        transform: cardTransform,
        opacity: cardOpacity,
        zIndex: cardZIndex,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Visual Top Accent Indicator Line */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${dept.color}`} />
      
      <div>
        {/* Card Visual Photo Banner */}
        <div className="relative h-28 sm:h-32 md:h-38 rounded-2xl overflow-hidden mb-4 shadow-inner">
          <img 
            src={dept.bgImage} 
            alt={dept.name} 
            className="w-full h-full object-cover pointer-events-none" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#000033]/80 via-transparent to-transparent pointer-events-none" />
          <div className={`absolute top-3 left-3 w-8 h-8 rounded-lg bg-gradient-to-br ${dept.color} text-white flex items-center justify-center shadow-lg`}>
            <div className="w-5 h-5 flex items-center justify-center text-white">
              {dept.icon}
            </div>
          </div>
        </div>

        {/* Index Number Badge */}
        <span className="text-[10px] font-black text-slate-400 block mb-1 font-syne uppercase tracking-wider">
          #0{idx + 1}
        </span>

        <h3 className="text-base md:text-lg font-black text-[#000033] mb-1.5 leading-snug font-syne">
          {dept.name}
        </h3>
        <p className="text-slate-400 text-[10px] md:text-xs leading-relaxed mb-4 font-dm line-clamp-3 md:line-clamp-4">
          {dept.desc}
        </p>
      </div>

      <span className="text-[10px] md:text-xs font-black text-[#000097] inline-flex items-center gap-1.5 mt-auto font-syne uppercase tracking-wider font-semibold">
        Pelajari Tupoksi
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </span>
    </motion.div>
  );
};

export default function DepartmentsPreview() {
  const navigate = useNavigate();
  
  // Motion value holds the continuous rotation angle (bypasses React renders during loop)
  const rotation = useMotionValue(0);
  const controlsRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // continuous animation loop using Framer Motion's hardware accelerated animate function
  useEffect(() => {
    if (!isHovered) {
      const currentRot = rotation.get();
      // Animate rotation to rotate the carousel indefinitely
      controlsRef.current = animate(rotation, currentRot + 360, {
        ease: "linear",
        duration: 36, // 36 seconds for a full 360 degree loop (smooth linear marquee speed)
        repeat: Infinity,
      });
    } else {
      // Instantly pause/stop animation on hover
      controlsRef.current?.stop();
    }
    return () => controlsRef.current?.stop();
  }, [isHovered, rotation]);

  return (
    <section className="py-24 relative bg-[#F7F7F7] overflow-hidden" id="departemen">
      {/* Responsive CSS variables for 3D Curved Convex Carousel Geometry */}
      <style dangerouslySetInnerHTML={{ __html: `
        .carousel-3d-container {
          --radius-x: 42vw;
          --radius-y: 20px;
          --card-width: 220px;
          --card-height: 365px;
          perspective: 1200px;
          transform-style: preserve-3d;
        }
        @media (min-width: 640px) {
          .carousel-3d-container {
            --radius-x: 34vw;
            --radius-y: 30px;
            --card-width: 240px;
            --card-height: 385px;
          }
        }
        @media (min-width: 768px) {
          .carousel-3d-container {
            --radius-x: 29vw;
            --radius-y: 50px;
            --card-width: 275px;
            --card-height: 415px;
          }
        }
        @media (min-width: 1024px) {
          .carousel-3d-container {
            --radius-x: 26vw;
            --radius-y: 60px;
            --card-width: 290px;
            --card-height: 435px;
          }
        }
      `}} />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        {/* Header Title */}
        <div className="mb-12 text-center">
          <span
            className="text-xs font-black tracking-[0.2em] uppercase text-[#000097] block mb-3 animate-pulse"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Behind the Designs
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-[#000033] leading-tight font-syne"
          >
            Struktur & <span className="text-[#000097]">Departemen BEM PNJ</span>
          </h2>
        </div>

        {/* 3D Curved Carousel Area */}
        <div 
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="carousel-3d-container relative w-full h-[450px] sm:h-[480px] md:h-[530px] lg:h-[570px] flex items-center justify-center select-none"
        >
          {/* Curved Cards Render */}
          {DEPARTMENTS.map((dept, idx) => (
            <Card3D 
              key={dept.id} 
              dept={dept} 
              idx={idx} 
              rotation={rotation} 
              navigate={navigate} 
              controlsRef={controlsRef}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
