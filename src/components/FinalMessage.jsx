// FinalMessage.jsx — 🎁 Varshiny's Ultimate Sports Gift Reveal
// Pastel-maximalist · Gift box opens · Avatar plays every sport she loves
// Sports: Football · Basketball · Cricket · Volleyball · Chess · Carrom · Shot Put · Kabaddi · Running

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Avatar from "./BoyAvatar";

// ─── SPORTS CONFIG ────────────────────────────────────────────────────────────
const SPORTS = [
  { id: "football",   name: "Football",   emoji: "⚽", color: "#43A047", light: "#E8F5E9", dark: "#1B5E20", desc: "GOAAAL! Baby scores! 🥅⚽", prop: "ball-football"  },
  { id: "basketball", name: "Basketball", emoji: "🏀", color: "#FF5722", light: "#FBE9E7", dark: "#BF360C", desc: "SWISH! Nothing but net! 🏆", prop: "ball-basketball" },
  { id: "cricket",    name: "Cricket",    emoji: "🏏", color: "#7B1FA2", light: "#F3E5F5", dark: "#4A148C", desc: "SIX! Out of the park! 🌟",   prop: "ball-cricket"   },
  { id: "volleyball", name: "Volleyball", emoji: "🏐", color: "#1565C0", light: "#E3F2FD", dark: "#0D47A1", desc: "SPIKE! Unstoppable! ✨",       prop: "ball-volleyball"},
  { id: "chess",      name: "Chess",      emoji: "♟️", color: "#5D4037", light: "#EFEBE9", dark: "#3E2723", desc: "Checkmate! Pure genius! 🧠",   prop: "chess-piece"   },
  { id: "carrom",     name: "Carrom",     emoji: "🎯", color: "#E65100", light: "#FFF3E0", dark: "#BF360C", desc: "POCKET! Perfect aim! 🎯",      prop: "carrom-board"  },
  { id: "shotput",    name: "Shot Put",   emoji: "🥏", color: "#37474F", light: "#ECEFF1", dark: "#1C313A", desc: "WORLD RECORD THROW! 💪",       prop: "shot-ball"     },
  { id: "kabaddi",    name: "Kabaddi",    emoji: "🤸", color: "#C62828", light: "#FFEBEE", dark: "#7F0000", desc: "RAID SUCCESSFUL! 🔥",           prop: "kabaddi-court" },
  { id: "running",    name: "Running",    emoji: "🏃", color: "#FF6B8A", light: "#FCE4EC", dark: "#880E4F", desc: "SPEED DEMON! Unstoppable! ⚡",  prop: "speed-lines"   },
];

const CONFETTI_COLORS = ["#FF7EB3","#FFD166","#06D6A0","#FF6B6B","#C77DFF","#4CC9F0","#FF9F43","#A8FF78","#FF4D4D","#B4F7F0"];

// ─── STYLES ──────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800&family=Baloo+2:wght@400;700;800&display=swap');

  .gift-scene {
    position: relative;
    width: 100%;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    overflow-x: hidden;
    overflow-y: auto;
    background: linear-gradient(160deg, #FFE5F0 0%, #FFF5D6 38%, #D9F7F5 75%, #EDE7FF 100%);
    font-family: 'Nunito', sans-serif;
    padding: 18px 14px 40px;
    box-sizing: border-box;
  }

  .gift-scene::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle, rgba(255,126,179,0.16) 3px, transparent 3px),
      radial-gradient(circle, rgba(255,209,102,0.13) 2px, transparent 2px),
      radial-gradient(circle, rgba(167,139,250,0.1) 2px, transparent 2px);
    background-size: 42px 42px, 28px 28px, 56px 56px;
    background-position: 0 0, 21px 14px, 14px 28px;
    pointer-events: none;
    z-index: 0;
  }

  @keyframes giftWiggle {
    0%,100% { transform: rotate(-3deg) scale(1); }
    25%     { transform: rotate(4deg) scale(1.04); }
    50%     { transform: rotate(-2deg) scale(1.01); }
    75%     { transform: rotate(3deg) scale(1.03); }
  }

  @keyframes titleBounce {
    0%,100% { transform: translateY(0) rotate(-1deg); }
    50%     { transform: translateY(-7px) rotate(1deg); }
  }

  @keyframes sportDescPop {
    0%   { transform: scale(0.6) rotate(-8deg); opacity:0; }
    65%  { transform: scale(1.15) rotate(2deg); opacity:1; }
    100% { transform: scale(1) rotate(0deg); opacity:1; }
  }

  @keyframes confettiFall {
    0%   { transform: translateY(-20px) rotate(var(--cr,0deg)); opacity:1; }
    100% { transform: translateY(115vh) rotate(calc(var(--cr,0deg) + 720deg)); opacity:0; }
  }

  @keyframes sparkleFloat {
    0%,100% { transform: scale(0.8) rotate(0deg); opacity:0.3; }
    50%     { transform: scale(1.4) rotate(180deg); opacity:1; }
  }

  @keyframes ballBounce {
    0%,100% { transform: translateY(0) rotate(0deg); }
    50%     { transform: translateY(-22px) rotate(180deg); }
  }

  @keyframes floatUp {
    0%   { transform: translateY(0) rotate(var(--r,0deg)); opacity:1; }
    100% { transform: translateY(-90px) rotate(calc(var(--r,0deg)+30deg)); opacity:0; }
  }

  @keyframes pulseShadow {
    0%,100% { box-shadow: 0 6px 0 var(--shadow), 0 10px 30px rgba(0,0,0,0.15); }
    50%     { box-shadow: 0 8px 0 var(--shadow), 0 16px 44px rgba(0,0,0,0.22); }
  }

  @keyframes propEnter {
    0%   { transform: scale(0) rotate(-30deg); opacity:0; }
    65%  { transform: scale(1.2) rotate(5deg); opacity:1; }
    100% { transform: scale(1) rotate(0deg); opacity:1; }
  }

  @keyframes speedLine {
    0%   { transform: translateX(0); opacity:1; }
    100% { transform: translateX(-80px); opacity:0; }
  }

  @keyframes twinkle {
    0%,100% { opacity:0.2; transform:scale(0.7); }
    50%     { opacity:1; transform:scale(1.3); }
  }

  @keyframes giftGlow {
    0%,100% { box-shadow: 0 0 30px rgba(255,126,179,0.4), 0 0 60px rgba(255,209,102,0.2); }
    50%     { box-shadow: 0 0 50px rgba(255,126,179,0.7), 0 0 100px rgba(255,209,102,0.35); }
  }

  @keyframes ribbonShimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  .sport-btn {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 10px 8px 8px;
    border-radius: 18px;
    border: none;
    cursor: pointer;
    font-family: 'Fredoka One', cursive;
    font-size: clamp(10px, 2.8vw, 13px);
    letter-spacing: 0.04em;
    transition: transform 0.15s, box-shadow 0.15s;
    overflow: hidden;
    -webkit-tap-highlight-color: transparent;
  }

  .sport-btn:hover { transform: translateY(-4px) scale(1.05); }
  .sport-btn:active { transform: translateY(2px) scale(0.96); }

  .sport-btn.active {
    transform: translateY(-5px) scale(1.07);
    animation: pulseShadow 1.5s ease-in-out infinite;
  }

  .sport-btn .shine {
    position: absolute;
    top: 0; left: -30%;
    width: 30%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
    border-radius: 18px;
    pointer-events: none;
  }

  .confetti-piece {
    position: fixed;
    pointer-events: none;
    z-index: 200;
    border-radius: 2px;
    animation: confettiFall var(--dur) var(--delay) ease-in forwards;
  }
