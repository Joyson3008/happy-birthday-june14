// GirlAvatar.jsx — Premium layered SVG avatar (glasses, long wavy hair, varsity jacket, cargo pants)
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SKIN = { base: "#D9A878", mid: "#C8956A", dark: "#A8754E", shadow: "#8A5C38", highlight: "#F0C49A" };
const HAIR = { base: "#1C1410", mid: "#2E221C", highlight: "#4A3528" };
const JACKET = { body: "#1A1A1E", bodyDark: "#0E0E12", sleeve: "#FFE9A0", sleeveDark: "#F0CF6E", trim: "#F4D24A" };
const TOP = { base: "#FFFFFF", shadow: "#E6E6EA" };
const PANTS = { base: "#C9C7C2", mid: "#B7B4AE", dark: "#9A968F", light: "#E2E0DB" };
const SHOE = { base: "#101014", swoosh: "#FFFFFF", sole: "#E8E8EA" };
const LIP = { upper: "#A14A5C", lower: "#C2657A" };
const GLASS = { frame: "#2A2A2E", lens: "#BFD8E8" };
const SPRING = { type: "spring", stiffness: 220, damping: 18 };
const SOFT = { type: "spring", stiffness: 140, damping: 22 };
const HAIR_SPRING = { type: "spring", stiffness: 10, damping: 2 };

function Sneakers() {
  return (
    <g>
      <ellipse cx="78" cy="296" rx="34" ry="9" fill="#00000022" />
      <path d="M44 296 L46 280 Q48 272 60 270 L98 270 Q108 272 108 282 L108 296 Z" fill={SHOE.base} />
      <path d="M48 282 Q64 276 96 280" stroke={SHOE.swoosh} strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="44" y="290" width="64" height="7" rx="3" fill={SHOE.sole} />
      <ellipse cx="162" cy="296" rx="34" ry="9" fill="#00000022" />
      <path d="M130 296 L132 280 Q134 272 146 270 L184 270 Q194 272 194 282 L194 296 Z" fill={SHOE.base} />
      <path d="M134 282 Q150 276 182 280" stroke={SHOE.swoosh} strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="130" y="290" width="64" height="7" rx="3" fill={SHOE.sole} />
    </g>
  );
}

function CargoPants({ leftRotate = 0, rightRotate = 0 }) {
  return (
    <g>
      <rect x="56" y="172" width="128" height="12" rx="4" fill="#7A7468" />
      <motion.g style={{ transformOrigin: "86px 184px" }} animate={{ rotate: leftRotate }} transition={SPRING}>
        <path d="M56 184 L46 272 L100 272 L102 184 Z" fill={PANTS.base} />
        <rect x="48" y="220" width="30" height="34" rx="4" fill={PANTS.dark} opacity="0.55" />
        <rect x="50" y="222" width="26" height="30" rx="3" fill="none" stroke={PANTS.light} strokeWidth="1.5" opacity="0.6" />
        <path d="M70 200 Q66 240 64 268" stroke={PANTS.light} strokeWidth="3" strokeLinecap="round" opacity="0.5" fill="none" />
        <rect x="46" y="262" width="56" height="10" rx="3" fill={PANTS.mid} />
      </motion.g>
      <motion.g style={{ transformOrigin: "154px 184px" }} animate={{ rotate: rightRotate }} transition={SPRING}>
        <path d="M138 184 L140 272 L194 272 L184 184 Z" fill={PANTS.base} />
        <rect x="160" y="220" width="30" height="34" rx="4" fill={PANTS.dark} opacity="0.55" />
        <rect x="162" y="222" width="26" height="30" rx="3" fill="none" stroke={PANTS.light} strokeWidth="1.5" opacity="0.6" />
        <path d="M152 200 Q150 240 150 268" stroke={PANTS.light} strokeWidth="3" strokeLinecap="round" opacity="0.5" fill="none" />
        <rect x="138" y="262" width="56" height="10" rx="3" fill={PANTS.mid} />
      </motion.g>
      <path d="M102 184 Q120 198 138 184" stroke={PANTS.dark} strokeWidth="2.5" fill="none" />
    </g>
  );
}

