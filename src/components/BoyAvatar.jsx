// BoyAvatar.jsx — Premium layered SVG avatar (sunglasses, beard, spiky hair, varsity jacket, cargo pants)
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SKIN = { base: "#C8825A", mid: "#B87248", dark: "#9A5C38", shadow: "#7A4228", highlight: "#E09A72" };
const HAIR = { base: "#15100C", mid: "#26201A", highlight: "#3C2E22" };
const JACKET = { body: "#1A1A1E", bodyDark: "#0E0E12", sleeve: "#FFE9A0", sleeveDark: "#F0CF6E", trim: "#F4D24A" };
const TOP = { base: "#FFFFFF", shadow: "#E6E6EA" };
const PANTS = { base: "#C9C7C2", mid: "#B7B4AE", dark: "#9A968F", light: "#E2E0DB" };
const SHOE = { base: "#FFFFFF", swoosh: "#1B3A8C", sole: "#D8D8DA" };
const LIP = { upper: "#8A4A38", lower: "#A85C46" };
const GLASS = { frame: "#1A1A1E", lens: "#2C3440" };
const SPRING = { type: "spring", stiffness: 220, damping: 18 };
const SOFT = { type: "spring", stiffness: 140, damping: 22 };
const HAIR_SPRING = { type: "spring", stiffness: 90, damping: 10 };

function Sneakers() {
  return (
    <g>
      <ellipse cx="78" cy="296" rx="34" ry="9" fill="#00000022" />
      <path d="M44 296 L46 280 Q48 272 60 270 L98 270 Q108 272 108 282 L108 296 Z" fill={SHOE.base} />
      <path d="M48 282 Q64 274 96 280" stroke={SHOE.swoosh} strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="44" y="290" width="64" height="7" rx="3" fill={SHOE.sole} />
      <ellipse cx="162" cy="296" rx="34" ry="9" fill="#00000022" />
      <path d="M130 296 L132 280 Q134 272 146 270 L184 270 Q194 272 194 282 L194 296 Z" fill={SHOE.base} />
      <path d="M134 282 Q150 274 182 280" stroke={SHOE.swoosh} strokeWidth="4" fill="none" strokeLinecap="round" />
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
        <linearGradient id="b_topGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={TOP.base} /><stop offset="100%" stopColor={TOP.shadow} />
        </linearGradient>
        <linearGradient id="b_skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKIN.highlight} /><stop offset="100%" stopColor={SKIN.base} />
        </linearGradient>
        <linearGradient id="b_faceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKIN.highlight} />
          <stop offset="60%" stopColor={SKIN.base} /><stop offset="100%" stopColor={SKIN.mid} />
        </linearGradient>
      </defs>
      <path d="M70 100 L62 186 L178 186 L170 100 Q145 90 120 89 Q95 90 70 100 Z" fill="url(#b_topGrad)" />
      <path d="M56 92 L40 188 L200 188 L184 92 Q170 80 120 78 Q70 80 56 92 Z" fill={JACKET.body} />
      <path d="M56 92 L40 188 L78 188 L84 92 Z" fill={JACKET.bodyDark} opacity="0.5" />
      <path d="M184 92 L200 188 L162 188 L156 92 Z" fill={JACKET.bodyDark} opacity="0.5" />
      <line x1="120" y1="84" x2="120" y2="186" stroke="#3A3A40" strokeWidth="3" />
      {[...Array(10)].map((_, i) => (
        <line key={i} x1="116" y1={92 + i * 9} x2="124" y2={92 + i * 9} stroke="#55555C" strokeWidth="1.5" />
      ))}
      <path d="M86 86 Q120 102 154 86" stroke={JACKET.bodyDark} strokeWidth="3" fill="none" />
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
        <path d="M40 154 Q36 164 50 164 Q60 162 60 150 L62 124 L48 122 Z" fill="url(#b_skinGrad)" />
        <ellipse cx="50" cy="168" rx="12" ry="9" fill={SKIN.base} />
      </motion.g>
      <motion.g style={{ transformOrigin: "178px 102px" }} animate={{ rotate: rightRotate }} transition={SPRING}>
        <path d="M184 94 Q214 116 210 154 Q206 168 190 164 L182 122 Z" fill={JACKET.sleeve} />
        <path d="M184 94 Q214 116 210 154 Q206 168 190 164 L182 122 Z" fill="none" stroke={JACKET.sleeveDark} strokeWidth="1.5" opacity="0.4" />
        <path d="M200 154 Q204 164 190 164 Q180 162 180 150 L178 124 L192 122 Z" fill="url(#b_skinGrad)" />
        <ellipse cx="190" cy="168" rx="12" ry="9" fill={SKIN.base} />
      </motion.g>
    </g>
  );
}