`;

// ─── CONFETTI ─────────────────────────────────────────────────────────────────
function ConfettiExplosion({ active }) {
  if (!active) return null;
  const pieces = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    x: 20 + Math.random() * 60,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    w: 6 + Math.random() * 10,
    h: 4 + Math.random() * 8,
    dur: `${1.6 + Math.random() * 1.4}s`,
    delay: `${Math.random() * 0.5}s`,
    cr: `${Math.random() * 360}deg`,
    shape: Math.random() > 0.4 ? "rect" : "circle",
  }));
  return (
    <>
      {pieces.map((p) => (
        <div key={p.id} className="confetti-piece" style={{
          left: `${p.x}%`, top: "-12px",
          width: p.shape === "circle" ? p.w : p.w,
          height: p.shape === "circle" ? p.w : p.h,
          borderRadius: p.shape === "circle" ? "50%" : "3px",
          background: p.color,
          "--dur": p.dur, "--delay": p.delay, "--cr": p.cr,
          boxShadow: `0 0 5px ${p.color}80`,
        }} />
      ))}
    </>
  );
}

// ─── TWINKLE STARS ────────────────────────────────────────────────────────────
function TwinkleStars() {
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:1, overflow:"hidden" }}>
      {Array.from({length:30}).map((_,i) => (
        <div key={i} style={{
          position:"absolute",
          left:`${Math.random()*100}%`, top:`${Math.random()*100}%`,
          width:`${1.5+Math.random()*2.5}px`, height:`${1.5+Math.random()*2.5}px`,
          borderRadius:"50%",
          background: CONFETTI_COLORS[i%CONFETTI_COLORS.length],
          animation:`twinkle ${1.5+Math.random()*2.5}s ${Math.random()*4}s ease-in-out infinite`,
          opacity:0.6,
        }} />
      ))}
    </div>
  );
}

// ─── CORNER BALLOONS ─────────────────────────────────────────────────────────
function CornerBalloons() {
  const balloons = [
    { color:"#FF7EB3", x:"2%",  y:"4%",  size:48, delay:0 },
    { color:"#FFD166", x:"10%", y:"2%",  size:40, delay:0.3 },
    { color:"#C77DFF", x:"80%", y:"3%",  size:44, delay:0.5 },
    { color:"#4CC9F0", x:"90%", y:"6%",  size:38, delay:0.2 },
    { color:"#06D6A0", x:"95%", y:"18%", size:34, delay:0.7 },
    { color:"#FF6B6B", x:"3%",  y:"22%", size:36, delay:0.4 },
  ];
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:2, overflow:"hidden" }}>
      {balloons.map((b,i) => (
        <motion.div key={i}
          style={{ position:"absolute", left:b.x, top:b.y }}
          animate={{ y:[0,-14,0], rotate:[(i%2===0?-5:4),(i%2===0?4:-3),(i%2===0?-5:4)] }}
          transition={{ duration:3.5+i*0.3, repeat:Infinity, ease:"easeInOut", delay:b.delay }}
        >
          <svg width={b.size} height={Math.round(b.size*1.3)} viewBox="0 0 44 58">
            <defs>
              <radialGradient id={`bg${i}`} cx="35%" cy="30%" r="60%">
                <stop offset="0%" stopColor="white" stopOpacity="0.45" />
                <stop offset="100%" stopColor={b.color} stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="22" cy="22" rx="20" ry="22" fill={b.color} />
            <ellipse cx="22" cy="22" rx="20" ry="22" fill={`url(#bg${i})`} />
            <path d="M22 44 Q19 49 22 54 Q25 49 22 44" stroke={b.color} strokeWidth="2" fill="none" />
            <circle cx="22" cy="44" r="2" fill={b.color} />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// ─── GIFT BOX SVG ─────────────────────────────────────────────────────────────
function GiftBox({ onClick }) {
  return (
    <motion.div
      onClick={onClick}
      style={{
        cursor:"pointer", position:"relative", zIndex:10,
        animation:"giftWiggle 2.5s ease-in-out infinite",
        filter:"drop-shadow(0 8px 24px rgba(255,90,158,0.35))",
      }}
      whileTap={{ scale:0.94 }}
    >
      {/* glow ring */}
      <motion.div style={{
        position:"absolute", top:"50%", left:"50%",
        transform:"translate(-50%,-50%)",
        width:200, height:200, borderRadius:"50%",
        background:"radial-gradient(circle, rgba(255,126,179,0.28) 0%, transparent 70%)",
        animation:"giftGlow 2s ease-in-out infinite",
        pointerEvents:"none",
      }} />

      <svg width="200" height="220" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="boxFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF8FBF" />
            <stop offset="100%" stopColor="#FF5A9E" />
          </linearGradient>
          <linearGradient id="boxTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFB3D9" />
            <stop offset="100%" stopColor="#FF8FBF" />
          </linearGradient>
          <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E0407A" />
            <stop offset="100%" stopColor="#C43070" />
          </linearGradient>
          <linearGradient id="lidFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF6BB5" />
            <stop offset="100%" stopColor="#FF3A90" />
          </linearGradient>
          <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE566" />
            <stop offset="100%" stopColor="#FFBF00" />
          </linearGradient>
          <radialGradient id="bowCenter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF0A0" />
            <stop offset="100%" stopColor="#FFD700" />
          </radialGradient>
          <filter id="boxShadow">
            <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="rgba(180,60,120,0.3)" />
          </filter>
        </defs>

        {/* ── BOX BODY ── */}
        {/* side face (3D illusion) */}
        <path d="M150 100 L175 82 L175 192 L150 210 Z" fill="url(#boxSide)" />
        {/* front face */}
        <rect x="24" y="100" width="126" height="110" rx="6" fill="url(#boxFront)" filter="url(#boxShadow)" />
        {/* front shine */}
        <rect x="24" y="100" width="36" height="110" rx="6" fill="rgba(255,255,255,0.12)" />
        {/* polka dots on box */}
        {[[55,130],[90,145],[115,125],[60,165],[100,170],[75,150]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r={5+i%3*2}
            fill={["rgba(255,255,255,0.2)","rgba(255,240,100,0.2)","rgba(200,255,200,0.2)"][i%3]} />
        ))}
        {/* front ribbon vertical */}
        <rect x="82" y="100" width="16" height="110" rx="3" fill="url(#ribbon)" opacity="0.9" />
        {/* side ribbon vertical */}
        <path d="M150 100 L150 210 L162 202 L162 92 Z" fill="url(#ribbon)" opacity="0.85" />

        {/* ── LID ── */}
        {/* side of lid */}
        <path d="M150 70 L175 52 L175 82 L150 100 Z" fill="#D0356A" />
        {/* front lid */}
        <rect x="18" y="70" width="132" height="30" rx="8" fill="url(#lidFront)" filter="url(#boxShadow)" />
        {/* lid shine */}
        <rect x="18" y="70" width="38" height="30" rx="8" fill="rgba(255,255,255,0.18)" />
        {/* lid ribbon horizontal */}
        <rect x="18" y="82" width="132" height="16" rx="3" fill="url(#ribbon)" opacity="0.9" />
        {/* side lid ribbon */}
        <path d="M150 70 L175 52 L175 60 L162 76 L150 78 Z" fill="url(#ribbon)" opacity="0.85" />

        {/* ── BOW ── */}
        {/* left loop */}
        <path d="M87 68 Q62 36 72 22 Q80 10 90 20 Q98 28 90 46 Z"
          fill="#FFD700" stroke="#FFBF00" strokeWidth="1" />
        <path d="M87 68 Q64 38 74 24 Q80 16 88 24 Q95 30 89 46 Z"
          fill="rgba(255,255,255,0.2)" />
        {/* right loop */}
        <path d="M113 68 Q138 36 128 22 Q120 10 110 20 Q102 28 110 46 Z"
          fill="#FFD700" stroke="#FFBF00" strokeWidth="1" />
        <path d="M113 68 Q136 38 126 24 Q120 16 112 24 Q105 30 111 46 Z"
          fill="rgba(255,255,255,0.2)" />
        {/* left tail */}
        <path d="M87 68 Q70 80 60 90 Q66 78 72 68 Z" fill="#FFBF00" />
        {/* right tail */}
        <path d="M113 68 Q130 80 140 90 Q134 78 128 68 Z" fill="#FFBF00" />
        {/* bow center knot */}
        <ellipse cx="100" cy="68" rx="14" ry="12" fill="url(#bowCenter)" />
        <ellipse cx="100" cy="68" rx="8" ry="6" fill="rgba(255,255,255,0.3)" />

        {/* sparkles around box */}
        {[[20,50,"#FFD166"],[170,40,"#FF7EB3"],[190,130,"#C77DFF"],[10,160,"#4CC9F0"]].map(([x,y,c],i) => (
          <g key={i} style={{ animation:`sparkleFloat ${2+i*0.4}s ${i*0.3}s ease-in-out infinite` }}>
            <text x={x} y={y} fontSize="18" fill={c} style={{ filter:`drop-shadow(0 0 6px ${c})` }}>✦</text>
          </g>
        ))}

        {/* base shadow */}
        <ellipse cx="100" cy="215" rx="80" ry="8" fill="rgba(200,80,140,0.18)" />
      </svg>

      {/* tap hint */}
      <motion.p style={{
        textAlign:"center", fontFamily:"'Fredoka One', cursive",
        fontSize:"clamp(14px,4vw,17px)", color:"#FF5A9E",
        margin:"8px 0 0", letterSpacing:"0.06em",
        textShadow:"0 1px 6px rgba(255,90,158,0.3)",
      }}
        animate={{ opacity:[0.6,1,0.6], y:[0,-4,0] }}
        transition={{ duration:1.8, repeat:Infinity }}
      >
        🎁 Tap to unwrap your gift!
      </motion.p>
    </motion.div>
  );
}

