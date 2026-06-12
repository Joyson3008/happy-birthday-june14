// CakeScene.jsx — Joyful Birthday Cake Cutting Experience
// Pastel-maximalist, toylike, warm & playful
// One tap/click = knife slices a piece, confetti explosion, birthday music via Tone.js

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Tone from "tone";

// ─── BIRTHDAY SONG ────────────────────────────────────────────────────────────
async function playBirthdaySong() {
  await Tone.start();
  const synth = new Tone.PolySynth(Tone.Synth, {
    oscillator: { type: "triangle" },
    envelope: { attack: 0.02, decay: 0.1, sustain: 0.6, release: 0.6 },
    volume: -6,
  }).toDestination();

  const reverb = new Tone.Reverb({ decay: 2, wet: 0.3 }).toDestination();
  synth.connect(reverb);

  // Happy Birthday melody — notes + durations
  const notes = [
    ["C4","8n"],["C4","8n"],["D4","4n"],["C4","4n"],["F4","4n"],["E4","2n"],
    ["C4","8n"],["C4","8n"],["D4","4n"],["C4","4n"],["G4","4n"],["F4","2n"],
    ["C4","8n"],["C4","8n"],["C5","4n"],["A4","4n"],["F4","4n"],["E4","4n"],["D4","2n"],
    ["Bb4","8n"],["Bb4","8n"],["A4","4n"],["F4","4n"],["G4","4n"],["F4","2n"],
  ];

  const now = Tone.now() + 0.1;
  let t = now;
  notes.forEach(([note, dur]) => {
    const secs = Tone.Time(dur).toSeconds();
    synth.triggerAttackRelease(note, dur, t);
    t += secs * 1.05;
  });

  // Sparkle bells layer
  const bell = new Tone.Synth({
    oscillator: { type: "sine" },
    envelope: { attack: 0.001, decay: 0.4, sustain: 0, release: 0.2 },
    volume: -14,
  }).toDestination();

  [0.3, 1.1, 2.0, 2.8, 3.9, 4.7, 5.6].forEach((offset) => {
    const bellNotes = ["C5","E5","G5","C6","E6"];
    bell.triggerAttackRelease(
      bellNotes[Math.floor(Math.random() * bellNotes.length)],
      "16n",
      now + offset
    );
  });
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@300;400;600;700&display=swap');

  :root {
    --pink:   #FF7EB3;
    --yellow: #FFD166;
    --mint:   #06D6A0;
    --coral:  #FF6B6B;
    --lavender: #C77DFF;
    --sky:    #4CC9F0;
    --cream:  #FFF8F0;
    --bg1:    #FF9EBB;
    --bg2:    #FFCF77;
    --bg3:    #A8EDEA;
  }

  .cake-scene {
    position: relative;
    width: 100%;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: linear-gradient(160deg, #FFE5F0 0%, #FFF5D6 40%, #D9F7F5 100%);
    font-family: 'Nunito', sans-serif;
  }

  /* polka-dot BG */
  .cake-scene::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle, rgba(255,126,179,0.18) 3px, transparent 3px),
      radial-gradient(circle, rgba(255,209,102,0.15) 2px, transparent 2px);
    background-size: 42px 42px, 28px 28px;
    background-position: 0 0, 21px 14px;
    pointer-events: none;
  }

  @keyframes wiggle {
    0%,100% { transform: rotate(-2deg) scale(1); }
    25%      { transform: rotate(2.5deg) scale(1.02); }
    50%      { transform: rotate(-1.5deg) scale(0.99); }
    75%      { transform: rotate(2deg) scale(1.01); }
  }

  @keyframes candleFlicker {
    0%,100% { transform: scaleX(1) scaleY(1) rotate(0deg); }
    20%     { transform: scaleX(0.85) scaleY(1.1) rotate(-3deg); }
    40%     { transform: scaleX(1.1) scaleY(0.9) rotate(2deg); }
    60%     { transform: scaleX(0.9) scaleY(1.08) rotate(-1deg); }
    80%     { transform: scaleX(1.05) scaleY(0.95) rotate(1.5deg); }
  }

  @keyframes floatBounce {
    0%,100% { transform: translateY(0); }
    50%     { transform: translateY(-12px); }
  }

  @keyframes popIn {
    0%  { transform: scale(0) rotate(-10deg); opacity:0; }
    70% { transform: scale(1.15) rotate(3deg); }
    100%{ transform: scale(1) rotate(0deg); opacity:1; }
  }

  @keyframes confettiFall {
    0%   { transform: translateY(-20px) rotate(0deg); opacity:1; }
    100% { transform: translateY(110vh) rotate(720deg); opacity:0; }
  }

  @keyframes starSpin {
    from { transform: rotate(0deg) scale(1); }
    50%  { transform: rotate(180deg) scale(1.3); }
    to   { transform: rotate(360deg) scale(1); }
  }

  @keyframes titleBounce {
    0%,100% { transform: translateY(0) rotate(-1deg); }
    50%     { transform: translateY(-8px) rotate(1deg); }
  }

  @keyframes knifeDrop {
    0%   { transform: translateX(-50%) translateY(-60px) rotate(-30deg); opacity:0; }
    60%  { transform: translateX(-50%) translateY(8px) rotate(2deg); opacity:1; }
    80%  { transform: translateX(-50%) translateY(-6px) rotate(-1deg); opacity:1; }
    100% { transform: translateX(-50%) translateY(0) rotate(0deg); opacity:1; }
  }

  @keyframes sliceSlide {
    0%   { transform: translateX(0) translateY(0) rotate(0deg); opacity:1; }
    100% { transform: translateX(55px) translateY(14px) rotate(14deg); opacity:0.9; }
  }

  @keyframes noteFloat {
    0%   { transform: translateY(0) rotate(-5deg); opacity:0; }
    20%  { opacity: 1; }
    100% { transform: translateY(-80px) rotate(10deg); opacity: 0; }
  }

  .confetti-piece {
    position: fixed;
    pointer-events: none;
    z-index: 99;
    border-radius: 2px;
    animation: confettiFall var(--dur) var(--delay) ease-in forwards;
  }

  .music-note {
    position: absolute;
    font-size: 22px;
    pointer-events: none;
    z-index: 30;
    animation: noteFloat var(--dur) var(--delay) ease-out forwards;
  }
