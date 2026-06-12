// NotesScene.jsx — Birthday Note Handoff (Girl hands note to Boy, then it opens)
// Premium, lovable letter-handoff intro followed by the original note experience

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GirlAvatar from "./GirlAvatar";
import BoyAvatar from "./BoyAvatar";

// ─── STYLES ───────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Quicksand:wght@500;600;700&display=swap');

.notes-scene {
  position: relative;
  width: 100%;
  min-height: 300dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  overflow-x: hidden;
  overflow-y: auto;
  background: linear-gradient(150deg, #FFF0FB 0%, #FFF8EC 40%, #F0FAFF 100%);
  padding: 24px 16px 40px;
  box-sizing: border-box;
}

  .notes-scene::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle, rgba(255,107,138,0.13) 2.5px, transparent 2.5px),
      radial-gradient(circle, rgba(255,209,102,0.11) 2px, transparent 2px);
    background-size: 38px 38px, 24px 24px;
    background-position: 0 0, 19px 12px;
    pointer-events: none;
    z-index: 0;
  }

  @keyframes balloonFloat {
    0%,100% { transform: translateY(0px) rotate(var(--tilt, -4deg)); }
    50%      { transform: translateY(-22px) rotate(calc(var(--tilt, -4deg) * -1)); }
  }
  @keyframes popBurst {
    0%   { transform: scale(1); opacity:1; }
    40%  { transform: scale(1.6); opacity:0.8; }
    100% { transform: scale(0.1); opacity:0; }
  }
  @keyframes paperWobble {
    0%,100% { transform: rotate(-0.4deg); }
    50%      { transform: rotate(0.6deg); }
  }
  @keyframes heartRise {
    0%   { transform: translateY(0) scale(1) rotate(var(--hr,0deg)); opacity:0.9; }
    100% { transform: translateY(-90px) scale(0.5) rotate(calc(var(--hr,0deg) + 20deg)); opacity:0; }
  }
  @keyframes giftWiggle {
    0%,100% { transform: rotate(0deg) scale(1); }
    20%     { transform: rotate(-8deg) scale(1.06); }
    40%     { transform: rotate(8deg) scale(1.06); }
    60%     { transform: rotate(-4deg) scale(1.03); }
    80%     { transform: rotate(4deg) scale(1.03); }
  }
  @keyframes twinkle {
    0%,100% { opacity:0.2; transform:scale(0.8); }
    50%     { opacity:1;   transform:scale(1.3); }
  }
  @keyframes stampBounce {
    0%  { transform:scale(0) rotate(12deg); opacity:0; }
    65% { transform:scale(1.2) rotate(-3deg); }
    100%{ transform:scale(1) rotate(6deg); opacity:1; }
  }
  @keyframes glowPulse {
    0%,100% { opacity:0.5; transform: translate(-50%,-50%) scale(1); }
    50%     { opacity:0.9; transform: translate(-50%,-50%) scale(1.08); }
  }
  @keyframes envelopeBob {
    0%,100% { transform: translateY(0) rotate(var(--er,0deg)); }
    50%     { transform: translateY(-6px) rotate(var(--er,0deg)); }
  }
  @keyframes sealPop {
    0%   { transform: scale(0) rotate(-30deg); opacity:0; }
    70%  { transform: scale(1.2) rotate(8deg); opacity:1; }
    100% { transform: scale(1) rotate(0deg); opacity:1; }
  }