// ─── SPORT PROP SVGS ─────────────────────────────────────────────────────────

function FootballSVG() {
  return (
    <motion.div
      style={{ position:"absolute", right:-40, bottom:60 }}
      initial={{ scale:0, rotate:-30, opacity:0 }}
      animate={{ scale:1, rotate:0, opacity:1, y:[0,-20,0] }}
      transition={{ duration:0.5, y:{ duration:0.8, repeat:Infinity, ease:"easeInOut" } }}
    >
      <svg width="64" height="64" viewBox="0 0 64 64">
        <defs>
          <radialGradient id="fbGrad" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#555" /><stop offset="100%" stopColor="#111" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="url(#fbGrad)" />
        <circle cx="32" cy="32" r="30" fill="none" stroke="white" strokeWidth="2" opacity="0.2" />
        {/* pentagon patches */}
        <polygon points="32,8 40,16 38,26 24,26 22,16" fill="white" opacity="0.9" />
        <polygon points="58,28 52,36 42,34 40,24 50,18" fill="white" opacity="0.85" />
        <polygon points="50,50 40,50 36,40 44,32 54,36" fill="white" opacity="0.85" />
        <polygon points="14,50 20,40 30,40 34,52 24,56" fill="white" opacity="0.85" />
        <polygon points="6,28 16,18 26,22 24,32 14,36" fill="white" opacity="0.85" />
        <circle cx="22" cy="18" r="3" fill="#111" />
        <circle cx="32" cy="8" r="3" fill="#111" />
        {/* shine */}
        <ellipse cx="22" cy="18" rx="6" ry="4" fill="rgba(255,255,255,0.25)" transform="rotate(-30 22 18)" />
      </svg>
    </motion.div>
  );
}