`;

// ─── CONFETTI ─────────────────────────────────────────────────────────────────
const COLORS = ["#FF7EB3","#FFD166","#06D6A0","#FF6B6B","#C77DFF","#4CC9F0","#FF9F43","#A8FF78"];

function ConfettiExplosion({ active }) {
  if (!active) return null;
  const pieces = Array.from({ length: 120 }, (_, i) => ({
    id: i,
    x: 30 + Math.random() * 40, // % across screen
    color: COLORS[i % COLORS.length],
    w: 6 + Math.random() * 10,
    h: 4 + Math.random() * 8,
    dur: `${1.8 + Math.random() * 1.4}s`,
    delay: `${Math.random() * 0.6}s`,
    shape: Math.random() > 0.4 ? "rect" : "circle",
  }));

  return (
    <>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.x}%`,
            top: "-10px",
            width: p.shape === "circle" ? p.w : p.w,
            height: p.shape === "circle" ? p.w : p.h,
            borderRadius: p.shape === "circle" ? "50%" : "2px",
            background: p.color,
            "--dur": p.dur,
            "--delay": p.delay,
            boxShadow: `0 0 4px ${p.color}80`,
          }}
        />
      ))}
    </>
  );
}

// ─── MUSIC NOTES ─────────────────────────────────────────────────────────────
function MusicNotes({ active }) {
  if (!active) return null;
  const notes = ["♪","♫","♩","♬","♭","♮"];
  const items = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    note: notes[i % notes.length],
    x: 5 + Math.random() * 90,
    color: COLORS[i % COLORS.length],
    dur: `${1.5 + Math.random() * 1.5}s`,
    delay: `${i * 0.18}s`,
    size: 18 + Math.random() * 14,
  }));

  return (
    <>
      {items.map((n) => (
        <div
          key={n.id}
          className="music-note"
          style={{
            left: `${n.x}%`,
            bottom: "25%",
            color: n.color,
            fontSize: n.size,
            "--dur": n.dur,
            "--delay": n.delay,
            filter: `drop-shadow(0 0 6px ${n.color})`,
          }}
        >
          {n.note}
        </div>
      ))}
    </>
  );
}

// ─── CANDLE FLAMES ────────────────────────────────────────────────────────────
function CandleFlame({ x, color }) {
  return (
    <g>
      {/* candle stick */}
      <rect x={x - 4} y={0} width={8} height={18} rx={3}
        fill={color} />
      <rect x={x - 4} y={0} width={4} height={18} rx={3}
        fill="rgba(255,255,255,0.25)" />
      {/* wick */}
      <line x1={x} y1={0} x2={x} y2={-4} stroke="#333" strokeWidth="1.5" strokeLinecap="round" />
      {/* flame */}
      <g style={{
        transformOrigin: `${x}px -4px`,
        animation: `candleFlicker ${0.8 + Math.random() * 0.4}s ease-in-out infinite`,
      }}>
        {/* outer flame */}
        <ellipse cx={x} cy={-12} rx={6} ry={10}
          fill="#FF9500" opacity="0.9" />
        {/* mid flame */}
        <ellipse cx={x} cy={-14} rx={4} ry={7}
          fill="#FFD700" opacity="0.95" />
        {/* core */}
        <ellipse cx={x} cy={-16} rx={2} ry={4}
          fill="#FFFFFF" opacity="0.9" />
      </g>
    </g>
  );
}