`;

// ─── BALLOON ─────────────────────────────────────────────────────────────────
const BALLOON_CONFIG = [
  { color:"#FF6B8A", shade:"#FF3D6A", x:"3%",  bottom:"8%",  size:52, tilt:"-6deg", dur:"4.2s", delay:"0s",    string:"#FF6B8A" },
  { color:"#FFD166", shade:"#F5A623", x:"9%",  bottom:"5%",  size:44, tilt:"4deg",  dur:"5s",   delay:"0.4s",  string:"#FFD166" },
  { color:"#A78BFA", shade:"#7C3AED", x:"79%", bottom:"6%",  size:48, tilt:"-4deg", dur:"4.6s", delay:"0.2s",  string:"#A78BFA" },
  { color:"#4ECDC4", shade:"#06B6D4", x:"87%", bottom:"9%",  size:42, tilt:"5deg",  dur:"3.8s", delay:"0.7s",  string:"#4ECDC4" },
  { color:"#FF9E6B", shade:"#EA580C", x:"93%", bottom:"4%",  size:38, tilt:"-3deg", dur:"5.2s", delay:"1s",    string:"#FF9E6B" },
  { color:"#F9A8D4", shade:"#DB2777", x:"1%",  bottom:"14%", size:36, tilt:"7deg",  dur:"4.8s", delay:"0.6s",  string:"#F9A8D4" },
];

function Balloon({ config, index }) {
  const [popped, setPopped] = useState(false);
  const [popping, setPopping] = useState(false);

  const handlePop = () => {
    if (popped || popping) return;
    setPopping(true);
    setTimeout(() => setPopped(true), 350);
  };

  const { color, shade, x, bottom, size, tilt, dur, delay, string } = config;

  return (
    <AnimatePresence>
      {!popped && (
        <motion.div
          onClick={handlePop}
          style={{
            position: "absolute",
            left: x,
            bottom: bottom,
            zIndex: 5,
            cursor: "pointer",
            "--tilt": tilt,
            animation: popping
              ? "popBurst 0.35s ease-out forwards"
              : `balloonFloat ${dur} ${delay} ease-in-out infinite`,
          }}
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ delay: 0.3 + index * 0.15, type: "spring", stiffness: 120, damping: 14 }}
        >
          <svg width={size} height={Math.round(size * 1.3)} viewBox="0 0 50 65" style={{ overflow:"visible" }}>
            <defs>
              <radialGradient id={`shine${index}`} cx="32%" cy="28%" r="60%">
                <stop offset="0%" stopColor="white" stopOpacity="0.55" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx="25" cy="24" rx="22" ry="24" fill={color} />
            <ellipse cx="25" cy="24" rx="22" ry="24" fill={`url(#shine${index})`} />
            <ellipse cx="25" cy="47" rx="3" ry="2.5" fill={shade} />
            <path d={`M25 49.5 Q${25 + (index%2===0?8:-8)} 56 25 64`}
              stroke={string} strokeWidth="1.5" fill="none" opacity="0.6" strokeLinecap="round" />
          </svg>
          <div style={{
            position:"absolute", bottom:"-16px", left:"50%",
            transform:"translateX(-50%)",
            fontSize:"9px", color: color, fontFamily:"'Quicksand',sans-serif",
            fontWeight:700, opacity:0.7, whiteSpace:"nowrap",
          }}>tap! 🎈</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── FLOATING HEARTS ─────────────────────────────────────────────────────────
const HEART_SEEDS = Array.from({ length: 8 }, (_, i) => ({
  id: i, x: `${10 + Math.random() * 80}%`,
  dur: `${3 + Math.random() * 2}s`,
  delay: `${i * 0.7}s`,
  size: 14 + Math.random() * 12,
  hr: `${-15 + Math.random() * 30}deg`,
}));

function FloatingHearts() {
  return (
    <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:1 }}>
      {HEART_SEEDS.map(h => (
        <div key={h.id} style={{
          position:"absolute", left: h.x, bottom:"20%",
          fontSize: h.size,
          "--hr": h.hr,
          animation: `heartRise ${h.dur} ${h.delay} ease-out infinite`,
          opacity:0.7,
        }}>💕</div>
      ))}
    </div>
  );
}

// ─── ENVELOPE SVG ─────────────────────────────────────────────────────────────
function Envelope({ size = 64, sealed = true }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 100 70" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
      <defs>
        <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="100%" stopColor="#FFE9D6" />
        </linearGradient>
      </defs>
      <rect x="2" y="6" width="96" height="60" rx="6" fill="url(#envBody)" stroke="#F0C8A8" strokeWidth="1.5" />
      <path d="M2 10 L50 44 L98 10" stroke="#F0C8A8" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M2 10 L50 44 L98 10 L98 12 L50 47 L2 12 Z" fill="#FFF6EE" />
      {sealed && (
        <g style={{ animation: "sealPop 0.5s ease-out both" }}>
          <circle cx="50" cy="36" r="13" fill="#FF6B8A" />
          <circle cx="50" cy="36" r="13" fill="none" stroke="#FF3D6A" strokeWidth="1.5" opacity="0.6" />
          <text x="50" y="41" fontSize="14" textAnchor="middle" fill="#FFF" fontFamily="'Caveat',cursive" fontWeight="700">♥</text>
        </g>
      )}
    </svg>
  );
}