function BasketballSVG() {
  return (
    <motion.div
      style={{ position:"absolute", right:-45, top:30 }}
      initial={{ scale:0, y:-30, opacity:0 }}
      animate={{ scale:1, y:[0,-30,0], opacity:1, rotate:[0,20,0] }}
      transition={{ scale:{duration:0.4}, y:{duration:0.9, repeat:Infinity, ease:[0.45,0,0.55,1]}, rotate:{duration:0.9, repeat:Infinity} }}
    >
      <svg width="68" height="68" viewBox="0 0 68 68">
        <defs>
          <radialGradient id="bkGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FF9040" /><stop offset="100%" stopColor="#E65000" />
          </radialGradient>
        </defs>
        <circle cx="34" cy="34" r="32" fill="url(#bkGrad)" />
        <path d="M2 34 Q34 10 66 34" stroke="#1A0800" strokeWidth="2.5" fill="none" />
        <path d="M2 34 Q34 58 66 34" stroke="#1A0800" strokeWidth="2.5" fill="none" />
        <path d="M34 2 Q58 34 34 66" stroke="#1A0800" strokeWidth="2.5" fill="none" />
        <path d="M34 2 Q10 34 34 66" stroke="#1A0800" strokeWidth="2.5" fill="none" />
        <ellipse cx="22" cy="20" rx="9" ry="6" fill="rgba(255,255,255,0.2)" transform="rotate(-30 22 20)" />
      </svg>
    </motion.div>
  );
}

function CricketSVG() {
  return (
    <motion.div
      style={{ position:"absolute", right:-50, bottom:50 }}
      initial={{ scale:0, rotate:40, opacity:0 }}
      animate={{ scale:1, rotate:[30,0,30], opacity:1 }}
      transition={{ scale:{duration:0.5}, rotate:{duration:1.2, repeat:Infinity, ease:"easeInOut"} }}
    >
      <svg width="80" height="80" viewBox="0 0 80 80">
        {/* cricket bat */}
        <rect x="34" y="10" width="12" height="44" rx="6" fill="#8B5E3C" />
        <rect x="28" y="42" width="24" height="24" rx="4" fill="#6B4226" />
        <rect x="36" y="54" width="8" height="16" rx="3" fill="#5A3018" />
        {/* ball */}
        <circle cx="62" cy="30" r="12" fill="#CC0000" />
        <path d="M52 26 Q62 22 72 26" stroke="#FFD700" strokeWidth="1.5" fill="none" />
        <path d="M52 34 Q62 38 72 34" stroke="#FFD700" strokeWidth="1.5" fill="none" />
        <ellipse cx="56" cy="24" rx="5" ry="3" fill="rgba(255,255,255,0.2)" transform="rotate(-20 56 24)" />
      </svg>
    </motion.div>
  );
}

function VolleyballSVG() {
  return (
    <motion.div
      style={{ position:"absolute", right:-40, top:10 }}
      initial={{ scale:0, y:-20, opacity:0 }}
      animate={{ scale:1, y:[-20,0,-20], opacity:1, rotate:[0,-15,0] }}
      transition={{ scale:{duration:0.4}, y:{duration:1.0, repeat:Infinity, ease:"easeInOut"}, rotate:{duration:1.0, repeat:Infinity} }}
    >
      <svg width="64" height="64" viewBox="0 0 64 64">
        <defs>
          <radialGradient id="vbGrad" cx="35%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#F5F5FF" /><stop offset="100%" stopColor="#C0C0F0" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="30" fill="url(#vbGrad)" stroke="#99A" strokeWidth="1" />
        <path d="M4 38 Q18 20 38 18 Q52 16 60 32" stroke="#4466CC" strokeWidth="2.5" fill="none" />
        <path d="M4 26 Q20 44 40 46 Q54 48 60 32" stroke="#4466CC" strokeWidth="2.5" fill="none" />
        <path d="M32 2 Q46 16 44 34 Q42 52 32 62" stroke="#CC4466" strokeWidth="2.5" fill="none" />
        <ellipse cx="22" cy="20" rx="7" ry="4" fill="rgba(255,255,255,0.4)" transform="rotate(-20 22 20)" />
      </svg>
    </motion.div>
  );
}

function ChessSVG() {
  return (
    <motion.div
      style={{ position:"absolute", right:-55, bottom:30 }}
      initial={{ scale:0, opacity:0 }}
      animate={{ scale:1, opacity:1, y:[0,-8,0] }}
      transition={{ scale:{duration:0.5}, y:{duration:2, repeat:Infinity, ease:"easeInOut"} }}
    >
      <svg width="80" height="80" viewBox="0 0 80 80">
        {/* mini chess board */}
        {[0,1,2,3].map(r => [0,1,2,3].map(c => (
          <rect key={`${r}-${c}`} x={10+c*16} y={42+r*8} width="16" height="8"
            fill={(r+c)%2===0 ? "#DEB887" : "#8B4513"} opacity="0.9" />
        )))}
        <rect x="10" y="42" width="64" height="32" fill="none" stroke="#5A2D0C" strokeWidth="1.5" />
        {/* queen piece */}
        <ellipse cx="40" cy="42" rx="10" ry="4" fill="#FFD700" />
        <rect x="33" y="22" width="14" height="20" rx="4" fill="#FFD700" />
        <ellipse cx="40" cy="22" rx="8" ry="4" fill="#FFC000" />
        {/* crown */}
        <path d="M30 22 L34 12 L40 18 L46 12 L50 22" stroke="#FFD700" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        {[34,40,46].map((x,i) => <circle key={i} cx={x} cy={i===1?18:12} r="3" fill="#FF3366" />)}
        {/* shine */}
        <ellipse cx="36" cy="18" rx="4" ry="2" fill="rgba(255,255,255,0.35)" transform="rotate(-20 36 18)" />
      </svg>
    </motion.div>
  );
}