function JacketBody() {
  return (
    <g>
      <defs>
        <linearGradient id="g_topGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={TOP.base} /><stop offset="100%" stopColor={TOP.shadow} />
        </linearGradient>
        <linearGradient id="g_skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKIN.highlight} /><stop offset="100%" stopColor={SKIN.base} />
        </linearGradient>
        <linearGradient id="g_faceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKIN.highlight} />
          <stop offset="60%" stopColor={SKIN.base} /><stop offset="100%" stopColor={SKIN.mid} />
        </linearGradient>
        <radialGradient id="g_blushGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9090" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FF9090" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* white tee underneath */}
      <path d="M70 100 L62 186 L178 186 L170 100 Q145 90 120 89 Q95 90 70 100 Z" fill="url(#g_topGrad)" />
      {/* jacket body */}
      <path d="M56 92 L40 188 L200 188 L184 92 Q170 80 120 78 Q70 80 56 92 Z" fill={JACKET.body} />
      <path d="M56 92 L40 188 L78 188 L84 92 Z" fill={JACKET.bodyDark} opacity="0.5" />
      <path d="M184 92 L200 188 L162 188 L156 92 Z" fill={JACKET.bodyDark} opacity="0.5" />
      {/* zipper */}
      <line x1="120" y1="84" x2="120" y2="186" stroke="#3A3A40" strokeWidth="3" />
      {[...Array(10)].map((_, i) => (
        <line key={i} x1="116" y1={92 + i * 9} x2="124" y2={92 + i * 9} stroke="#55555C" strokeWidth="1.5" />
      ))}
      {/* collar */}
      <path d="M86 86 Q120 102 154 86" stroke={JACKET.bodyDark} strokeWidth="3" fill="none" />
      {/* trim badges */}
      <rect x="48" y="118" width="26" height="10" rx="2" fill={JACKET.trim} opacity="0.85" />
      <rect x="166" y="118" width="26" height="10" rx="2" fill={JACKET.trim} opacity="0.85" />
      <rect x="48" y="134" width="38" height="8" rx="2" fill="#FFFFFF" opacity="0.15" />
    </g>
  );
}

function Arms({ leftRotate = 0, rightRotate = 0 }) {
  return (
    <g>
      <motion.g style={{ transformOrigin: "62px 102px" }} animate={{ rotate: leftRotate }} transition={SPRING}>
        <path d="M56 94 Q26 116 30 154 Q34 168 50 164 L58 122 Z" fill={JACKET.sleeve} />
        <path d="M56 94 Q26 116 30 154 Q34 168 50 164 L58 122 Z" fill="none" stroke={JACKET.sleeveDark} strokeWidth="1.5" opacity="0.4" />
        <path d="M40 154 Q36 164 50 164 Q60 162 60 150 L62 124 L48 122 Z" fill="url(#g_skinGrad)" />
        <ellipse cx="50" cy="168" rx="11" ry="8" fill={SKIN.base} />
      </motion.g>
      <motion.g style={{ transformOrigin: "178px 102px" }} animate={{ rotate: rightRotate }} transition={SPRING}>
        <path d="M184 94 Q214 116 210 154 Q206 168 190 164 L182 122 Z" fill={JACKET.sleeve} />
        <path d="M184 94 Q214 116 210 154 Q206 168 190 164 L182 122 Z" fill="none" stroke={JACKET.sleeveDark} strokeWidth="1.5" opacity="0.4" />
        <path d="M200 154 Q204 164 190 164 Q180 162 180 150 L178 124 L192 122 Z" fill="url(#g_skinGrad)" />
        <ellipse cx="190" cy="168" rx="11" ry="8" fill={SKIN.base} />
      </motion.g>
    </g>
  );
}

function Neck() {
  return <path d="M104 70 Q104 92 106 96 L134 96 Q136 92 136 70 Z" fill="url(#g_skinGrad)" />;
}

