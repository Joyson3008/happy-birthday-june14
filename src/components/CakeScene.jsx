// CakeScene.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CakeScene({ onSlice }) {
  const [sliced, setSliced] = useState(false);
  const [slicing, setSlicing] = useState(false);

  function handleSlice() {
    if (sliced || slicing) return;
    setSlicing(true);
    setTimeout(() => {
      setSliced(true);
      setTimeout(onSlice, 700);
    }, 350);
  }

  return (
    <motion.div
      className="scene cake-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="stars-bg" aria-hidden="true">
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} className="star" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: `${1 + Math.random() * 2}px`, height: `${1 + Math.random() * 2}px`, animationDelay: `${Math.random() * 4}s`, animationDuration: `${1.5 + Math.random() * 3}s` }} />
        ))}
      </div>

      <motion.h1
        className="cake-title"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      >
        🎂 Happy Birthday! 🎂
      </motion.h1>

      <motion.div
        className="cake-wrapper"
        onClick={handleSlice}
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 180, damping: 12 }}
        whileHover={{ scale: sliced ? 1 : 1.03 }}
        style={{ position: "relative", cursor: "pointer" }}
      >
        {/* Slice line */}
        <AnimatePresence>
          {slicing && (
            <motion.div
              className="slice-line"
              initial={{ height: 0, opacity: 1 }}
              animate={{ height: "100%", opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>

        {/* Cake SVG */}
        <motion.div
          animate={sliced ? { scale: 1.4, y: 60, rotate: 6, opacity: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeIn" }}
        >
          <CakeSVG />
        </motion.div>
      </motion.div>

      <motion.p
        className="cake-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: sliced ? 0 : [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🔪 Tap to cut the cake!
      </motion.p>
    </motion.div>
  );
}

function CakeSVG() {
  return (
    <svg width="240" height="200" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tierBot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4a0f8" />
          <stop offset="100%" stopColor="#8b30d0" />
        </linearGradient>
        <linearGradient id="tierMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8a0c8" />
          <stop offset="100%" stopColor="#d04080" />
        </linearGradient>
        <linearGradient id="tierTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe070" />
          <stop offset="100%" stopColor="#ff9500" />
        </linearGradient>
        <linearGradient id="frostBot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8eeff" />
          <stop offset="100%" stopColor="#e8c8f8" />
        </linearGradient>
        <linearGradient id="frostMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0f8" />
          <stop offset="100%" stopColor="#ffd8ec" />
        </linearGradient>
        <linearGradient id="frostTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffce0" />
          <stop offset="100%" stopColor="#ffe880" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Plate shadow */}
      <ellipse cx="120" cy="188" rx="106" ry="10" fill="#9b30d044" />

      {/* ── BOTTOM TIER ── */}
      <rect x="14" y="122" width="212" height="64" rx="16" fill="url(#tierBot)" />
      <rect x="14" y="122" width="212" height="18" rx="9" fill="url(#frostBot)" />
      {/* drip */}
      <path d="M14 140 Q28 154 42 140 Q56 154 70 140 Q84 154 98 140 Q112 154 126 140 Q140 154 154 140 Q168 154 182 140 Q196 154 210 140 Q224 154 226 140" stroke="#e8c8f8" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* dots */}
      {[45, 80, 120, 160, 195].map((x, i) => (
        <circle key={i} cx={x} cy={155} r={i % 2 === 0 ? 8 : 6} fill={["#ff69b4", "#ffd700", "#9b59b6", "#ff9a6c", "#78e8ff"][i]} opacity="0.95" />
      ))}

      {/* ── MID TIER ── */}
      <rect x="36" y="72" width="168" height="58" rx="14" fill="url(#tierMid)" />
      <rect x="36" y="72" width="168" height="16" rx="8" fill="url(#frostMid)" />
      <path d="M36 88 Q50 100 64 88 Q78 100 92 88 Q106 100 120 88 Q134 100 148 88 Q162 100 176 88 Q190 100 204 88" stroke="#ffd0e8" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {[70, 120, 170].map((x, i) => (
        <circle key={i} cx={x} cy={108} r={7} fill={["#ff9a6c", "#ff69b4", "#9b59b6"][i]} opacity="0.9" />
      ))}

      {/* ── TOP TIER ── */}
      <rect x="62" y="34" width="116" height="44" rx="12" fill="url(#tierTop)" />
      <rect x="62" y="34" width="116" height="13" rx="6" fill="url(#frostTop)" />
      <path d="M62 47 Q76 56 90 47 Q104 56 120 47 Q136 56 150 47 Q164 56 178 47" stroke="#ffe880" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* stars on top tier */}
      {[80, 120, 160].map((x, i) => (
        <text key={i} x={x} y={66} fontSize={12} textAnchor="middle" fill="#fff" opacity="0.9">★</text>
      ))}

      {/* ── CANDLES ── */}
      {[88, 112, 136, 160].map((x, i) => {
        const colors = ["#ff69b4", "#9b59b6", "#ff9a6c", "#ffd700"];
        return (
          <g key={i}>
            <rect x={x - 4} y={16} width={8} height={20} rx={4} fill={colors[i]} />
            <ellipse cx={x} cy={14} rx={5} ry={8} fill="#ffe040" opacity="0.95" filter="url(#glow)">
              <animate attributeName="ry" values="8;10;6;9;8" dur={`${0.2 + i * 0.05}s`} repeatCount="indefinite" />
            </ellipse>
            <ellipse cx={x} cy={14} rx={10} ry={14} fill="#ff950033" />
          </g>
        );
      })}
    </svg>
  );
}