function CarromSVG() {
  return (
    <motion.div
      style={{ position:"absolute", right:-60, bottom:20 }}
      initial={{ scale:0, rotate:-20, opacity:0 }}
      animate={{ scale:1, rotate:[-5,5,-5], opacity:1 }}
      transition={{ scale:{duration:0.5}, rotate:{duration:2, repeat:Infinity, ease:"easeInOut"} }}
    >
      <svg width="80" height="80" viewBox="0 0 80 80">
        {/* board */}
        <rect x="5" y="5" width="70" height="70" rx="6" fill="#A0522D" />
        <rect x="10" y="10" width="60" height="60" rx="4" fill="#8B8040" />
        <rect x="14" y="14" width="52" height="52" rx="3" fill="#9B9048" />
        {/* center circle */}
        <circle cx="40" cy="40" r="14" fill="none" stroke="#C09030" strokeWidth="1.5" />
        <circle cx="40" cy="40" r="7" fill="none" stroke="#C09030" strokeWidth="1" />
        {/* corner circles */}
        {[[18,18],[62,18],[18,62],[62,62]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="none" stroke="#C09030" strokeWidth="1" />
        ))}
        {/* coins */}
        {[[40,30],[32,40],[48,40],[40,50]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="4"
            fill={["#FFF","#FFF","#333","#CC0000"][i]} stroke="#888" strokeWidth="0.5" />
        ))}
        {/* striker */}
        <circle cx="40" cy="40" r="6" fill="#CC9900" stroke="#AA7700" strokeWidth="1" />
        <circle cx="40" cy="40" r="2" fill="#FFD700" />
      </svg>
    </motion.div>
  );
}

function ShotPutSVG() {
  return (
    <motion.div
      style={{ position:"absolute", right:-40, bottom:40 }}
      initial={{ scale:0, opacity:0 }}
      animate={{ scale:1, opacity:1, y:[0,-12,0] }}
      transition={{ scale:{duration:0.5, type:"spring"}, y:{duration:1.5, repeat:Infinity, ease:[0.45,0,0.55,1]} }}
    >
      <svg width="70" height="70" viewBox="0 0 70 70">
        <defs>
          <radialGradient id="spGrad" cx="38%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#8A9BA8" />
            <stop offset="50%" stopColor="#4A5A68" />
            <stop offset="100%" stopColor="#1C2830" />
          </radialGradient>
          <radialGradient id="spShine" cx="30%" cy="28%" r="35%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        <circle cx="35" cy="38" rx="28" ry="28" fill="url(#spGrad)" />
        <circle cx="35" cy="38" r="28" fill="url(#spShine)" />
        {/* texture lines */}
        {[18,28,38,48].map((y,i) => (
          <path key={i} d={`M${12+i*3} ${y} Q35 ${y-4} ${58-i*3} ${y}`}
            stroke="rgba(255,255,255,0.08)" strokeWidth="1" fill="none" />
        ))}
        {/* shadow at bottom */}
        <ellipse cx="35" cy="64" rx="22" ry="4" fill="rgba(0,0,0,0.2)" />
      </svg>
    </motion.div>
  );
}

function KabaddiSVG() {
  return (
    <motion.div
      style={{ position:"absolute", bottom:-10, left:"50%", transform:"translateX(-50%)" }}
      initial={{ scaleX:0, opacity:0 }}
      animate={{ scaleX:1, opacity:1 }}
      transition={{ duration:0.6 }}
    >
      <svg width="160" height="30" viewBox="0 0 160 30">
        {/* kabaddi court boundary line */}
        <rect x="5" y="12" width="150" height="4" rx="2" fill="#FF3333" opacity="0.7" />
        <rect x="75" y="2" width="4" height="26" rx="2" fill="#FF3333" opacity="0.7" />
        {/* labels */}
        <text x="38" y="28" fontSize="9" fill="#FF3333" fontFamily="'Nunito', sans-serif" fontWeight="700" textAnchor="middle" opacity="0.8">RAIDER SIDE</text>
        <text x="118" y="28" fontSize="9" fill="#FF3333" fontFamily="'Nunito', sans-serif" fontWeight="700" textAnchor="middle" opacity="0.8">DEFENDER SIDE</text>
        {/* motion dots */}
        {[20,40,60].map((x,i) => (
          <motion.circle key={i} cx={x} cy="14" r="3" fill="#FF6B6B"
            animate={{ opacity:[0,1,0], scale:[0.5,1.3,0.5] }}
            transition={{ duration:0.8, delay:i*0.15, repeat:Infinity }} />
        ))}
      </svg>
    </motion.div>
  );
}

function SpeedLinesSVG() {
  return (
    <motion.div
      style={{ position:"absolute", left:-70, top:"30%", pointerEvents:"none" }}
      initial={{ opacity:0, x:20 }}
      animate={{ opacity:1, x:0 }}
      transition={{ duration:0.3 }}
    >
      <svg width="70" height="80" viewBox="0 0 70 80">
        {[8,20,32,44,56,68].map((y,i) => (
          <motion.line key={i}
            x1={70-i*5} y1={y} x2={70} y2={y}
            stroke={["#FF7EB3","#FFD166","#4CC9F0","#06D6A0","#C77DFF","#FF6B6B"][i]}
            strokeWidth={3-i*0.3} strokeLinecap="round"
            animate={{ x1:[70-i*5, 5, 70-i*5] }}
            transition={{ duration:0.5, delay:i*0.06, repeat:Infinity, ease:"linear" }}
          />
        ))}
        {/* "ZOOM" text */}
        <motion.text x="35" y="76" fontSize="11" fill="#FF5A9E" fontFamily="'Fredoka One', cursive"
          textAnchor="middle" opacity="0.9"
          animate={{ opacity:[0.5,1,0.5] }}
          transition={{ duration:0.5, repeat:Infinity }}
        >ZOOM!</motion.text>
      </svg>
    </motion.div>
  );
}

// Map sport id → prop component
const SPORT_PROPS = {
  football:   <FootballSVG />,
  basketball: <BasketballSVG />,
  cricket:    <CricketSVG />,
  volleyball: <VolleyballSVG />,
  chess:      <ChessSVG />,
  carrom:     <CarromSVG />,
  shotput:    <ShotPutSVG />,
  kabaddi:    <KabaddiSVG />,
  running:    <SpeedLinesSVG />,
};

// ─── SPORT ACTIVITY TEXT ─────────────────────────────────────────────────────
function ActivityBadge({ sport }) {
  if (!sport) return null;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={sport.id}
        style={{
          fontFamily:"'Fredoka One', cursive",
          fontSize:"clamp(16px,5vw,22px)",
          color: sport.color,
          background: sport.light,
          border:`2.5px solid ${sport.color}55`,
          borderRadius:"40px",
          padding:"8px 24px",
          textAlign:"center",
          boxShadow:`0 4px 20px ${sport.color}30`,
          position:"relative", zIndex:20,
          animation:"sportDescPop 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
        }}
        initial={{ scale:0.5, opacity:0 }}
        animate={{ scale:1, opacity:1 }}
        exit={{ scale:0.8, opacity:0 }}
        transition={{ type:"spring", stiffness:380, damping:14 }}
      >
        {sport.emoji} {sport.desc}
      </motion.div>
    </AnimatePresence>
  );
}