function Neck() {
  return <path d="M104 70 Q104 92 106 96 L134 96 Q136 92 136 70 Z" fill="url(#b_skinGrad)" />;
}

function Head({ blinkState }) {
  return (
    <g>
      <ellipse cx="120" cy="46" rx="54" ry="56" fill="url(#b_faceGrad)" />
      <ellipse cx="66" cy="50" rx="9" ry="13" fill={SKIN.mid} />
      <ellipse cx="174" cy="50" rx="9" ry="13" fill={SKIN.mid} />
      {/* beard / jaw shadow */}
      <path d="M70 60 Q70 96 120 100 Q170 96 170 60 Q170 90 120 92 Q70 90 70 60 Z" fill={HAIR.base} opacity="0.92" />
      {/* sunglasses */}
      <g>
        <rect x="74" y="36" width="44" height="22" rx="6" fill={GLASS.lens} stroke={GLASS.frame} strokeWidth="3.5" />
        <rect x="122" y="36" width="44" height="22" rx="6" fill={GLASS.lens} stroke={GLASS.frame} strokeWidth="3.5" />
        <path d="M118 45 Q120 42 122 45" stroke={GLASS.frame} strokeWidth="3.5" fill="none" />
        <line x1="74" y1="44" x2="62" y2="48" stroke={GLASS.frame} strokeWidth="3" strokeLinecap="round" />
        <line x1="166" y1="44" x2="178" y2="48" stroke={GLASS.frame} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="86" cy="42" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.35" />
        <ellipse cx="134" cy="42" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.35" />
      </g>
      {/* eyebrows */}
      <path d="M80 30 Q96 24 112 29" stroke={HAIR.base} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M128 29 Q144 24 160 30" stroke={HAIR.base} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <AnimatePresence mode="wait">
        {blinkState ? null : null}
      </AnimatePresence>
      {/* nose */}
      <path d="M114 60 Q120 70 126 60" stroke={SKIN.dark} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* mouth + smile + mustache */}
      <path d="M98 78 Q120 92 142 78 Q132 88 120 88 Q108 88 98 78 Z" fill={LIP.lower} />
      <path d="M98 78 Q109 73 120 76 Q131 73 142 78 Q133 81 120 80 Q107 81 98 78 Z" fill={LIP.upper} />
      <path d="M96 76 Q108 70 120 73 Q132 70 144 76" stroke={HAIR.base} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="120" cy="92" rx="34" ry="14" fill={HAIR.base} opacity="0.9" />
      <path d="M86 90 Q120 100 154 90 Q150 86 120 88 Q90 86 86 90 Z" fill={SKIN.base} opacity="0" />
    </g>
  );
}

function Hair({ bounce = 0 }) {
  return (
    <motion.g animate={{ rotate: bounce, y: bounce * 0.5 }} transition={HAIR_SPRING} style={{ transformOrigin: "120px 18px" }}>
      <ellipse cx="120" cy="14" rx="56" ry="26" fill={HAIR.base} />
      <rect x="64" y="6" width="112" height="36" fill={HAIR.base} />
      {/* spiky tufts */}
      {[
        [70, 8, 84, -10, 96, 8], [92, 4, 106, -14, 118, 4],
        [114, 2, 128, -16, 142, 2], [136, 4, 150, -14, 162, 6],
        [156, 8, 170, -8, 178, 10],
      ].map((p, i) => (
        <path key={i} d={`M${p[0]} ${p[1]} Q${p[2]} ${p[3]} ${p[4]} ${p[5]}`} stroke={HAIR.base} strokeWidth="14" fill="none" strokeLinecap="round" />
      ))}
      {/* side hair */}
      <path d="M64 24 Q56 44 60 64 Q64 76 72 74 Q66 56 70 38 Z" fill={HAIR.base} />
      <path d="M176 24 Q184 44 180 64 Q176 76 168 74 Q174 56 170 38 Z" fill={HAIR.base} />
      <path d="M84 8 Q104 0 120 6" stroke={HAIR.highlight} strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.4" />
    </motion.g>
  );
}