function Head({ blinkState }) {
  return (
    <g>
      <ellipse cx="120" cy="46" rx="53" ry="55" fill="url(#g_faceGrad)" />
      {/* ears */}
      <ellipse cx="67" cy="50" rx="8" ry="12" fill={SKIN.mid} />
      <ellipse cx="173" cy="50" rx="8" ry="12" fill={SKIN.mid} />
      {/* glasses (rounded frames) */}
      <g>
        <circle cx="96" cy="48" r="20" fill={GLASS.lens} opacity="0.32" stroke={GLASS.frame} strokeWidth="3.5" />
        <circle cx="144" cy="48" r="20" fill={GLASS.lens} opacity="0.32" stroke={GLASS.frame} strokeWidth="3.5" />
        <path d="M116 46 Q120 42 124 46" stroke={GLASS.frame} strokeWidth="3.5" fill="none" />
        <line x1="76" y1="46" x2="65" y2="48" stroke={GLASS.frame} strokeWidth="3" strokeLinecap="round" />
        <line x1="164" y1="46" x2="175" y2="48" stroke={GLASS.frame} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="89" cy="41" rx="5" ry="3" fill="#FFFFFF" opacity="0.5" />
        <ellipse cx="137" cy="41" rx="5" ry="3" fill="#FFFFFF" opacity="0.5" />
      </g>
      {/* eyebrows */}
      <path d="M84 30 Q96 25 109 30" stroke={HAIR.base} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M131 30 Q144 25 156 30" stroke={HAIR.base} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* eyes */}
      <AnimatePresence mode="wait">
        {blinkState ? (
          <g key="blink">
            <path d="M84 48 Q96 53 108 48" stroke={HAIR.base} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M132 48 Q144 53 156 48" stroke={HAIR.base} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g key="open">
            <ellipse cx="96" cy="48" rx="9" ry="9" fill="#FFFFFF" />
            <ellipse cx="144" cy="48" rx="9" ry="9" fill="#FFFFFF" />
            <circle cx="97" cy="49" r="5.5" fill="#2A1A12" />
            <circle cx="145" cy="49" r="5.5" fill="#2A1A12" />
            <circle cx="99" cy="46" r="2" fill="#FFF" opacity="0.9" />
            <circle cx="147" cy="46" r="2" fill="#FFF" opacity="0.9" />
          </g>
        )}
      </AnimatePresence>
      {/* nose & mouth */}
      <path d="M114 62 Q120 70 126 62" stroke={SKIN.dark} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M100 76 Q120 88 140 76 Q132 84 120 85 Q108 84 100 76 Z" fill={LIP.lower} />
      <path d="M100 76 Q110 71 120 74 Q130 71 140 76 Q131 80 120 79 Q109 80 100 76 Z" fill={LIP.upper} />
      {/* blush */}
      <ellipse cx="74" cy="62" rx="15" ry="9" fill="url(#g_blushGrad)" />
      <ellipse cx="166" cy="62" rx="15" ry="9" fill="url(#g_blushGrad)" />
    </g>
  );
}
function Hair({ bounce = 0 }) {
  return (
    <motion.g
      animate={{ rotate: bounce }}
      transition={HAIR_SPRING}
      style={{ transformOrigin: "120px 18px" }}
    >
      {/* Top Hair */}
      <ellipse
        cx="120"
        cy="18"
        rx="56"
        ry="28"
        fill={HAIR.base}
      />

      {/* Hair Cap */}
      <path
        d="
        M64 18
        Q64 -8 120 -10
        Q176 -8 176 18
        Q176 48 160 60
        Q145 50 120 48
        Q95 50 80 60
        Q64 48 64 18
        Z"
        fill={HAIR.base}
      />

      {/* Tiny Side Locks */}
      <path
        d="
        M74 46
        Q66 58 68 72
        Q70 82 78 86
        L84 82
        Q78 72 80 56
        Z"
        fill={HAIR.base}
      />

      <path
        d="
        M166 46
        Q174 58 172 72
        Q170 82 162 86
        L156 82
        Q162 72 160 56
        Z"
        fill={HAIR.base}
      />

      {/* Small Center Part */}
      <path
        d="M116 8 L112 30 L120 24 L128 30 L124 8 Z"
        fill={HAIR.mid}
        opacity="0.6"
      />

      {/* Highlight */}
      <path
        d="M84 16 Q120 2 156 16"
        stroke={HAIR.highlight}
        strokeWidth="4"
        fill="none"
        opacity="0.3"
        strokeLinecap="round"
      />
    </motion.g>
  );
}
function Headphones() {
  return (
    <g opacity="0.95">
      <path d="M64 36 Q60 -2 120 -6 Q180 -2 176 36" stroke="#2A2A2E" strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="54" y="34" width="18" height="30" rx="8" fill="#2A2A2E" />
      <rect x="168" y="34" width="18" height="30" rx="8" fill="#2A2A2E" />
      <rect x="57" y="38" width="12" height="22" rx="5" fill="#FFE9A0" />
      <rect x="171" y="38" width="12" height="22" rx="5" fill="#FFE9A0" />
    </g>
  );
}

