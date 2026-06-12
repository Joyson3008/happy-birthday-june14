// CelebrationEffect.jsx — Varshiny's Birthday Celebration
// Warm sunrise palette · Playful-luxe · 15-second choreographed sequence
// Letters rain · Avatar dances · Name glows · Confetti · Love messages

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import Avatar from "./BoyAvatar";

// ─── PALETTE ──────────────────────────────────────────────────────────────────
const P = {
  rose:    "#FF6B8A",
  peach:   "#FF9E6B",
  gold:    "#FFD166",
  mint:    "#4ECDC4",
  lavBlue: "#A78BFA",
  sky:     "#67E8F9",
  cream:   "#FFF5ED",
  soft:    "#FFE4F0",
};

const CONFETTI = [
  "#FF6B8A","#FFD166","#4ECDC4","#A78BFA","#FF9E6B",
  "#67E8F9","#F9A8D4","#FDE68A","#6EE7B7","#C4B5FD",
];

// ─── STYLES ───────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Quicksand:wght@400;600;700&family=Dancing+Script:wght@700&display=swap');

  .celeb-scene { font-family: 'Quicksand', sans-serif; }

  @keyframes floatY {
    0%,100% { transform: translateY(0px) rotate(var(--r,0deg)); }
    50%      { transform: translateY(-14px) rotate(var(--r,0deg)); }
  }
  @keyframes heartBeat {
    0%,100% { transform: scale(1); }
    14%     { transform: scale(1.3); }
    28%     { transform: scale(1); }
    42%     { transform: scale(1.2); }
    56%     { transform: scale(1); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes letterPop {
    0%   { transform: scale(0) translateY(20px) rotate(-15deg); opacity:0; }
    60%  { transform: scale(1.2) translateY(-4px) rotate(3deg); opacity:1; }
    100% { transform: scale(1) translateY(0) rotate(0deg); opacity:1; }
  }
  @keyframes starTwirl {
    from { transform: rotate(0deg) scale(1); }
    50%  { transform: rotate(180deg) scale(1.4); }
    to   { transform: rotate(360deg) scale(1); }
  }
  @keyframes pulseGlow {
    0%,100% { box-shadow: 0 0 20px rgba(255,107,138,0.4), 0 0 60px rgba(255,107,138,0.15); }
    50%     { box-shadow: 0 0 40px rgba(255,107,138,0.7), 0 0 100px rgba(255,107,138,0.3); }
  }
  @keyframes rainDrop {
    0%   { transform: translateY(-60px) rotate(var(--dr,0deg)); opacity:0; }
    10%  { opacity:1; }
    90%  { opacity:1; }
    100% { transform: translateY(110vh) rotate(calc(var(--dr,0deg) + 360deg)); opacity:0; }
  }
  @keyframes waveText {
    0%,100% { transform: translateY(0); }
    50%     { transform: translateY(-8px); }
  }
  @keyframes avatarBounce {
    0%,100% { transform: translateY(0) scale(1); }
    30%     { transform: translateY(-18px) scale(1.05); }
    60%     { transform: translateY(-6px) scale(1.02); }
  }
  @keyframes avatarWiggle {
    0%,100% { transform: rotate(0deg); }
    20%     { transform: rotate(-8deg) scale(1.05); }
    40%     { transform: rotate(8deg) scale(1.05); }
    60%     { transform: rotate(-5deg); }
    80%     { transform: rotate(5deg); }
  }
  @keyframes ribbonUnfurl {
    from { clip-path: inset(0 100% 0 0); }
    to   { clip-path: inset(0 0% 0 0); }
  }
  @keyframes gradShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes popScale {
    0%   { transform: scale(0) rotate(-20deg); opacity:0; }
    70%  { transform: scale(1.15) rotate(4deg); }
    100% { transform: scale(1) rotate(0deg); opacity:1; }
  }
  @keyframes twinkle {
    0%,100% { opacity:0.2; transform:scale(0.8); }
    50%     { opacity:1;   transform:scale(1.2); }
  }
  @keyframes confettiFall {
    0%   { transform: translateY(-20px) rotate(var(--cr,0deg)); opacity:1; }
    100% { transform: translateY(105vh) rotate(calc(var(--cr,0deg) + 540deg)); opacity:0; }
  }
`;

// ─── LETTER RAIN (emoji/symbols falling in bg) ────────────────────────────────
const RAIN_ITEMS = ["🌸","✨","💕","⭐","🌈","💫","🎀","🌺","💝","🎊","🌟","💖"];
const rainSeeds = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  symbol: RAIN_ITEMS[i % RAIN_ITEMS.length],
  x: Math.random() * 100,
  dur: `${4 + Math.random() * 5}s`,
  delay: `${Math.random() * 8}s`,
  dr: `${-30 + Math.random() * 60}deg`,
  size: 14 + Math.random() * 16,
}));

function SymbolRain() {
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden", zIndex:1 }}>
      {rainSeeds.map(s => (
        <div key={s.id} style={{
          position:"absolute",
          left:`${s.x}%`,
          top:0,
          fontSize:s.size,
          "--dr": s.dr,
          animation:`rainDrop ${s.dur} ${s.delay} linear infinite`,
          opacity:0.55,
          filter:"drop-shadow(0 0 4px rgba(255,150,100,0.4))",
        }}>
          {s.symbol}
        </div>
      ))}
    </div>
  );
}

// ─── CSS CONFETTI ─────────────────────────────────────────────────────────────
const confettiPieces = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  color: CONFETTI[i % CONFETTI.length],
  w: 6 + Math.random() * 10,
  h: 4 + Math.random() * 8,
  dur: `${1.6 + Math.random() * 1.8}s`,
  delay: `${Math.random() * 0.8}s`,
  cr: `${Math.random() * 360}deg`,
  shape: Math.random() > 0.4 ? "rect" : "circle",
}));

function ConfettiShower({ active }) {
  if (!active) return null;
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:50, overflow:"hidden" }}>
      {confettiPieces.map(p => (
        <div key={p.id} style={{
          position:"absolute",
          left:`${p.x}%`,
          top:"-12px",
          width: p.shape === "circle" ? p.w : p.w,
          height: p.shape === "circle" ? p.w : p.h,
          borderRadius: p.shape === "circle" ? "50%" : "3px",
          background: p.color,
          "--cr": p.cr,
          animation:`confettiFall ${p.dur} ${p.delay} ease-in forwards`,
          boxShadow:`0 0 4px ${p.color}80`,
        }} />
      ))}
    </div>
  );
}

// ─── VARSHINY NAME — animated letter-by-letter ────────────────────────────────
const NAME = "Karthik";
const LETTER_COLORS = [P.rose, P.peach, P.gold, P.mint, P.lavBlue, P.sky, P.rose, P.peach];

function AnimatedName({ visible }) {
  return (
    <div style={{
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      gap: "clamp(2px, 1.2vw, 8px)",
      position:"relative",
    }}>
      {/* decorative left */}
      <motion.span
        style={{ fontSize:"clamp(20px,6vw,36px)", filter:"drop-shadow(0 0 8px #FFD166)" }}
        initial={{ opacity:0, x:-20 }}
        animate={visible ? { opacity:1, x:0 } : {}}
        transition={{ delay:0.1, duration:0.5 }}
      >✦</motion.span>

      {NAME.split("").map((letter, i) => (
        <motion.span
          key={i}
          style={{
            fontFamily:"'Pacifico', cursive",
            fontSize:"clamp(40px, 13vw, 82px)",
            color: LETTER_COLORS[i],
            display:"inline-block",
            textShadow:`3px 4px 0px ${LETTER_COLORS[i]}55, 0 0 30px ${LETTER_COLORS[i]}88`,
            filter:`drop-shadow(0 2px 0 ${LETTER_COLORS[i]}44)`,
            lineHeight:1.1,
            animation: visible ? `waveText 2.5s ${0.5 + i*0.18}s ease-in-out infinite` : "none",
            WebkitTextStroke: `1px ${LETTER_COLORS[i]}33`,
          }}
          initial={{ opacity:0, scale:0, rotate:-20, y:30 }}
          animate={visible ? { opacity:1, scale:1, rotate:0, y:0 } : {}}
          transition={{
            delay: 0.2 + i * 0.1,
            type:"spring",
            stiffness:320,
            damping:14,
          }}
        >
          {letter}
        </motion.span>
      ))}

      {/* decorative right */}
      <motion.span
        style={{ fontSize:"clamp(20px,6vw,36px)", filter:"drop-shadow(0 0 8px #FF6B8A)" }}
        initial={{ opacity:0, x:20 }}
        animate={visible ? { opacity:1, x:0 } : {}}
        transition={{ delay:1.0, duration:0.5 }}
      >✦</motion.span>
    </div>
  );
}

// ─── AVATAR WRAPPER with choreographed moods ─────────────────────────────────
function CelebAvatar({ phase }) {
  const [mood, setMood] = useState("celebrate");

  useEffect(() => {
    const seq = [
      [0,    () => setMood("celebrate")],
      [1500, () => setMood("spin")],
      [3000, () => setMood("dance")],
      [5000, () => setMood("wave")],
      [7000, () => setMood("dance")],
      [9500, () => setMood("celebrate")],
      [12000,() => setMood("wave")],
    ];
    const timers = seq.map(([t, fn]) => setTimeout(fn, t));
    return () => timers.forEach(clearTimeout);
  }, []);

  const anim =
    mood === "spin"  ? "avatarWiggle 0.5s ease-in-out infinite" :
    mood === "dance" ? "avatarBounce 0.8s ease-in-out infinite" :
    mood === "wave"  ? "avatarWiggle 1s ease-in-out infinite"   :
    "avatarBounce 1.2s ease-in-out infinite";

  return (
    <motion.div
      initial={{ scale:0, rotate:-30, opacity:0 }}
      animate={{ scale:1, rotate:0, opacity:1 }}
      transition={{ delay:0.3, type:"spring", stiffness:260, damping:14 }}
      style={{ position:"relative" }}
    >
      {/* glowing ring behind avatar */}
      <div style={{
        position:"absolute",
        top:"50%", left:"50%",
        transform:"translate(-50%,-50%)",
        width:160, height:160,
        borderRadius:"50%",
        background:`radial-gradient(circle, rgba(255,107,138,0.25) 0%, rgba(255,209,102,0.12) 50%, transparent 70%)`,
        animation:"pulseGlow 2s ease-in-out infinite",
        pointerEvents:"none",
      }} />
      {/* spinning halo ring */}
      <motion.div style={{
        position:"absolute",
        top:"50%", left:"50%",
        width:158, height:158,
        borderRadius:"50%",
        border:"2.5px dashed rgba(255,209,102,0.5)",
        transform:"translate(-50%,-50%)",
        pointerEvents:"none",
      }}
        animate={{ rotate:360 }}
        transition={{ duration:8, repeat:Infinity, ease:"linear" }}
      />

      <div style={{ animation: anim }}>
        <Avatar mood={mood} size={130} />
      </div>

      {/* tiny emoji burst around avatar */}
      {["🌸","💕","⭐","✨"].map((e,i) => (
        <motion.div key={i} style={{
          position:"absolute",
          top:"50%", left:"50%",
          fontSize:16,
          pointerEvents:"none",
        }}
          animate={{
            x: [0, Math.cos(i * 90 * Math.PI/180) * 70],
            y: [0, Math.sin(i * 90 * Math.PI/180) * 70],
            opacity:[0,1,0],
            scale:[0,1.4,0],
          }}
          transition={{
            duration:1.8,
            delay: 0.8 + i*0.2,
            repeat:Infinity,
            repeatDelay:2.5,
            ease:"easeOut",
          }}
        >{e}</motion.div>
      ))}
    </motion.div>
  );
}

// ─── LOVE MESSAGE CARDS ───────────────────────────────────────────────────────
const MESSAGES = [
  {
    text: "Every moment feels a little more special when you're around ❤️",
    emoji: "🥰",
    color: P.rose,
  },
  {
    text: "Your smile has a way of making my entire day brighter ✨",
    emoji: "💖",
    color: P.gold,
  },
  {
    text: "Among all the people I've met, you'll always have a special place in my heart 💕",
    emoji: "🌹",
    color: P.lavBlue,
  },
  {
    text: "Today is your day, but secretly... I'm grateful because you came into my life 🎂❤️",
    emoji: "💫",
    color: P.mint,
  },
];

function MessageCards({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <div style={{
          display:"flex",
          flexDirection:"column",
          gap:"clamp(7px,2vw,12px)",
          alignItems:"center",
          width:"100%",
          maxWidth:"min(420px,92vw)",
          zIndex:20,
        }}>
          {MESSAGES.map((m, i) => (
            <motion.div key={i}
              style={{
                display:"flex",
                alignItems:"center",
                gap:"10px",
                padding:"11px 20px",
                borderRadius:"40px",
                background:`linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.08))`,
                backdropFilter:"blur(12px)",
                WebkitBackdropFilter:"blur(12px)",
                border:`1.5px solid ${m.color}55`,
                boxShadow:`0 4px 20px ${m.color}22, inset 0 1px 0 rgba(255,255,255,0.25)`,
                width:"100%",
              }}
              initial={{ opacity:0, x: i%2===0 ? -40 : 40, scale:0.9 }}
              animate={{ opacity:1, x:0, scale:1 }}
              exit={{ opacity:0, scale:0.85 }}
              transition={{ delay: i * 0.22, type:"spring", stiffness:240, damping:20 }}
            >
              <span style={{ fontSize:"clamp(18px,5vw,24px)", flexShrink:0,
                animation:`heartBeat 2s ${i*0.4}s infinite` }}>
                {m.emoji}
              </span>
              <p style={{
                margin:0,
                fontFamily:"'Quicksand', sans-serif",
                fontWeight:600,
                fontSize:"clamp(12px,3.5vw,14.5px)",
                color:"rgba(60,20,40,0.92)",
                letterSpacing:"0.02em",
                lineHeight:1.4,
              }}>{m.text}</p>
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

// ─── FLOATING BALLOONS ────────────────────────────────────────────────────────
const BALLOON_DATA = [
  { color:"#FF6B8A", x:"4%",  delay:0.8, r:"--r:-6deg" },
  { color:"#FFD166", x:"14%", delay:1.2, r:"--r:4deg" },
  { color:"#4ECDC4", x:"78%", delay:0.9, r:"--r:-4deg" },
  { color:"#A78BFA", x:"88%", delay:1.3, r:"--r:5deg" },
  { color:"#FF9E6B", x:"50%", delay:1.6, r:"--r:0deg" },
];

function Balloons({ visible }) {
  const [popped, setPopped] = useState([]);
  return (
    <AnimatePresence>
      {visible && BALLOON_DATA.map((b, i) => !popped.includes(i) && (
        <motion.div key={i}
          style={{
            position:"absolute",
            left: b.x,
            bottom:"2%",
            cursor:"pointer",
            zIndex:8,
            "--r": b.r.split(":")[1],
          }}
          initial={{ y:200, opacity:0 }}
          animate={{ y:[0,-18,0], opacity:1 }}
          exit={{ scale:[1,1.5,0], opacity:[1,1,0], transition:{duration:0.35} }}
          transition={{
            y:{ duration:4+i*0.3, repeat:Infinity, ease:"easeInOut", delay:b.delay },
            opacity:{ duration:0.5, delay:b.delay },
          }}
          onClick={() => setPopped(p => [...p, i])}
          whileTap={{ scale:1.3 }}
        >
          <svg width="40" height="56" viewBox="0 0 40 56">
            <defs>
              <radialGradient id={`bg${i}`} cx="32%" cy="28%" r="65%">
                <stop offset="0%" stopColor="white" stopOpacity="0.5" />
                <stop offset="100%" stopColor={b.color} stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="20" cy="20" rx="18" ry="20" fill={b.color} />
            <ellipse cx="20" cy="20" rx="18" ry="20" fill={`url(#bg${i})`} />
            <path d="M20 40 Q17 46 20 52 Q23 46 20 40" stroke={b.color} strokeWidth="2" fill="none" />
            <circle cx="20" cy="40" r="2.2" fill={b.color} />
          </svg>
          <div style={{ textAlign:"center", fontSize:9, color: b.color,
            fontFamily:"'Quicksand',sans-serif", fontWeight:700, marginTop:2 }}>
            tap!
          </div>
        </motion.div>
      ))}
    </AnimatePresence>
  );
}