function Headphones() {
  return (
    <g opacity="0.95">
      <path d="M62 36 Q58 -4 120 -8 Q182 -4 178 36" stroke="#2A2A2E" strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="52" y="34" width="18" height="30" rx="8" fill="#2A2A2E" />
      <rect x="170" y="34" width="18" height="30" rx="8" fill="#2A2A2E" />
      <rect x="55" y="38" width="12" height="22" rx="5" fill="#FFE9A0" />
      <rect x="173" y="38" width="12" height="22" rx="5" fill="#FFE9A0" />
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
export default function BoyAvatar({ mood = "idle", size = 200 }) {
  const breathPhase = useBreathing(mood);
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
  } else if (mood === "receive") {
    // arm extended forward to receive something
    leftArmR = -70; headR = -6; bodyY = -2;
  }
 else if (mood === "football") {
  leftLegR = isOdd ? 35 : -15;
  rightLegR = isOdd ? -15 : 35;
  leftArmR = isOdd ? 15 : -10;
  rightArmR = isOdd ? -10 : 15;
  bodyY = isOdd ? -8 : 0;
  headR = isOdd ? 5 : -5;
}

else if (mood === "basketball") {
  rightArmR = isOdd ? -140 : -90;
  leftArmR = isOdd ? 20 : -10;
  bodyY = isOdd ? -15 : -5;
  headR = isOdd ? 8 : -8;
}

else if (mood === "cricket") {
  rightArmR = isOdd ? -120 : -40;
  leftArmR = isOdd ? 60 : 20;
  bodyY = isOdd ? -5 : 0;
  headR = isOdd ? 6 : -6;
}

else if (mood === "volleyball") {
  leftArmR = isOdd ? -150 : -120;
  rightArmR = isOdd ? 150 : 120;
  bodyY = isOdd ? -18 : -8;
  headR = isOdd ? 4 : -4;
}

else if (mood === "chess") {
  headR = isOdd ? 4 : -4;
  bodyY = -2;
  hairBounce = isOdd ? 2 : -2;
}

else if (mood === "carrom") {
  rightArmR = isOdd ? 50 : 20;
  leftArmR = isOdd ? -20 : 0;
  headR = isOdd ? 3 : -3;
}

else if (mood === "shotput") {
  rightArmR = isOdd ? -170 : -100;
  leftArmR = isOdd ? 40 : 10;
  bodyY = isOdd ? -10 : 0;
  headR = isOdd ? 10 : -5;
}

else if (mood === "kabaddi") {
 rightArmR = isOdd ? -120 : -40;
  leftArmR = isOdd ? 60 : 20;
  bodyY = isOdd ? -5 : 0;
  headR = isOdd ? 6 : -6;
}

else if (mood === "running") {
  leftLegR = isOdd ? 40 : -40;
  rightLegR = isOdd ? -40 : 40;

  leftArmR = isOdd ? 40 : -40;
  rightArmR = isOdd ? -40 : 40;

  bodyY = isOdd ? -12 : 0;
  headR = isOdd ? 5 : -5;
}

  return (
    <div style={{ width: size, height: size * 1.35, display: "inline-block", position: "relative" }}>
      <div style={{
        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: size * 0.7, height: 20, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(200,130,90,0.18) 0%, transparent 70%)", filter: "blur(6px)",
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
            <Head blinkState={false} />
            <Hair bounce={hairBounce} />
            <Headphones />
          </motion.g>
        </motion.g>
      </motion.svg>
    </div>
  );
}