// ─── HANDOFF SCENE: girl walks to boy and hands the note ──────────────────────
function HandoffScene({ stage }) {
  // stages: "enter" | "walk" | "handoff" | "received" | "done"
  const girlX = stage === "enter" ? "-30%" : "-18%";
  const boyX = stage === "enter" ? "30%" : "16%";
  const showEnvelope = stage === "walk" || stage === "handoff" || stage === "received";
  const envAtBoy = stage === "handoff" || stage === "received";
  const sealed = stage !== "received";

  return (
    <motion.div
      style={{
        position: "relative", zIndex: 10, width: "100%",
        display: "flex", alignItems: "flex-end", justifyContent: "center",
        height: "clamp(160px, 40vw, 230px)", marginBottom: "clamp(6px,2vw,12px)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* glow */}
      <div style={{
        position: "absolute", top: "40%", left: "50%",
        width: 220, height: 220, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,182,193,0.35) 0%, transparent 70%)",
        animation: "glowPulse 3s ease-in-out infinite", pointerEvents: "none",
      }} />

      {/* Girl */}
      <motion.div
        style={{ position: "relative", zIndex: 3 }}
        animate={{ x: girlX }}
        transition={{ type: "spring", stiffness: 90, damping: 16 }}
      >
        <GirlAvatar mood={stage === "handoff" || stage === "received" ? "give" : "happy"} size={120} />
      </motion.div>

      {/* Envelope traveling between them */}
      <AnimatePresence>
        {showEnvelope && (
          <motion.div
            style={{
              position: "absolute", bottom: "32%", zIndex: 5,
              "--er": "-8deg",
              animation: "envelopeBob 2.4s ease-in-out infinite",
            }}
            initial={{ x: -36, opacity: 0, scale: 0.6 }}
            animate={{ x: envAtBoy ? 36 : -10, opacity: 1, scale: 1, rotate: envAtBoy ? 6 : -6 }}
            exit={{ opacity: 0, scale: 0.4, y: 20 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            <Envelope size={58} sealed={sealed} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Boy */}
      <motion.div
        style={{ position: "relative", zIndex: 3 }}
        animate={{ x: boyX }}
        transition={{ type: "spring", stiffness: 90, damping: 16 }}
      >
        <BoyAvatar mood={stage === "handoff" || stage === "received" ? "receive" : "idle"} size={120} />
      </motion.div>
    </motion.div>
  );
}

// ─── LETTER PAPER ─────────────────────────────────────────────────────────────
function NoteLines({ count = 6 }) {
  return (
    <div style={{ position:"absolute", inset:"12px 0", pointerEvents:"none", zIndex:0 }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{
          position:"absolute",
          left:"10px", right:"10px",
          top: `${14 + i * 16.5}%`,
          height:"1px",
          background:"rgba(200,160,180,0.25)",
        }} />
      ))}
    </div>
  );
}