// ─── CAKE SVG (whole) ────────────────────────────────────────────────────────
function WholeCake() {
  const candleColors = ["#FF7EB3","#C77DFF","#4CC9F0","#FFD166","#06D6A0"];
  const candleX =     [82,       108,       140,       172,       198];

  return (
    <svg width="280" height="280" viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5E0" />
          <stop offset="100%" stopColor="#EED9C4" />
        </linearGradient>
        <linearGradient id="tier1side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7EB3" />
          <stop offset="100%" stopColor="#E05590" />
        </linearGradient>
        <linearGradient id="tier2side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFCA66" />
          <stop offset="100%" stopColor="#F5A623" />
        </linearGradient>
        <linearGradient id="cream" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFF0F5" />
        </linearGradient>
        <filter id="softDrop">
          <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="rgba(220,120,160,0.28)" />
        </filter>
        <filter id="candleGlow">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* plate shadow */}
      <ellipse cx="140" cy="268" rx="105" ry="10" fill="rgba(200,120,160,0.2)" />

      {/* PLATE */}
      <ellipse cx="140" cy="258" rx="112" ry="13" fill="url(#plate)" />
      <ellipse cx="140" cy="257" rx="100" ry="9" fill="rgba(255,255,255,0.5)" />
      <ellipse cx="120" cy="255" rx="30" ry="4" fill="rgba(255,255,255,0.4)" />

      {/* ── BOTTOM TIER ── */}
      {/* body */}
      <rect x="20" y="168" width="240" height="88" rx="20" fill="url(#tier1side)" filter="url(#softDrop)" />
      {/* shine */}
      <rect x="20" y="168" width="28" height="88" rx="14" fill="rgba(255,255,255,0.12)" />
      {/* stripe pattern */}
      {[0,1,2,3,4].map(i => (
        <rect key={i} x="20" y={168 + i*17.6} width="240" height="8.8"
          fill="rgba(255,255,255,0.05)" />
      ))}
      {/* frosting top */}
      <rect x="20" y="168" width="240" height="24" rx="12" fill="url(#cream)" />
      {/* frosting wavy drips */}
      {[38,62,87,112,138,163,188,212,237].map((x,i) => (
        <ellipse key={i} cx={x} cy={187 + (i%3)*3} rx={10} ry={8}
          fill="white" opacity="0.85" />
      ))}
      {/* strawberries */}
      {[50,108,168,228].map((x,i) => (
        <g key={i}>
          <ellipse cx={x} cy={204} rx={9} ry={10} fill="#FF4757" />
          <ellipse cx={x-2} cy={201} rx={3} ry={3.5} fill="rgba(255,255,255,0.3)" />
          <path d={`M${x-3} 194 Q${x} 188 ${x+3} 194`} stroke="#2ECC71" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <line x1={x} y1="194" x2={x} y2="189" stroke="#2ECC71" strokeWidth="2" strokeLinecap="round" />
          {/* seeds */}
          {[[-3,2],[1,-1],[3,3],[-2,5],[2,6]].map(([dx,dy],j) => (
            <ellipse key={j} cx={x+dx} cy={204+dy} rx={0.9} ry={0.9} fill="#FFD700" opacity="0.7" />
          ))}
        </g>
      ))}
      {/* sprinkles */}
      {[[45,228,"#C77DFF",30],[80,235,"#4CC9F0",-15],[115,225,"#FFD166",45],[155,232,"#FF7EB3",10],[195,226,"#06D6A0",-30],[235,230,"#FF9F43",20]].map(([x,y,c,r],i) => (
        <rect key={i} x={x-5} y={y-1.5} width={10} height={3} rx={1.5}
          fill={c} transform={`rotate(${r} ${x} ${y})`} />
      ))}

      {/* ── TOP TIER ── */}
      <rect x="60" y="94" width="160" height="80" rx="18" fill="url(#tier2side)" filter="url(#softDrop)" />
      <rect x="60" y="94" width="22" height="80" rx="12" fill="rgba(255,255,255,0.12)" />
      {[0,1,2,3].map(i => (
        <rect key={i} x="60" y={94 + i*20} width="160" height="10"
          fill="rgba(255,255,255,0.05)" />
      ))}
      {/* frosting */}
      <rect x="60" y="94" width="160" height="20" rx="10" fill="url(#cream)" />
      {[72,93,115,138,160,182,204].map((x,i) => (
        <ellipse key={i} cx={x} cy={109 + (i%2)*3} rx={8} ry={6} fill="white" opacity="0.85" />
      ))}
      {/* blueberries */}
      {[88,140,192].map((x,i) => (
        <g key={i}>
          <circle cx={x} cy={128} r={7} fill="#7E57C2" />
          <circle cx={x-2} cy={125} r={2.5} fill="rgba(255,255,255,0.3)" />
          <circle cx={x} cy={122} r={2} fill="#5C35B5" />
        </g>
      ))}
      {/* stars */}
      {[75,140,205].map((x,i) => (
        <text key={i} x={x} y={158} fontSize="16" textAnchor="middle" fill="#FFF"
          style={{ filter: "drop-shadow(0 0 5px #FFD166)" }}>★</text>
      ))}
      {/* "Happy Birthday" banner */}
      <rect x="72" y="62" width="136" height="22" rx="11" fill="#FF7EB3" />
      <rect x="72" y="62" width="60" height="22" rx="11" fill="rgba(255,255,255,0.12)" />
      <text x="140" y="77.5" fontSize="10.5" textAnchor="middle" fill="#FFF"
        fontFamily="'Fredoka One', cursive" letterSpacing="0.8">Happy Birthday!</text>
      {/* banner stars */}
      <text x="80" y="77" fontSize="10" fill="#FFD166">✦</text>
      <text x="196" y="77" fontSize="10" fill="#FFD166">✦</text>

      {/* ── CANDLES ── */}
      <g filter="url(#candleGlow)" style={{ transform: "translateY(94px)" }}>
        {candleX.map((x, i) => (
          <CandleFlame key={i} x={x} color={candleColors[i]} />
        ))}
      </g>

      {/* plate highlight */}
      <ellipse cx="110" cy="254" rx="35" ry="5" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

// ─── CAKE WITH SLICE TAKEN ────────────────────────────────────────────────────
function CakeWithSlice() {
  // The cake minus one triangular wedge on the front-right
  return (
    <svg width="280" height="280" viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="plate2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5E0" />
          <stop offset="100%" stopColor="#EED9C4" />
        </linearGradient>
        <linearGradient id="t1s2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7EB3" />
          <stop offset="100%" stopColor="#E05590" />
        </linearGradient>
        <linearGradient id="t2s2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFCA66" />
          <stop offset="100%" stopColor="#F5A623" />
        </linearGradient>
        <linearGradient id="creamInside" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF0F5" />
          <stop offset="50%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFF0D0" />
        </linearGradient>
        <linearGradient id="sponge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFDBAA" />
          <stop offset="50%" stopColor="#FFE8C0" />
          <stop offset="100%" stopColor="#FFCA88" />
        </linearGradient>
        <clipPath id="bottom-clip">
          {/* rectangle minus the slice wedge */}
          <polygon points="20,168 20,256 260,256 260,168 215,168 140,200 65,168" />
        </clipPath>
        <clipPath id="top-clip">
          <polygon points="60,94 60,174 220,174 220,94 195,94 140,120 85,94" />
        </clipPath>
        <filter id="softDrop2">
          <feDropShadow dx="0" dy="5" stdDeviation="8" floodColor="rgba(220,120,160,0.28)" />
        </filter>
      </defs>

      {/* plate shadow */}
      <ellipse cx="140" cy="268" rx="105" ry="10" fill="rgba(200,120,160,0.2)" />
      <ellipse cx="140" cy="258" rx="112" ry="13" fill="url(#plate2)" />
      <ellipse cx="140" cy="257" rx="100" ry="9" fill="rgba(255,255,255,0.5)" />

      {/* ── BOTTOM TIER (clipped) ── */}
      <g clipPath="url(#bottom-clip)">
        <rect x="20" y="168" width="240" height="88" rx="20" fill="url(#t1s2)" filter="url(#softDrop2)" />
        <rect x="20" y="168" width="28" height="88" rx="14" fill="rgba(255,255,255,0.12)" />
        {[0,1,2,3,4].map(i => (
          <rect key={i} x="20" y={168 + i*17.6} width="240" height="8.8" fill="rgba(255,255,255,0.05)" />
        ))}
        {/* frosting */}
        <rect x="20" y="168" width="240" height="24" rx="12" fill="#FFF0F8" />
        {[38,62,87,112,138,163,188,212,237].map((x,i) => (
          <ellipse key={i} cx={x} cy={187 + (i%3)*3} rx={10} ry={8} fill="white" opacity="0.85" />
        ))}
        {[50,108,168,228].map((x,i) => (
          <g key={i}>
            <ellipse cx={x} cy={204} rx={9} ry={10} fill="#FF4757" />
            <ellipse cx={x-2} cy={201} rx={3} ry={3.5} fill="rgba(255,255,255,0.3)" />
            <path d={`M${x-3} 194 Q${x} 188 ${x+3} 194`} stroke="#2ECC71" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {[[-3,2],[1,-1],[3,3],[-2,5],[2,6]].map(([dx,dy],j) => (
              <ellipse key={j} cx={x+dx} cy={204+dy} rx={0.9} ry={0.9} fill="#FFD700" opacity="0.7" />
            ))}
          </g>
        ))}
        {[[45,228,"#C77DFF",30],[80,235,"#4CC9F0",-15],[115,225,"#FFD166",45],[155,232,"#FF7EB3",10],[195,226,"#06D6A0",-30],[235,230,"#FF9F43",20]].map(([x,y,c,r],i) => (
          <rect key={i} x={x-5} y={y-1.5} width={10} height={3} rx={1.5}
            fill={c} transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </g>

      {/* SLICE CUT FACE — exposed interior bottom tier */}
      {/* Left cut face */}
      <polygon points="65,168 140,200 140,256 65,256"
        fill="url(#sponge)" opacity="0.95" />
      {/* cream layer inside */}
      <line x1="65" y1="196" x2="140" y2="214" stroke="#FFF0F8" strokeWidth="7" opacity="0.8" />
      <line x1="65" y1="210" x2="140" y2="222" stroke="#FF7EB3" strokeWidth="4" opacity="0.6" />
      {/* Right cut face */}
      <polygon points="215,168 140,200 140,256 215,256"
        fill="url(#sponge)" opacity="0.88" />
      <line x1="215" y1="196" x2="140" y2="214" stroke="#FFF0F8" strokeWidth="7" opacity="0.8" />
      <line x1="215" y1="210" x2="140" y2="222" stroke="#FF7EB3" strokeWidth="4" opacity="0.55" />

      {/* ── TOP TIER (clipped) ── */}
      <g clipPath="url(#top-clip)">
        <rect x="60" y="94" width="160" height="80" rx="18" fill="url(#t2s2)" filter="url(#softDrop2)" />
        <rect x="60" y="94" width="22" height="80" rx="12" fill="rgba(255,255,255,0.12)" />
        {[0,1,2,3].map(i => (
          <rect key={i} x="60" y={94 + i*20} width="160" height="10" fill="rgba(255,255,255,0.05)" />
        ))}
        <rect x="60" y="94" width="160" height="20" rx="10" fill="#FFF5E0" />
        {[72,93,115,138,160,182,204].map((x,i) => (
          <ellipse key={i} cx={x} cy={109 + (i%2)*3} rx={8} ry={6} fill="white" opacity="0.85" />
        ))}
        {[88,140,192].map((x,i) => (
          <g key={i}>
            <circle cx={x} cy={128} r={7} fill="#7E57C2" />
            <circle cx={x-2} cy={125} r={2.5} fill="rgba(255,255,255,0.3)" />
          </g>
        ))}
        {[75,140,205].map((x,i) => (
          <text key={i} x={x} y={158} fontSize="16" textAnchor="middle" fill="#FFF"
            style={{ filter: "drop-shadow(0 0 5px #FFD166)" }}>★</text>
        ))}
      </g>

      {/* top tier cut faces */}
      <polygon points="85,94 140,120 140,174 85,174"
        fill="url(#sponge)" opacity="0.92" />
      <line x1="85" y1="114" x2="140" y2="132" stroke="#FFF5E0" strokeWidth="6" opacity="0.8" />
      <line x1="85" y1="126" x2="140" y2="138" stroke="#FFCA66" strokeWidth="4" opacity="0.6" />
      <polygon points="195,94 140,120 140,174 195,174"
        fill="url(#sponge)" opacity="0.85" />
      <line x1="195" y1="114" x2="140" y2="132" stroke="#FFF5E0" strokeWidth="6" opacity="0.8" />

      {/* banner */}
      <rect x="72" y="62" width="136" height="22" rx="11" fill="#FF7EB3" />
      <rect x="72" y="62" width="60" height="22" rx="11" fill="rgba(255,255,255,0.12)" />
      <text x="140" y="77.5" fontSize="10.5" textAnchor="middle" fill="#FFF"
        fontFamily="'Fredoka One', cursive" letterSpacing="0.8">Happy Birthday!</text>
      <text x="80" y="77" fontSize="10" fill="#FFD166">✦</text>
      <text x="196" y="77" fontSize="10" fill="#FFD166">✦</text>

      {/* candles - only on remaining portion */}
      <g style={{ transform: "translateY(94px)" }}>
        {[82,108].map((x,i) => (
          <CandleFlame key={i} x={x} color={["#FF7EB3","#C77DFF"][i]} />
        ))}
        {[172,198].map((x,i) => (
          <CandleFlame key={i+2} x={x} color={["#FFD166","#06D6A0"][i]} />
        ))}
      </g>

      <ellipse cx="110" cy="254" rx="35" ry="5" fill="rgba(255,255,255,0.35)" />
    </svg>
  );
}

// ─── SLICE PIECE ─────────────────────────────────────────────────────────────
function SlicePiece({ animate }) {
  return (
    <motion.div
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none", zIndex: 20 }}
      initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
      animate={animate ? { x: 80, y: 30, rotate: 18, opacity: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 0.8, 0.36, 1] }}
    >
      <svg width="280" height="280" viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sp1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF7EB3" />
            <stop offset="100%" stopColor="#E05590" />
          </linearGradient>
          <linearGradient id="sp2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFCA66" />
            <stop offset="100%" stopColor="#F5A623" />
          </linearGradient>
          <linearGradient id="spSponge" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#FFDBAA" />
            <stop offset="100%" stopColor="#FFE8C0" />
          </linearGradient>
        </defs>
        {/* Bottom tier slice */}
        <polygon points="65,168 215,168 140,200 140,256 65,256"
          fill="url(#sp1)" />
        <polygon points="65,168 215,168 140,200 140,256 65,256"
          fill="rgba(255,255,255,0.1)" />
        {/* frosting on top */}
        <polygon points="65,168 215,168 140,184" fill="white" opacity="0.85" />
        {/* sponge face */}
        <polygon points="65,168 140,200 140,256 65,256" fill="url(#spSponge)" opacity="0.7" />
        <line x1="65" y1="196" x2="140" y2="214" stroke="white" strokeWidth="6" opacity="0.7" />
        <line x1="65" y1="210" x2="140" y2="222" stroke="#FF7EB3" strokeWidth="3.5" opacity="0.6" />

        {/* Top tier slice */}
        <polygon points="85,94 195,94 140,120 140,174 85,174"
          fill="url(#sp2)" />
        <polygon points="85,94 195,94 140,104" fill="white" opacity="0.85" />
        <polygon points="85,94 140,120 140,174 85,174" fill="url(#spSponge)" opacity="0.7" />
        <line x1="85" y1="114" x2="140" y2="130" stroke="white" strokeWidth="5" opacity="0.7" />

        {/* one strawberry on the slice */}
        <ellipse cx="110" cy="204" rx={9} ry={10} fill="#FF4757" />
        <ellipse cx="108" cy="201" rx={3} ry={3.5} fill="rgba(255,255,255,0.3)" />
        <path d="M107 194 Q110 188 113 194" stroke="#2ECC71" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* one candle on slice */}
        <g style={{ transform: "translateY(94px)" }}>
          <CandleFlame x={140} color="#4CC9F0" />
        </g>
      </svg>
    </motion.div>
  );
}

// ─── KNIFE ───────────────────────────────────────────────────────────────────
function Knife({ phase }) {
  // phases: idle | cutting | done
  const variants = {
    idle: { y: -80, rotate: -25, opacity: 0, x: "-50%" },
    cutting: { y: 20, rotate: 5, opacity: 1, x: "-50%",
      transition: { type: "spring", stiffness: 300, damping: 18 }},
    done: { y: -120, rotate: -15, opacity: 0, x: "-50%",
      transition: { duration: 0.4, ease: "easeIn" }},
  };

  return (
    <motion.div
      style={{ position: "absolute", top: "38%", left: "50%", zIndex: 30, pointerEvents: "none" }}
      initial="idle"
      animate={phase}
      variants={variants}
    >
      <svg width="36" height="120" viewBox="0 0 36 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="blade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E8E8E8" />
            <stop offset="40%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#D0D0D0" />
            <stop offset="100%" stopColor="#A0A0A0" />
          </linearGradient>
          <linearGradient id="handle" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="50%" stopColor="#A0522D" />
            <stop offset="100%" stopColor="#6B3410" />
          </linearGradient>
        </defs>
        {/* blade */}
        <path d="M18 8 L28 80 L18 84 L8 80 Z" fill="url(#blade)" />
        {/* blade edge shine */}
        <path d="M18 8 L26 76" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" />
        {/* bolster */}
        <rect x="10" y="76" width="16" height="8" rx="2" fill="#888" />
        {/* handle */}
        <rect x="11" y="84" width="14" height="32" rx="5" fill="url(#handle)" />
        <rect x="11" y="84" width="6" height="32" rx="4" fill="rgba(255,255,255,0.1)" />
        {/* rivets */}
        {[92,100,108].map((y,i) => (
          <circle key={i} cx="18" cy={y} r="2" fill="#666" />
        ))}
      </svg>
    </motion.div>
  );
}

// ─── DECORATIVE STARS ─────────────────────────────────────────────────────────
function DecoStars() {
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden" }}>
      {[...Array(8)].map((_,i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${10 + (i*12) % 80}%`,
          top: `${8 + (i*17) % 75}%`,
          fontSize: `${16 + (i%3)*8}px`,
          animation: `starSpin ${3 + i*0.7}s ${i*0.4}s linear infinite`,
          opacity: 0.35 + (i%3)*0.1,
          color: COLORS[i % COLORS.length],
          filter: `drop-shadow(0 0 4px ${COLORS[i % COLORS.length]})`,
        }}>
          {["★","✦","✿","◆","●","✸","❋","✺"][i]}
        </div>
      ))}
    </div>
  );
}

// ─── CELEBRATION BURST ────────────────────────────────────────────────────────
function CelebrationText() {
  const words = ["YAY!","🎉","WOW!","🥳","YUMMY!","✨"];
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden", zIndex:25 }}>
      {words.map((w,i) => (
        <motion.div key={i} style={{
          position:"absolute",
          left:`${12 + (i%3)*35}%`,
          top:`${15 + Math.floor(i/3)*45}%`,
          fontFamily:"'Fredoka One', cursive",
          fontSize: `clamp(18px, 5vw, 26px)`,
          color: COLORS[i % COLORS.length],
          filter: `drop-shadow(0 0 8px ${COLORS[i % COLORS.length]})`,
          zIndex: 25,
        }}
          initial={{ scale:0, opacity:0, rotate: -20 }}
          animate={{ scale:1, opacity:1, rotate: [-10+i*4] }}
          transition={{ delay: 0.2 + i*0.1, type:"spring", stiffness:400, damping:12 }}
        >
          {w}
        </motion.div>
      ))}
    </div>
  );
}

// ─── MAIN SCENE ──────────────────────────────────────────────────────────────
export default function CakeScene({ onSlice }) {
  const [phase, setPhase] = useState("idle"); // idle | cutting | sliced | celebrating
  const [confetti, setConfetti] = useState(false);
  const [notes, setNotes] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);

  const handleCut = useCallback(async () => {
    if (phase !== "idle") return;
    setPhase("cutting");

    // play music
    if (!musicStarted) {
      setMusicStarted(true);
      try { await playBirthdaySong(); } catch (e) { console.warn("Audio:", e); }
    }

    setTimeout(() => {
      setPhase("sliced");
      setConfetti(true);
      setNotes(true);
      setTimeout(() => setConfetti(false), 200);
      setTimeout(() => setNotes(false), 3000);
      setTimeout(() => {
        setPhase("celebrating");
        if (onSlice) setTimeout(onSlice, 3000);
      }, 600);
    }, 700);
  }, [phase, musicStarted, onSlice]);

  return (
    <>
      <style>{STYLES}</style>
      <div className="cake-scene">
        <DecoStars />

        {/* floating balloons in corners */}
        {["#FF7EB3","#4CC9F0","#FFD166","#06D6A0"].map((c,i) => (
          <motion.div key={i} style={{
            position:"absolute",
            [i<2?"left":"right"]: `${4 + (i%2)*6}%`,
            top:`${5 + (i%2)*8}%`,
            pointerEvents:"none",
            zIndex:5,
          }}
            animate={{ y:[0,-14,0], rotate:[(i%2===0?-5:5),(i%2===0?5:-3),(i%2===0?-5:5)] }}
            transition={{ duration: 3.5 + i*0.4, repeat:Infinity, ease:"easeInOut" }}
          >
            <svg width="44" height="58" viewBox="0 0 44 58">
              <defs>
                <radialGradient id={`bg${i}`} cx="35%" cy="30%" r="65%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.45" />
                  <stop offset="100%" stopColor={c} stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="22" cy="22" rx="20" ry="22" fill={c} />
              <ellipse cx="22" cy="22" rx="20" ry="22" fill={`url(#bg${i})`} />
              <path d="M22 44 Q19 49 22 54 Q25 49 22 44" stroke={c} strokeWidth="2" fill="none" />
              <circle cx="22" cy="44" r="2" fill={c} />
            </svg>
          </motion.div>
        ))}

        {/* ── TITLE ── */}
        <motion.div
          style={{ textAlign:"center", marginBottom:"clamp(12px,4vw,28px)", zIndex:10, position:"relative" }}
          initial={{ y:-50, opacity:0, scale:0.8 }}
          animate={{ y:0, opacity:1, scale:1 }}
          transition={{ delay:0.2, type:"spring", stiffness:200, damping:16 }}
        >
          <h1 style={{
            fontFamily:"'Fredoka One', cursive",
            fontSize:"clamp(32px,9vw,56px)",
            margin:0,
            letterSpacing:"0.04em",
            color:"#FF5A9E",
            textShadow:"3px 3px 0 #FFB3D9, 0 0 30px rgba(255,90,158,0.4)",
            animation:"titleBounce 3s ease-in-out infinite",
          }}>
            🎂 It's Your Day! 🎂
          </h1>
          <motion.p style={{
            fontFamily:"'Nunito', sans-serif",
            fontSize:"clamp(11px,3vw,14px)",
            color:"#FF7EB3",
            letterSpacing:"0.25em",
            margin:"8px 0 0",
            textTransform:"uppercase",
            fontWeight:600,
            opacity:0.85,
          }}
            animate={{ opacity:[0.6,1,0.6] }}
            transition={{ duration:2.5, repeat:Infinity }}
          >
            ✦ a very special celebration ✦
          </motion.p>
        </motion.div>

        {/* ── CAKE STAGE ── */}
        <motion.div
          style={{
            position:"relative",
            zIndex:10,
            userSelect:"none",
            WebkitUserSelect:"none",
            animation: phase === "idle" ? "floatBounce 3s ease-in-out infinite" : "none",
          }}
          initial={{ scale:0, rotate:-8 }}
          animate={{ scale:1, rotate:0 }}
          transition={{ delay:0.5, type:"spring", stiffness:160, damping:14 }}
        >
          {/* glow under */}
          <div style={{
            position:"absolute", bottom:-14, left:"50%",
            transform:"translateX(-50%)",
            width:220, height:28,
            background:"radial-gradient(ellipse, rgba(255,126,179,0.35) 0%, transparent 70%)",
            filter:"blur(10px)",
            borderRadius:"50%",
            pointerEvents:"none",
          }} />

          {/* KNIFE */}
          <Knife phase={
            phase === "idle" ? "idle" :
            phase === "cutting" ? "cutting" : "done"
          } />

          {/* cake states */}
          <AnimatePresence mode="wait">
            {(phase === "idle" || phase === "cutting") && (
              <motion.div key="whole"
                exit={{ opacity:0 }}
                transition={{ duration:0.15 }}
              >
                <WholeCake />
              </motion.div>
            )}
            {(phase === "sliced" || phase === "celebrating") && (
              <motion.div key="sliced"
                initial={{ opacity:0 }}
                animate={{ opacity:1 }}
                transition={{ duration:0.2 }}
                style={{ position:"relative" }}
              >
                <CakeWithSlice />
                <SlicePiece animate={phase === "celebrating"} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── CUT BUTTON / HINT ── */}
        <AnimatePresence>
          {phase === "idle" && (
            <motion.div
              style={{ marginTop:"clamp(18px,5vw,30px)", zIndex:10, textAlign:"center" }}
              initial={{ opacity:0, y:16 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, scale:0.8 }}
              transition={{ delay:1.2 }}
            >
              <motion.button
                onClick={handleCut}
                style={{
                  fontFamily:"'Fredoka One', cursive",
                  fontSize:"clamp(16px,4.5vw,20px)",
                  color:"white",
                  background:"linear-gradient(135deg, #FF7EB3 0%, #FF5A9E 100%)",
                  border:"none",
                  borderRadius:"50px",
                  padding:"14px 36px",
                  cursor:"pointer",
                  boxShadow:"0 6px 0 #D03A7A, 0 10px 30px rgba(255,90,158,0.45)",
                  letterSpacing:"0.05em",
                  display:"flex",
                  alignItems:"center",
                  gap:"10px",
                  position:"relative",
                  overflow:"hidden",
                }}
                whileHover={{ scale:1.06, y:-2, boxShadow:"0 8px 0 #D03A7A, 0 14px 36px rgba(255,90,158,0.5)" }}
                whileTap={{ scale:0.95, y:4, boxShadow:"0 2px 0 #D03A7A" }}
                transition={{ type:"spring", stiffness:400, damping:18 }}
              >
                {/* shine overlay */}
                <div style={{
                  position:"absolute", top:0, left:"-20%", width:"40%", height:"100%",
                  background:"linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)",
                  borderRadius:"50px",
                  pointerEvents:"none",
                }} />
                🔪 Cut the Cake!
              </motion.button>
              <motion.p style={{
                fontFamily:"'Nunito', sans-serif",
                fontSize:"clamp(11px,3vw,13px)",
                color:"rgba(255,90,158,0.65)",
                margin:"10px 0 0",
                letterSpacing:"0.1em",
              }}
                animate={{ opacity:[0.5,0.9,0.5] }}
                transition={{ duration:2, repeat:Infinity }}
              >
                tap to slice & play music 🎵
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── CELEBRATION ── */}
        <AnimatePresence>
          {phase === "celebrating" && (
            <>
              <CelebrationText />
              <MusicNotes active={true} />
              <motion.div
                style={{
                  marginTop:"clamp(16px,5vw,28px)",
                  zIndex:20, textAlign:"center",
                }}
                initial={{ opacity:0, scale:0.7, y:20 }}
                animate={{ opacity:1, scale:1, y:0 }}
                transition={{ delay:0.5, type:"spring", stiffness:260, damping:16 }}
              >
                <div style={{
                  fontFamily:"'Fredoka One', cursive",
                  fontSize:"clamp(18px,5.5vw,26px)",
                  color:"#FF5A9E",
                  background:"rgba(255,255,255,0.82)",
                  backdropFilter:"blur(12px)",
                  border:"3px solid rgba(255,126,179,0.4)",
                  borderRadius:"24px",
                  padding:"16px 30px",
                  boxShadow:"0 8px 32px rgba(255,90,158,0.25), inset 0 2px 0 rgba(255,255,255,0.8)",
                  lineHeight:1.5,
                }}>
                  🍰 Slice is served!<br/>
                  <span style={{
                    fontFamily:"'Nunito', sans-serif",
                    fontWeight:600,
                    fontSize:"0.7em",
                    color:"#FF7EB3",
                    letterSpacing:"0.08em",
                  }}>
                    make a wish & enjoy ✨
                  </span>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* CONFETTI */}
        <ConfettiExplosion active={confetti} />
      </div>
    </>
  );
}