// ─── STAR BURST (decorative spinning stars) ───────────────────────────────────
function StarBurst({ visible }) {
  const positions = [
    { x:"8%", y:"12%", size:28, delay:0.4, color:P.gold },
    { x:"88%", y:"8%",  size:24, delay:0.7, color:P.rose },
    { x:"4%",  y:"55%", size:20, delay:0.9, color:P.lavBlue },
    { x:"92%", y:"50%", size:22, delay:0.5, color:P.mint },
    { x:"45%", y:"6%",  size:18, delay:1.1, color:P.peach },
  ];
  return (
    <AnimatePresence>
      {visible && positions.map((p,i) => (
        <motion.div key={i}
          style={{
            position:"absolute", left:p.x, top:p.y,
            fontSize:p.size, zIndex:6, pointerEvents:"none",
            animation:`starTwirl ${3+i*0.5}s ${p.delay}s linear infinite`,
            filter:`drop-shadow(0 0 6px ${p.color})`,
          }}
          initial={{ scale:0, opacity:0 }}
          animate={{ scale:1, opacity:1 }}
          exit={{ scale:0, opacity:0 }}
          transition={{ delay:p.delay, type:"spring" }}
        >✦</motion.div>
      ))}
    </AnimatePresence>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function CelebrationEffect({ onDone }) {
  const [nameVisible,      setNameVisible]      = useState(false);
  const [avatarVisible,    setAvatarVisible]    = useState(false);
  const [confettiActive,   setConfettiActive]   = useState(false);
  const [messagesVisible,  setMessagesVisible]  = useState(false);
  const [balloonsVisible,  setBalloonsVisible]  = useState(false);
  const [starsVisible,     setStarsVisible]     = useState(false);
  const [birthdayTag,      setBirthdayTag]      = useState(false);
  const [phase,            setPhase]            = useState(0);

  useEffect(() => {
    const seq = [
      [100,   () => setAvatarVisible(true)],
      [400,   () => setNameVisible(true)],
      [600,   () => setConfettiActive(true)],
      [700,   () => setStarsVisible(true)],
      [1000,  () => setBalloonsVisible(true)],
      [1800,  () => setBirthdayTag(true)],
      [2500,  () => setMessagesVisible(true)],
      [4500,  () => setConfettiActive(false)],
      // second burst at 7s
      [7000,  () => setConfettiActive(true)],
      [8500,  () => setConfettiActive(false)],
      [15000, () => { if (onDone) onDone(); }],
    ];
    const timers = seq.map(([t, fn]) => setTimeout(fn, t));
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <>
      <style>{STYLES}</style>
      <div className="celeb-scene" style={{
        position:"relative",
        width:"100%",
        minHeight:"100dvh",
        display:"flex",
        flexDirection:"column",
        alignItems:"center",
        justifyContent:"center",
        overflow:"hidden",
        background:"linear-gradient(160deg, #FFF0F6 0%, #FFF8F0 35%, #F0FAFF 70%, #F5F0FF 100%)",
        gap:"clamp(8px,2.5vw,16px)",
        padding:"20px 16px",
      }}>

        {/* Background gradient blobs */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0 }}>
          <motion.div style={{
            position:"absolute", top:"-10%", left:"-10%",
            width:"55%", height:"55%",
            borderRadius:"50%",
            background:"radial-gradient(circle, rgba(255,107,138,0.22) 0%, transparent 70%)",
            filter:"blur(40px)",
          }} animate={{ scale:[1,1.1,1], opacity:[0.7,1,0.7] }}
            transition={{ duration:5, repeat:Infinity, ease:"easeInOut" }} />
          <motion.div style={{
            position:"absolute", bottom:"-10%", right:"-10%",
            width:"50%", height:"50%",
            borderRadius:"50%",
            background:"radial-gradient(circle, rgba(103,232,249,0.25) 0%, transparent 70%)",
            filter:"blur(40px)",
          }} animate={{ scale:[1,1.08,1], opacity:[0.6,0.9,0.6] }}
            transition={{ duration:6, repeat:Infinity, ease:"easeInOut", delay:1 }} />
          <motion.div style={{
            position:"absolute", top:"40%", left:"35%",
            width:"40%", height:"40%",
            borderRadius:"50%",
            background:"radial-gradient(circle, rgba(255,209,102,0.2) 0%, transparent 70%)",
            filter:"blur(35px)",
          }} animate={{ scale:[1,1.12,1] }}
            transition={{ duration:4, repeat:Infinity, ease:"easeInOut", delay:0.5 }} />
        </div>

        {/* Twinkle stars */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:1 }}>
          {Array.from({length:40}).map((_,i) => (
            <div key={i} style={{
              position:"absolute",
              left:`${Math.random()*100}%`,
              top:`${Math.random()*100}%`,
              width:`${1.5+Math.random()*2.5}px`,
              height:`${1.5+Math.random()*2.5}px`,
              borderRadius:"50%",
              background: CONFETTI[i%CONFETTI.length],
              animation:`twinkle ${1.5+Math.random()*2.5}s ${Math.random()*4}s ease-in-out infinite`,
              opacity:0.6,
            }} />
          ))}
        </div>

        <SymbolRain />
        <StarBurst visible={starsVisible} />

        {/* ── AVATAR ── */}
        <AnimatePresence>
          {avatarVisible && (
            <motion.div style={{ position:"relative", zIndex:20 }}
              initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            >
              <CelebAvatar />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── NAME ── */}
        <motion.div style={{ position:"relative", zIndex:20, textAlign:"center" }}>
          <AnimatedName visible={nameVisible} />

          {/* Birthday ribbon tag */}
          <AnimatePresence>
            {birthdayTag && (
              <motion.div
                style={{
                  display:"inline-flex",
                  alignItems:"center",
                  gap:"8px",
                  marginTop:"clamp(6px,2vw,10px)",
                  padding:"7px 20px",
                  borderRadius:"40px",
                  background:`linear-gradient(135deg, ${P.rose}, ${P.peach}, ${P.gold})`,
                  backgroundSize:"200% 200%",
                  animation:"gradShift 3s ease infinite",
                  boxShadow:`0 4px 20px rgba(255,107,138,0.45)`,
                }}
                initial={{ scale:0, opacity:0 }}
                animate={{ scale:1, opacity:1 }}
                exit={{ scale:0 }}
                transition={{ type:"spring", stiffness:300, damping:16 }}
              >
                <span style={{ fontSize:"clamp(14px,4vw,18px)" }}>🎂</span>
                <span style={{
                  fontFamily:"'Dancing Script', cursive",
                  fontWeight:700,
                  fontSize:"clamp(15px,4.5vw,20px)",
                  color:"white",
                  letterSpacing:"0.06em",
                  textShadow:"0 1px 4px rgba(0,0,0,0.2)",
                }}>Happy Birthday!</span>
                <span style={{ fontSize:"clamp(14px,4vw,18px)" }}>🎉</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── MESSAGES ── */}
        <MessageCards visible={messagesVisible} />

        {/* Balloons */}
        <Balloons visible={balloonsVisible} />

        {/* Confetti */}
        <ConfettiShower active={confettiActive} />
      </div>
    </>
  );
}