// ─── FLOATING MUSIC NOTES ────────────────────────────────────────────────────
const NOTE_SEEDS = Array.from({length:10},(_,i) => ({
  id:i, note:["♪","♫","♩","♬","♭"][i%5],
  x:`${8+Math.random()*84}%`,
  color: CONFETTI_COLORS[i%CONFETTI_COLORS.length],
  dur:`${2+Math.random()*1.5}s`, delay:`${i*0.4}s`, size:14+Math.random()*12,
}));

function MusicNotes({ active }) {
  if (!active) return null;
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:5, overflow:"hidden" }}>
      {NOTE_SEEDS.map(n => (
        <div key={n.id} style={{
          position:"absolute", left:n.x, bottom:"20%",
          fontSize:n.size, color:n.color,
          "--r":`${-10+Math.random()*20}deg`,
          animation:`floatUp ${n.dur} ${n.delay} ease-out infinite`,
          filter:`drop-shadow(0 0 5px ${n.color})`,
        }}>{n.note}</div>
      ))}
    </div>
  );
}

// ─── SPORT BUTTON ─────────────────────────────────────────────────────────────
function SportButton({ sport, active, onClick }) {
  return (
    <motion.button
      className={`sport-btn ${active ? "active" : ""}`}
      onClick={() => onClick(sport)}
      style={{
        background: active
          ? `linear-gradient(145deg, ${sport.color}, ${sport.dark})`
          : `linear-gradient(145deg, ${sport.light}, white)`,
        color: active ? "white" : sport.color,
        boxShadow: active
          ? `0 6px 0 ${sport.dark}, 0 10px 24px ${sport.color}40`
          : `0 4px 0 ${sport.color}40, 0 6px 20px rgba(0,0,0,0.08)`,
        "--shadow": sport.dark,
        border: `2px solid ${active ? "transparent" : sport.color + "55"}`,
      }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
    >
      <div className="shine" />
      <span style={{ fontSize:"clamp(22px,7vw,30px)", lineHeight:1 }}>{sport.emoji}</span>
      <span style={{ fontFamily:"'Fredoka One', cursive", fontSize:"clamp(9px,2.5vw,12px)", letterSpacing:"0.04em", lineHeight:1.2 }}>
        {sport.name}
      </span>
      {active && (
        <motion.div
          style={{ position:"absolute", top:3, right:5, fontSize:10, color:"rgba(255,255,255,0.9)" }}
          animate={{ scale:[1,1.4,1] }}
          transition={{ duration:0.6, repeat:Infinity }}
        >✦</motion.div>
      )}
    </motion.button>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function FinalMessage({ onReplay }) {
  const [phase, setPhase] = useState("gift"); // gift | opening | reveal | sports
  const [activeSport, setActiveSport] = useState(null);
  const [confetti, setConfetti] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [avatarMood, setAvatarMood] = useState("celebrate");

  // Handle gift box click → open sequence
  const handleGiftClick = useCallback(() => {
    if (phase !== "gift") return;
    setPhase("opening");
    setTimeout(() => {
      setPhase("reveal");
      setConfetti(true);
      setShowNotes(true);
      setTimeout(() => setConfetti(false), 200);
      setTimeout(() => setShowNotes(false), 3500);
      setTimeout(() => setShowButtons(true), 900);
      setTimeout(() => setPhase("sports"), 1200);
    }, 600);
  }, [phase]);

  // Handle sport button click
  const handleSportClick = useCallback((sport) => {
  setActiveSport(sport);

  switch (sport.id) {
  case "football":
    setAvatarMood("football");
    break;

  case "basketball":
    setAvatarMood("basketball");
    break;

  case "cricket":
    setAvatarMood("cricket");
    break;

  case "volleyball":
    setAvatarMood("volleyball");
    break;

  case "chess":
    setAvatarMood("chess");
    break;

  case "carrom":
    setAvatarMood("carrom");
    break;

  case "shotput":
    setAvatarMood("shotput");
    break;

  case "kabaddi":
    setAvatarMood("kabaddi");
    break;

  case "running":
    setAvatarMood("running");
    break;

  default:
    setAvatarMood("idle");
}
   
}, []);
  // Avatar mood cycles when no sport selected
  useEffect(() => {
    if (activeSport) return;
    const seq = [
      [0,    "celebrate"],
      [1800, "spin"],
      [3000, "wave"],
      [4500, "dance"],
      [6500, "celebrate"],
    ];
    const timers = seq.map(([t, m]) => setTimeout(() => setAvatarMood(m), t));
    return () => timers.forEach(clearTimeout);
  }, [activeSport]);

  return (
    <>
      <style>{STYLES}</style>
      <div className="gift-scene">
        <TwinkleStars />
        <CornerBalloons />
        <MusicNotes active={showNotes} />

        {/* ── BACKGROUND GRADIENT BLOBS ── */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0 }}>
          {[
            { top:"-12%", left:"-12%", w:"50%", color:"rgba(255,126,179,0.2)" },
            { bottom:"-12%", right:"-12%", w:"48%", color:"rgba(167,139,250,0.18)" },
            { top:"35%", left:"30%", w:"45%", color:"rgba(255,209,102,0.18)" },
          ].map((b,i) => (
            <motion.div key={i} style={{
              position:"absolute", ...b,
              height:b.w, borderRadius:"50%",
              background:`radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
              filter:"blur(40px)",
            }}
              animate={{ scale:[1,1.1,1], opacity:[0.7,1,0.7] }}
              transition={{ duration:5+i, repeat:Infinity, ease:"easeInOut", delay:i*0.8 }}
            />
          ))}
        </div>

        {/* ── TITLE (shows in sports phase) ── */}
        <AnimatePresence>
          {phase === "sports" && (
            <motion.div
              style={{ textAlign:"center", zIndex:15, position:"relative", width:"100%", maxWidth:480 }}
              initial={{ y:-40, opacity:0 }}
              animate={{ y:0, opacity:1 }}
              transition={{ type:"spring", stiffness:200, damping:16 }}
            >
              <h1 style={{
                fontFamily:"'Fredoka One', cursive",
                fontSize:"clamp(22px,7vw,34px)",
                margin:"0 0 2px",
                color:"#FF5A9E",
                textShadow:"3px 3px 0 #FFB3D9, 0 0 30px rgba(255,90,158,0.35)",
                animation:"titleBounce 3s ease-in-out infinite",
                letterSpacing:"0.04em",
              }}>
                🎁 Karthik's Sports Universe!
              </h1>
              <p style={{
                fontFamily:"'Nunito', sans-serif",
                fontWeight:700,
                fontSize:"clamp(11px,3vw,13px)",
                color:"rgba(180,80,130,0.75)",
                margin:0,
                letterSpacing:"0.2em",
                textTransform:"uppercase",
              }}>
                ✦ tap any sport to watch her play ✦
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── GIFT BOX PHASE ── */}
        <AnimatePresence mode="wait">
          {(phase === "gift" || phase === "opening") && (
            <motion.div
              key="giftbox"
              style={{ zIndex:15, position:"relative", marginTop: phase === "gift" ? "auto" : 0 }}
              initial={{ scale:0.3, y:100, opacity:0 }}
              animate={{ scale:1, y:0, opacity:1 }}
              exit={{ scale:0.1, y:-200, opacity:0, rotate:20 }}
              transition={{
                enter: { type:"spring", stiffness:140, damping:14, delay:0.2 },
                exit:  { duration:0.5, ease:[0.4,0,0.6,1] },
              }}
            >
              {phase === "gift" && (
                <>
                  <motion.h1 style={{
                    fontFamily:"'Fredoka One', cursive",
                    fontSize:"clamp(24px,8vw,38px)",
                    color:"#FF5A9E",
                    textAlign:"center",
                    textShadow:"3px 3px 0 #FFB3D9",
                    margin:"0 0 16px",
                    animation:"titleBounce 2.5s ease-in-out infinite",
                  }}
                    initial={{ y:-30, opacity:0 }}
                    animate={{ y:0, opacity:1 }}
                    transition={{ delay:0.4 }}
                  >
                    🎉 Your Gift Has Arrived!
                  </motion.h1>
                  <motion.p style={{
                    textAlign:"center",
                    fontFamily:"'Nunito', sans-serif",
                    fontSize:"clamp(12px,3.5vw,15px)",
                    color:"rgba(180,60,120,0.7)",
                    letterSpacing:"0.15em",
                    margin:"0 0 20px",
                    textTransform:"uppercase",
                    fontWeight:700,
                  }}
                    animate={{ opacity:[0.5,1,0.5] }}
                    transition={{ duration:2, repeat:Infinity }}
                    initial={{ opacity:0, y:10 }}
                  >
                    ✦ a surprise made with love ✦
                  </motion.p>
                </>
              )}
              <GiftBox onClick={handleGiftClick} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── REVEAL + SPORTS PHASE ── */}
        <AnimatePresence>
          {(phase === "reveal" || phase === "sports") && (
            <motion.div
              key="sportsarea"
              style={{ position:"relative", zIndex:15, width:"100%", maxWidth:480,
                display:"flex", flexDirection:"column", alignItems:"center", gap:"clamp(10px,3vw,16px)" }}
              initial={{ opacity:0, scale:0.5 }}
              animate={{ opacity:1, scale:1 }}
              transition={{ type:"spring", stiffness:180, damping:16 }}
            >

              {/* Activity Badge */}
              <div style={{ width:"100%", display:"flex", justifyContent:"center", minHeight:48, alignItems:"center" }}>
                {activeSport
                  ? <ActivityBadge sport={activeSport} />
                  : (
                    <motion.div
                      style={{
                        fontFamily:"'Fredoka One', cursive",
                        fontSize:"clamp(14px,4vw,18px)",
                        color:"#C77DFF",
                        background:"rgba(199,125,255,0.1)",
                        borderRadius:"40px",
                        padding:"8px 20px",
                        border:"2px dashed rgba(199,125,255,0.4)",
                      }}
                      animate={{ opacity:[0.7,1,0.7] }}
                      transition={{ duration:2, repeat:Infinity }}
                    >
                      🏆 Choose a sport below!
                    </motion.div>
                  )
                }
              </div>

              {/* Avatar + Sport Prop container */}
              <motion.div
                style={{ position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}
                initial={{ y:60, opacity:0 }}
                animate={{ y:0, opacity:1 }}
                transition={{ type:"spring", stiffness:200, damping:16, delay:0.2 }}
              >
                {/* glow ring around avatar */}
                <div style={{
                  position:"absolute", top:"50%", left:"50%",
                  transform:"translate(-50%,-50%)",
                  width:200, height:200, borderRadius:"50%",
                  background:`radial-gradient(circle, ${activeSport ? activeSport.color + "33" : "rgba(255,126,179,0.22)"} 0%, transparent 70%)`,
                  filter:"blur(20px)",
                  transition:"background 0.5s",
                  pointerEvents:"none",
                }} />

                {/* spinning dashed halo */}
                <motion.div style={{
                  position:"absolute", top:"50%", left:"50%",
                  width:185, height:185, borderRadius:"50%",
                  border:"2px dashed rgba(255,209,102,0.4)",
                  transform:"translate(-50%,-50%)",
                  pointerEvents:"none",
                }}
                  animate={{ rotate:360 }}
                  transition={{ duration:8, repeat:Infinity, ease:"linear" }}
                />

                {/* Avatar */}
                <Avatar mood={avatarMood} size={165} />

                {/* Sport Prop (animated) */}
                <AnimatePresence mode="wait">
                  {activeSport && (
                    <motion.div key={activeSport.id}
                      initial={{ scale:0, opacity:0 }}
                      animate={{ scale:1, opacity:1 }}
                      exit={{ scale:0, opacity:0 }}
                      transition={{ type:"spring", stiffness:320, damping:16 }}
                      style={{ position:"absolute", inset:0, pointerEvents:"none" }}
                    >
                      {SPORT_PROPS[activeSport.id]}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* ── SPORT BUTTONS GRID ── */}
              <AnimatePresence>
                {showButtons && (
                  <motion.div
                    style={{ width:"100%", zIndex:20 }}
                    initial={{ y:50, opacity:0 }}
                    animate={{ y:0, opacity:1 }}
                    transition={{ type:"spring", stiffness:180, damping:18, delay:0.1 }}
                  >
                    {/* glass card */}
                    <div style={{
                      background:"rgba(255,255,255,0.55)",
                      backdropFilter:"blur(16px)",
                      WebkitBackdropFilter:"blur(16px)",
                      borderRadius:"24px",
                      border:"1.5px solid rgba(255,255,255,0.8)",
                      padding:"clamp(12px,3vw,18px)",
                      boxShadow:"0 8px 40px rgba(200,100,160,0.15), inset 0 1px 0 rgba(255,255,255,0.9)",
                    }}>
                      <p style={{
                        fontFamily:"'Fredoka One', cursive",
                        fontSize:"clamp(13px,3.5vw,15px)",
                        color:"#FF5A9E",
                        textAlign:"center",
                        margin:"0 0 12px",
                        letterSpacing:"0.06em",
                      }}>
                        🏅 Her Favourite Sports
                      </p>

                      <div style={{
                        display:"grid",
                        gridTemplateColumns:"repeat(3, 1fr)",
                        gap:"clamp(6px,2vw,10px)",
                      }}>
                        {SPORTS.map((sport, i) => (
                          <motion.div key={sport.id}
                            initial={{ scale:0, opacity:0 }}
                            animate={{ scale:1, opacity:1 }}
                            transition={{ type:"spring", stiffness:300, damping:16, delay:i*0.06 }}
                          >
                            <SportButton
                              sport={sport}
                              active={activeSport?.id === sport.id}
                              onClick={handleSportClick}
                            />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── MESSAGE CARD ── */}
              <AnimatePresence>
                {showButtons && (
                  <motion.div
                    style={{ width:"100%", zIndex:10 }}
                    initial={{ opacity:0, y:20 }}
                    animate={{ opacity:1, y:0 }}
                    transition={{ delay:0.8 }}
                  >
                    <div style={{
                      background:"linear-gradient(135deg, rgba(255,126,179,0.15), rgba(167,139,250,0.12), rgba(255,209,102,0.12))",
                      border:"1.5px solid rgba(255,126,179,0.3)",
                      borderRadius:"20px",
                      padding:"clamp(14px,4vw,20px) clamp(16px,4vw,24px)",
                      backdropFilter:"blur(10px)",
                      textAlign:"center",
                    }}>
                      <p style={{
                        fontFamily:"'Baloo 2', cursive",
                        fontWeight:700,
                        fontSize:"clamp(13px,3.8vw,16px)",
                        color:"#3D1A35",
                        margin:0,
                        lineHeight:1.6,
                        letterSpacing:"0.01em",
                      }}>
                        This avatar is YOU, babyyyy! 🌟<br/>
                        <span style={{ fontWeight:400, fontSize:"0.9em", color:"rgba(100,40,80,0.75)" }}>
                          He plays every sport you love — tap one and watch her go! 💪✨
                        </span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── REPLAY BUTTON ── */}
              <AnimatePresence>
                {showButtons && onReplay && (
                  <motion.button
                    onClick={onReplay}
                    style={{
                      fontFamily:"'Fredoka One', cursive",
                      fontSize:"clamp(14px,4vw,17px)",
                      color:"white",
                      background:"linear-gradient(135deg, #FF7EB3 0%, #C77DFF 100%)",
                      border:"none", borderRadius:"50px",
                      padding:"12px 32px",
                      cursor:"pointer",
                      boxShadow:"0 6px 0 #9B49CC, 0 10px 28px rgba(199,125,255,0.4)",
                      letterSpacing:"0.05em",
                      zIndex:20,
                    }}
                    initial={{ opacity:0, scale:0.8 }}
                    animate={{ opacity:1, scale:1 }}
                    transition={{ delay:1.2, type:"spring", stiffness:200 }}
                    whileHover={{ scale:1.07, y:-3 }}
                    whileTap={{ scale:0.94, y:3 }}
                  >
                    🔁 Replay Experience
                  </motion.button>
                )}
              </AnimatePresence>

            </motion.div>
          )}
        </AnimatePresence>

        {/* ── CONFETTI ── */}
        <ConfettiExplosion active={confetti} />
      </div>
    </>
  );
}