// ─── HOOKS ────────────────────────────────────────────────────────────────
function useBreathing(mood) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const noBreath = ["spin", "dance"];
    if (noBreath.includes(mood)) return;
    const id = setInterval(() => setPhase((p) => (p + 1) % 2), 2200);
    return () => clearInterval(id);
  }, [mood]);
  return phase;
}
function useBlink() {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    function schedule() {
      const delay = 2500 + Math.random() * 3500;
      return setTimeout(() => {
        setBlink(true);
        setTimeout(() => { setBlink(false); schedule(); }, 130);
      }, delay);
    }
    const id = schedule();
    return () => clearTimeout(id);
  }, []);
  return blink;
}
function useDanceTick(mood) {
  const [tick, setTick] = useState(0);
  const active = ["dance", "celebrate"];
  useEffect(() => {
    if (!active.includes(mood)) return;
    const id = setInterval(() => setTick((t) => t + 1), 420);
    return () => clearInterval(id);
  }, [mood]);
  return tick;
}

// ─── MAIN ─────────────────────────────────────────────────────────────────
export default function GirlAvatar({ mood = "idle", size = 200 }) {
  const breathPhase = useBreathing(mood);
  const blinkState = useBlink();
  const danceTick = useDanceTick(mood);
  const isOdd = danceTick % 2 === 1;

  let leftLegR = 0, rightLegR = 0, leftArmR = 0, rightArmR = 0;
  let headR = 0, headY = 0, bodyY = 0, bodyScale = 1, hairBounce = 0;

  if (mood === "idle") {
    bodyY = breathPhase === 0 ? 0 : -2;
    bodyScale = breathPhase === 0 ? 1 : 1.01;
  } else if (mood === "happy") {
    bodyY = -5; headR = 4; leftArmR = -8; rightArmR = 8; hairBounce = 3;
  } else if (mood === "wave") {
    headR = -5; rightArmR = -130; hairBounce = -3;
  } else if (mood === "dance") {
    leftLegR = isOdd ? 18 : -8; rightLegR = isOdd ? -8 : 18;
    leftArmR = isOdd ? 28 : -12; rightArmR = isOdd ? -12 : 28;
    headR = isOdd ? 6 : -6; bodyY = isOdd ? -6 : 0;
    bodyScale = isOdd ? 1.04 : 0.98; hairBounce = isOdd ? 5 : -5;
  } else if (mood === "spin") {
    hairBounce = 6;
  } else if (mood === "celebrate") {
    leftArmR = isOdd ? -145 : -120; rightArmR = isOdd ? 145 : 120;
    headR = isOdd ? -8 : 8; bodyY = isOdd ? -10 : -5;
    bodyScale = isOdd ? 1.06 : 1.02; hairBounce = isOdd ? -6 : 6;
    leftLegR = isOdd ? -8 : 5; rightLegR = isOdd ? 8 : -5;
  } else if (mood === "give") {
    // arm extended forward offering something
    rightArmR = 70; headR = 6; bodyY = -2;
  }

  return (
    <div style={{ width: size, height: size * 1.35, display: "inline-block", position: "relative" }}>
      <div style={{
        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: size * 0.7, height: 20, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(217,168,120,0.18) 0%, transparent 70%)", filter: "blur(6px)",
      }} />
      <motion.svg viewBox="0 0 240 330" width={size} height={size * 1.35} xmlns="http://www.w3.org/2000/svg" style={{ overflow: "visible" }}
        animate={mood === "spin" ? { rotate: [0, 360], transition: { duration: 0.7, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 } } : {}}
      >
        <motion.g animate={{ y: bodyY, scaleY: bodyScale, scaleX: bodyScale }} transition={SOFT} style={{ transformOrigin: "120px 184px" }}>
          <ellipse cx="120" cy="312" rx="70" ry="10" fill="#00000015" />
          <Sneakers />
          <CargoPants leftRotate={leftLegR} rightRotate={rightLegR} />
          <JacketBody />
          <Arms leftRotate={leftArmR} rightRotate={rightArmR} />
          <Neck />
          <motion.g animate={{ rotate: headR, y: headY }} transition={SPRING} style={{ transformOrigin: "120px 50px" }}>
            <Head blinkState={blinkState} />
            <Hair bounce={hairBounce} />
            <Headphones />
          </motion.g>
        </motion.g>
      </motion.svg>
    </div>
  );
}