// ─── THE NOTE ─────────────────────────────────────────────────────────────────
function BirthdayNote({ visible }) {
  const [showStamp, setShowStamp] = useState(false);

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setShowStamp(true), 2800);
      return () => clearTimeout(t);
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          style={{
            position:"relative", zIndex:10,
            width:"100%", maxWidth:"min(480px, 94vw)",
            background:"#FFFDF8",
            borderRadius:"16px",
            padding:"clamp(22px,5vw,36px) clamp(22px,5vw,34px) clamp(18px,4vw,28px)",
            boxShadow:`
              0 2px 0 #E8D5C0,
              0 6px 0 #DFC8B0,
              0 12px 40px rgba(200,120,100,0.18),
              inset 0 0 0 1px rgba(200,160,140,0.25)
            `,
            animation:"paperWobble 6s ease-in-out infinite",
            overflow:"visible",
          }}
          initial={{ scale:0.6, opacity:0, rotate:-3, y:30 }}
          animate={{ scale:1, opacity:1, rotate:0, y:0 }}
          exit={{ scale:0.9, opacity:0 }}
          transition={{ type:"spring", stiffness:200, damping:18, delay:0.15 }}
        >
          <NoteLines count={8} />

          <div style={{
            position:"absolute", left:"clamp(38px,9vw,52px)",
            top:0, bottom:0, width:"1.5px",
            background:"rgba(255,120,140,0.35)",
            borderRadius:"2px",
          }} />

          {[22, 50, 78].map((pct,i) => (
            <div key={i} style={{
              position:"absolute", left:"-1px",
              top:`${pct}%`, transform:"translateY(-50%)",
              width:"18px", height:"18px",
              borderRadius:"50%",
              background:"linear-gradient(135deg, #F0E8E0, #E8D8CC)",
              boxShadow:"inset 0 1px 4px rgba(0,0,0,0.18), 0 1px 0 rgba(255,255,255,0.8)",
            }} />
          ))}

          <div style={{
            position:"absolute", top:"-11px",
            left:"50%", transform:"translateX(-50%) rotate(-1.5deg)",
            width:"clamp(70px,20vw,100px)", height:"22px",
            background:"linear-gradient(135deg, rgba(255,182,193,0.75), rgba(255,218,185,0.7))",
            borderRadius:"3px",
            boxShadow:"0 1px 4px rgba(200,100,120,0.2)",
          }} />

          <div style={{
            position:"relative", zIndex:2,
            paddingLeft:"clamp(14px,4vw,22px)",
          }}>
            <motion.p
              style={{
                fontFamily:"'Caveat', cursive",
                fontSize:"clamp(13px,3.5vw,16px)",
                color:"rgba(180,130,110,0.8)",
                margin:"0 0 10px",
                textAlign:"right",
              }}
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:0.6 }}
            >
              {new Date().toLocaleDateString("en-IN",{ day:"numeric", month:"long", year:"numeric" })} 🗓
            </motion.p>

            <motion.p
              style={{
                fontFamily:"'Caveat', cursive",
                fontWeight:700,
                fontSize:"clamp(22px,6.5vw,32px)",
                color:"#FF5A88",
                margin:"0 0 14px",
                lineHeight:1.2,
                textShadow:"1px 1px 0 rgba(255,90,136,0.15)",
              }}
              initial={{ opacity:0, x:-20 }}
              animate={{ opacity:1, x:0 }}
              transition={{ delay:0.8, type:"spring" }}
            >
              Dear Babymaa,
            </motion.p>

            {[
          { 
  text:"Happy Birthday bae! 🎂🎉 Un life la innum neraya santhosham, success, happiness ellam vandhu seranum da!", 
  delay:1.1, 
  color:"#3D2A35" 
},

{ 
  text:"Indha varusham unakku romba special aa irukanum. Nee aasapadra ellame nadakkanum, un dreams ellam nijamaaganum. ✨❤️", 
  delay:1.5, 
  color:"#3D2A35" 
},

{ 
  text:"Unakku theriyuma? En life la nadandha sila nalla vishayangalukku nee than reason. Enakku support venum nu irundha nerathula nee eppovume irundha. 💙", 
  delay:1.9, 
  color:"#3D2A35" 
},

{ 
  text:"Un kitta pesinaale enakku oru different happiness varum... evlo stress aa irundhalum adhu konjam konjama marainjidum. 😊", 
  delay:2.4, 
  color:"#3D2A35" 
},

{ 
  text:"Nee sirikkumbodhu enakku theriyama naanum sirippen. Nee happy aa irundha enakkum happy aa irukum. Adhu yen nu naanum purinjika try panren. 🌸💕", 
  delay:2.8, 
  color:"#3D2A35" 
},

{ 
  text:"Indha surprise la konjam effort irukum, konjam memories irukum, konjam chaos irukum 😄... aana adha vida adhigama en manasula irundha feelings irukum. 💖", 
  delay:3.2, 
  color:"#3D2A35" 
},

{ 
  text:"Birthday boy... oru naal nee purinjupiya nu theriyala, aana un mela enakku romba special place iruku. Maybe adhu friendship ah vida konjam adhigam. ❤️✨", 
  delay:3.7, 
  color:"#3D2A35" 
},
            ].map((line, i) => (
              <motion.p key={i}
                style={{
                  fontFamily:"'Caveat', cursive",
                  fontSize:"clamp(15px,4.2vw,19px)",
                  color: line.color,
                  lineHeight:1.65,
                  margin:"0 0 10px",
                  letterSpacing:"0.01em",
                }}
                initial={{ opacity:0, y:10 }}
                animate={{ opacity:1, y:0 }}
                transition={{ delay: line.delay, duration:0.5 }}
              >
                {line.text}
              </motion.p>
            ))}

            <motion.div
              style={{ marginTop:"16px" }}
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:3.3 }}
            >
              <p style={{
                fontFamily:"'Caveat', cursive",
                fontSize:"clamp(14px,4vw,18px)",
                color:"#3D2A35",
                margin:"0",
                lineHeight:1.5,
              }}>
                With loads of love & bad jokes,<br/>
                <span style={{
                  fontFamily:"'Caveat', cursive",
                  fontSize:"clamp(20px,6vw,28px)",
                  fontWeight:700,
                  color:"#FF5A88",
                }}>From Your baby medo💖</span>
              </p>
            </motion.div>
          </div>

          <AnimatePresence>
            {showStamp && (
              <motion.div
                style={{
                  position:"absolute",
                  bottom:"clamp(14px,4vw,20px)",
                  right:"clamp(14px,4vw,20px)",
                  width:"clamp(54px,15vw,70px)",
                  height:"clamp(54px,15vw,70px)",
                  borderRadius:"50%",
                  border:"3px solid rgba(255,90,136,0.55)",
                  display:"flex",
                  flexDirection:"column",
                  alignItems:"center",
                  justifyContent:"center",
                  background:"rgba(255,240,245,0.6)",
                  transform:"rotate(6deg)",
                  zIndex:5,
                  animation:"stampBounce 0.5s ease-out both",
                }}
                initial={{ scale:0, rotate:20, opacity:0 }}
                animate={{ scale:1, rotate:6, opacity:1 }}
                transition={{ type:"spring", stiffness:350, damping:14 }}
              >
                <span style={{ fontSize:"clamp(16px,5vw,22px)" }}>💌</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── GIFT BUTTON ─────────────────────────────────────────────────────────────
function GiftButton({ visible, onClick }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          style={{
            position:"relative", zIndex:15,
            display:"flex", flexDirection:"column",
            alignItems:"center", gap:"8px",
            marginTop:"clamp(14px,4vw,22px)",
          }}
          initial={{ opacity:0, y:24, scale:0.85 }}
          animate={{ opacity:1, y:0, scale:1 }}
          exit={{ opacity:0, scale:0.9 }}
          transition={{ type:"spring", stiffness:260, damping:16, delay:0.2 }}
        >
          <motion.button
            onClick={onClick}
            style={{
              fontFamily:"'Quicksand', sans-serif",
              fontWeight:700,
              fontSize:"clamp(15px,4.5vw,19px)",
              color:"white",
              background:"linear-gradient(135deg, #FF6B8A 0%, #FF9E6B 50%, #FFD166 100%)",
              backgroundSize:"200% 200%",
              border:"none",
              borderRadius:"60px",
              padding:"clamp(13px,3.5vw,17px) clamp(28px,8vw,44px)",
              cursor:"pointer",
              boxShadow:"0 6px 0 #E0406A, 0 10px 30px rgba(255,107,138,0.45)",
              letterSpacing:"0.04em",
              display:"flex",
              alignItems:"center",
              gap:"10px",
              position:"relative",
              overflow:"hidden",
              animation:"giftWiggle 2s 1s ease-in-out infinite",
            }}
            whileHover={{ scale:1.07, y:-3,
              boxShadow:"0 9px 0 #E0406A, 0 16px 40px rgba(255,107,138,0.5)" }}
            whileTap={{ scale:0.95, y:5, boxShadow:"0 1px 0 #E0406A" }}
            transition={{ type:"spring", stiffness:400, damping:18 }}
          >
            <motion.div style={{
              position:"absolute", top:0, left:"-30%",
              width:"30%", height:"100%",
              background:"linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
              borderRadius:"60px",
              pointerEvents:"none",
            }}
              animate={{ left:["−30%","130%"] }}
              transition={{ duration:2.2, repeat:Infinity, repeatDelay:1.5, ease:"easeInOut" }}
            />
            <span style={{
              fontSize:"clamp(18px,5vw,24px)",
              animation:"giftWiggle 1.4s ease-in-out infinite",
              display:"inline-block",
            }}>🎁</span>
            Reveal Your Gift, babyyyy!
            <span style={{ fontSize:"clamp(16px,4.5vw,20px)" }}>✨</span>
          </motion.button>

          <motion.p style={{
            fontFamily:"'Caveat', cursive",
            fontSize:"clamp(13px,3.5vw,15px)",
            color:"rgba(200,100,140,0.75)",
            margin:0,
            letterSpacing:"0.06em",
          }}
            animate={{ opacity:[0.6,1,0.6] }}
            transition={{ duration:2, repeat:Infinity }}
          >
            tap to unwrap your surprise 🎀
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function NotesScene({ onDone }) {
  // handoff stages: enter -> walk -> handoff -> received -> done
  const [stage, setStage] = useState("enter");
  const [headerVisible, setHeaderVisible] = useState(false);
  const [noteVisible, setNoteVisible] = useState(false);
  const [btnVisible, setBtnVisible] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage("walk"), 600),
      setTimeout(() => setStage("handoff"), 1700),
      setTimeout(() => setStage("received"), 2600),
      setTimeout(() => setHeaderVisible(true), 3000),
      setTimeout(() => setStage("done"), 3400),
      setTimeout(() => setNoteVisible(true), 3500),
      setTimeout(() => setBtnVisible(true), 7300),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <style>{STYLES}</style>
      <div className="notes-scene">

        {/* BG blobs */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0 }}>
          {[
            { top:"-8%", left:"-8%", w:"45%", color:"rgba(255,107,138,0.18)" },
            { top:"55%", right:"-10%", w:"42%", color:"rgba(103,232,249,0.2)" },
            { top:"30%", left:"25%", w:"38%", color:"rgba(255,209,102,0.15)" },
          ].map((b,i) => (
            <motion.div key={i} style={{
              position:"absolute", ...b,
              height: b.w, borderRadius:"50%",
              background:`radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
              filter:"blur(36px)",
            }}
              animate={{ scale:[1,1.08,1], opacity:[0.7,1,0.7] }}
              transition={{ duration:5+i, repeat:Infinity, ease:"easeInOut", delay:i*0.8 }}
            />
          ))}
        </div>

        {/* twinkle stars */}
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:1 }}>
          {Array.from({length:28}).map((_,i) => (
            <div key={i} style={{
              position:"absolute",
              left:`${Math.random()*100}%`,
              top:`${Math.random()*100}%`,
              width:`${1.5+Math.random()*2}px`,
              height:`${1.5+Math.random()*2}px`,
              borderRadius:"50%",
              background:["#FF6B8A","#FFD166","#A78BFA","#4ECDC4","#FF9E6B"][i%5],
              animation:`twinkle ${1.5+Math.random()*2.5}s ${Math.random()*4}s ease-in-out infinite`,
            }} />
          ))}
        </div>

        <FloatingHearts />

        {/* Balloons */}
        {BALLOON_CONFIG.map((b,i) => (
          <Balloon key={i} config={b} index={i} />
        ))}

        {/* ── HANDOFF ANIMATION ── */}
        <HandoffScene stage={stage} />

        {/* ── HEADER (after handoff) ── */}
        <AnimatePresence>
          {headerVisible && (
            <motion.div
              style={{
                position:"relative", zIndex:10,
                display:"flex", flexDirection:"column",
                alignItems:"center", gap:"4px",
                marginBottom:"clamp(8px,2.5vw,14px)",
                textAlign: "center",
              }}
              initial={{ y:-20, opacity:0 }}
              animate={{ y:0, opacity:1 }}
              exit={{ opacity:0 }}
              transition={{ type:"spring", stiffness:220, damping:18 }}
            >
              <p style={{
                fontFamily:"'Caveat', cursive",
                fontWeight:700,
                fontSize:"clamp(16px,4.5vw,20px)",
                color:"#FF5A88",
                margin:0,
                textShadow:"1px 1px 0 rgba(255,90,136,0.2)",
              }}>
                💌 She slipped you a little note…
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── NOTE PAPER ── */}
        <BirthdayNote visible={noteVisible} />

        {/* ── GIFT BUTTON ── */}
        <GiftButton visible={btnVisible} onClick={onDone} />

      </div>
    </>
  );
}
