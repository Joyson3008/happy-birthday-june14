// Avatar.jsx — Sports Edition v2.0
// All original moods preserved + 9 sport-specific poses with animated props
// Sports: football | basketball | cricket | volleyball | chess | carrom | shotput | kabaddi | running
// Originals: idle | happy | wave | dance | spin | celebrate

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── SKIN & PALETTE ──────────────────────────────────────────────────────────
const SKIN = {
  base: "#C8825A", mid: "#B87248", dark: "#9A5C38",
  shadow: "#7A4228", highlight: "#E09A72", warm: "#D4906A",
};
const HAIR = { base: "#1A0A06", mid: "#2A1210", highlight: "#3C1C14" };
const CLOTH = {
  top: "#FAFAFA", topShadow: "#E8E8EC",
  jeans: "#3A5A8C", jeansMid: "#2E4A7A", jeansLight: "#4E6EA0",
  shoe: "#F0F0F2", shoeSole: "#D8D8DA", belt: "#5A3A18", buckle: "#C89020",
};
const LIP = { upper: "#8A3050", lower: "#B04060" };
const SPRING = { type: "spring", stiffness: 220, damping: 18 };
const SOFT = { type: "spring", stiffness: 140, damping: 22 };
const HAIR_SPRING = { type: "spring", stiffness: 90, damping: 10 };

// ─── SUBCOMPONENTS ───────────────────────────────────────────────────────────

function Sneakers() {
  return (
    <g>
      <ellipse cx="78" cy="294" rx="34" ry="10" fill="#C8C8CC" opacity="0.35" />
      <rect x="44" y="275" width="66" height="20" rx="9" fill={CLOTH.shoe} />
      <rect x="44" y="275" width="66" height="8" rx="5" fill="#FFFFFF" />
      <rect x="44" y="283" width="66" height="12" rx="5" fill={CLOTH.shoe} />
      <rect x="48" y="288" width="58" height="5" rx="2" fill={CLOTH.shoeSole} />
      <line x1="56" y1="280" x2="68" y2="279" stroke="#DDD" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="58" y1="283" x2="70" y2="282" stroke="#DDD" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M52 283 Q62 278 74 282" stroke="#E0D8F8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="162" cy="294" rx="34" ry="10" fill="#C8C8CC" opacity="0.35" />
      <rect x="130" y="275" width="66" height="20" rx="9" fill={CLOTH.shoe} />
      <rect x="130" y="275" width="66" height="8" rx="5" fill="#FFFFFF" />
      <rect x="130" y="283" width="66" height="12" rx="5" fill={CLOTH.shoe} />
      <rect x="130" y="288" width="66" height="5" rx="2" fill={CLOTH.shoeSole} />
      <line x1="142" y1="280" x2="154" y2="279" stroke="#DDD" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="144" y1="283" x2="156" y2="282" stroke="#DDD" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M138 283 Q148 278 160 282" stroke="#E0D8F8" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Jeans({ leftRotate = 0, rightRotate = 0 }) {
  return (
    <g>
      <rect x="54" y="172" width="132" height="14" rx="5" fill={CLOTH.belt} />
      <rect x="106" y="173" width="28" height="12" rx="3" fill={CLOTH.buckle} />
      <rect x="110" y="176" width="20" height="6" rx="2" fill="#E8A830" />
      <line x1="120" y1="176" x2="120" y2="182" stroke={CLOTH.belt} strokeWidth="1.5" />
      <motion.g style={{ transformOrigin: "86px 186px" }} animate={{ rotate: leftRotate }} transition={SPRING}>
        <path d="M54 186 L44 295 L100 295 L102 186 Z" fill={CLOTH.jeans} />
        <path d="M70 200 Q66 248 64 290" stroke={CLOTH.jeansLight} strokeWidth="3" strokeLinecap="round" opacity="0.5" fill="none" />
        <path d="M88 195 Q86 245 84 285" stroke={CLOTH.jeansMid} strokeWidth="2" strokeLinecap="round" opacity="0.3" fill="none" />
        <rect x="44" y="285" width="56" height="10" rx="3" fill={CLOTH.jeansMid} />
      </motion.g>
      <motion.g style={{ transformOrigin: "154px 186px" }} animate={{ rotate: rightRotate }} transition={SPRING}>
        <path d="M138 186 L140 295 L196 295 L186 186 Z" fill={CLOTH.jeans} />
        <path d="M152 200 Q150 248 150 290" stroke={CLOTH.jeansLight} strokeWidth="3" strokeLinecap="round" opacity="0.5" fill="none" />
        <path d="M170 195 Q172 245 174 285" stroke={CLOTH.jeansMid} strokeWidth="2" strokeLinecap="round" opacity="0.3" fill="none" />
        <rect x="140" y="285" width="56" height="10" rx="3" fill={CLOTH.jeansMid} />
      </motion.g>
      <path d="M102 186 Q120 200 138 186" stroke={CLOTH.jeansMid} strokeWidth="2.5" fill="none" />
    </g>
  );
}

function Torso() {
  return (
    <g>
      <defs>
        <linearGradient id="topGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#F0F0F4" />
        </linearGradient>
        <linearGradient id="jeansGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000033" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#0000FF" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#000033" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKIN.highlight} /><stop offset="100%" stopColor={SKIN.base} />
        </linearGradient>
        <linearGradient id="faceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKIN.highlight} />
          <stop offset="60%" stopColor={SKIN.base} /><stop offset="100%" stopColor={SKIN.mid} />
        </linearGradient>
        <radialGradient id="blushGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9090" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FF9090" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M56 88 L42 186 L198 186 L184 88 Q162 76 120 74 Q78 76 56 88 Z" fill="url(#topGrad)" />
      <path d="M56 88 L42 186 L80 186 L85 88 Z" fill={CLOTH.topShadow} opacity="0.4" />
      <path d="M184 88 L198 186 L160 186 L155 88 Z" fill={CLOTH.topShadow} opacity="0.4" />
      <path d="M92 95 Q96 138 93 182" stroke="#E8E8EE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M148 95 Q144 138 147 182" stroke="#E8E8EE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M120 90 Q122 138 120 182" stroke="#EFEFEF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M86 88 Q120 104 154 88" stroke="#E0E0E4" strokeWidth="2" fill="none" />
    </g>
  );
}

function Arms({ leftRotate = 0, rightRotate = 0 }) {
  return (
    <g>
      <motion.g style={{ transformOrigin: "66px 100px" }} animate={{ rotate: leftRotate }} transition={SPRING}>
        <path d="M56 92 Q28 112 32 148 Q36 162 52 158 L58 120 Z" fill={CLOTH.top} />
        <path d="M58 95 Q30 115 34 150 Q38 164 56 158 Q65 155 64 138 L68 105 Z" fill="url(#skinGrad)" />
        <g>
          <ellipse cx="50" cy="164" rx="12" ry="9" fill={SKIN.base} />
          <path d="M40 160 Q36 152 39 148 Q43 144 46 150" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
          <path d="M45 157 Q42 148 45 144 Q49 140 52 147" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
          <path d="M51 156 Q50 147 53 143 Q57 140 60 147" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
          <path d="M56 158 Q57 149 61 146 Q65 144 66 152" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
          <path d="M38 164 Q32 162 32 156 Q33 150 39 152" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
        </g>
        <path d="M32 148 Q38 165 56 158" stroke="#E8E8EE" strokeWidth="2" fill="none" />
      </motion.g>
      <motion.g style={{ transformOrigin: "174px 100px" }} animate={{ rotate: rightRotate }} transition={SPRING}>
        <path d="M184 92 Q212 112 208 148 Q204 162 188 158 L182 120 Z" fill={CLOTH.top} />
        <path d="M182 95 Q210 115 206 150 Q202 164 184 158 Q175 155 176 138 L172 105 Z" fill="url(#skinGrad)" />
        <g>
          <ellipse cx="190" cy="164" rx="12" ry="9" fill={SKIN.base} />
          <path d="M200 160 Q204 152 201 148 Q197 144 194 150" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
          <path d="M195 157 Q198 148 195 144 Q191 140 188 147" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
          <path d="M189 156 Q190 147 187 143 Q183 140 180 147" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
          <path d="M184 158 Q183 149 179 146 Q175 144 174 152" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
          <path d="M202 164 Q208 162 208 156 Q207 150 201 152" fill={SKIN.base} stroke={SKIN.mid} strokeWidth="0.5" />
        </g>
        <path d="M208 148 Q202 165 184 158" stroke="#E8E8EE" strokeWidth="2" fill="none" />
      </motion.g>
    </g>
  );
}

function Neck() {
  return (
    <g>
      <path d="M102 70 Q102 92 104 96 L136 96 Q138 92 138 70 Z" fill="url(#skinGrad)" />
      <path d="M86 88 Q103 84 120 86 Q137 84 154 88" stroke={SKIN.mid} strokeWidth="1.5" fill="none" opacity="0.25" />
    </g>
  );
}

function Head({ blinkState }) {
  return (
    <g>
      <ellipse cx="120" cy="46" rx="54" ry="56" fill="url(#faceGrad)" />
      <ellipse cx="74" cy="50" rx="12" ry="18" fill={SKIN.mid} opacity="0.15" />
      <ellipse cx="166" cy="50" rx="12" ry="18" fill={SKIN.mid} opacity="0.15" />
      <ellipse cx="66" cy="50" rx="9" ry="13" fill={SKIN.mid} />
      <ellipse cx="174" cy="50" rx="9" ry="13" fill={SKIN.mid} />
      <ellipse cx="68" cy="50" rx="5" ry="8" fill={SKIN.dark} opacity="0.2" />
      <ellipse cx="172" cy="50" rx="5" ry="8" fill={SKIN.dark} opacity="0.2" />
      <path d="M82 30 Q96 25 110 30" stroke={HAIR.base} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M130 30 Q144 25 158 30" stroke={HAIR.base} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <rect x="78" y="35" width="36" height="26" rx="8" fill="none" stroke="#111118" strokeWidth="3.5" />
      <rect x="126" y="35" width="36" height="26" rx="8" fill="none" stroke="#111118" strokeWidth="3.5" />
      <line x1="114" y1="48" x2="126" y2="48" stroke="#111118" strokeWidth="3" />
      <line x1="78" y1="48" x2="66" y2="50" stroke="#111118" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="162" y1="48" x2="174" y2="50" stroke="#111118" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="79" y="36" width="34" height="24" rx="7" fill="#6688FF" opacity="0.06" />
      <rect x="127" y="36" width="34" height="24" rx="7" fill="#6688FF" opacity="0.06" />
      <line x1="83" y1="39" x2="89" y2="39" stroke="#FFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <line x1="131" y1="39" x2="137" y2="39" stroke="#FFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <AnimatePresence mode="wait">
        {blinkState ? (
          <g key="blink">
            <path d="M82 48 Q96 54 110 48" stroke={HAIR.base} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M130 48 Q144 54 158 48" stroke={HAIR.base} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g key="open">
            <ellipse cx="96" cy="48" rx="11" ry="10" fill="#FFFFFF" />
            <ellipse cx="144" cy="48" rx="11" ry="10" fill="#FFFFFF" />
            <ellipse cx="97" cy="49" rx="7" ry="7" fill="#251010" />
            <ellipse cx="145" cy="49" rx="7" ry="7" fill="#251010" />
            <ellipse cx="97" cy="49" rx="5" ry="5" fill="#3A1A10" />
            <ellipse cx="145" cy="49" rx="5" ry="5" fill="#3A1A10" />
            <circle cx="97" cy="49" r="3" fill="#0A0404" />
            <circle cx="145" cy="49" r="3" fill="#0A0404" />
            <circle cx="100" cy="46" r="2.5" fill="#FFFFFF" opacity="0.9" />
            <circle cx="148" cy="46" r="2.5" fill="#FFFFFF" opacity="0.9" />
            <path d="M85 42 Q96 38 107 42" stroke="#1A0808" strokeWidth="2" fill="none" />
            <path d="M133 42 Q144 38 155 42" stroke="#1A0808" strokeWidth="2" fill="none" />
          </g>
        )}
      </AnimatePresence>
      <path d="M114 62 Q120 70 126 62" stroke={SKIN.dark} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="114" cy="65" rx="4" ry="2.5" fill={SKIN.dark} opacity="0.3" />
      <ellipse cx="126" cy="65" rx="4" ry="2.5" fill={SKIN.dark} opacity="0.3" />
      <path d="M100 76 Q110 70 120 74 Q130 70 140 76 Q131 81 120 80 Q109 81 100 76 Z" fill={LIP.upper} />
      <path d="M100 76 Q120 88 140 76 Q132 84 120 85 Q108 84 100 76 Z" fill={LIP.lower} />
      <ellipse cx="120" cy="82" rx="8" ry="2.5" fill="#FFFFFF" opacity="0.15" />
      <path d="M106 80 Q120 88 134 80" stroke="#7A2040" strokeWidth="1" fill="none" opacity="0.4" />
      <ellipse cx="74" cy="62" rx="16" ry="10" fill="url(#blushGrad)" />
      <ellipse cx="166" cy="62" rx="16" ry="10" fill="url(#blushGrad)" />
    </g>
  );
}

function Hair({ bounce = 0 }) {
  return (
    <motion.g
      animate={{ rotate: bounce, y: bounce * 0.5 }}
      transition={HAIR_SPRING}
      style={{ transformOrigin: "120px 20px" }}
    >
      <ellipse cx="120" cy="16" rx="56" ry="28" fill={HAIR.base} />
      <rect x="64" y="8" width="112" height="44" fill={HAIR.base} />
      <ellipse cx="120" cy="8" rx="56" ry="20" fill={HAIR.base} />
      <path d="M66 28 Q44 50 46 82 Q48 98 60 96 Q52 80 56 58 Q58 44 66 36 Z" fill={HAIR.base} />
      <path d="M174 28 Q196 50 194 82 Q192 98 180 96 Q188 80 184 58 Q182 44 174 36 Z" fill={HAIR.base} />
      <path d="M60 96 Q88 110 120 107 Q152 110 180 96 Q172 118 120 114 Q68 118 60 96 Z" fill={HAIR.base} />
      <path d="M82 10 Q104 6 120 10" stroke={HAIR.highlight} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.5" />
      <path d="M90 8 Q108 4 122 8" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.1" />
      <path d="M70 32 Q66 52 68 76" stroke={HAIR.highlight} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.35" />
      <path d="M170 32 Q174 52 172 76" stroke={HAIR.highlight} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.35" />
    </motion.g>
  );
}

// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useBreathing(mood) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const noBreath = ["spin", "dance", "running", "football", "basketball", "kabaddi"];
    if (noBreath.includes(mood)) return;
    const id = setInterval(() => setPhase((p) => (p + 1) % 2), 2200);
    return () => clearInterval(id);
  }, [mood]);
  return phase;
}

function useBlink() {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    function scheduleBlink() {
      const delay = 2500 + Math.random() * 3500;
      return setTimeout(() => {
        setBlink(true);
        setTimeout(() => { setBlink(false); scheduleBlink(); }, 130);
      }, delay);
    }
    const id = scheduleBlink();
    return () => clearTimeout(id);
  }, []);
  return blink;
}

function useDanceTick(mood) {
  const [tick, setTick] = useState(0);
  const activeMoods = ["dance", "celebrate", "running", "football", "kabaddi"];
  useEffect(() => {
    if (!activeMoods.includes(mood)) return;
    const speed = mood === "running" ? 300 : 420;
    const id = setInterval(() => setTick((t) => t + 1), speed);
    return () => clearInterval(id);
  }, [mood]);
  return tick;
}

// ─── MAIN AVATAR ─────────────────────────────────────────────────────────────
export default function Avatar({ mood = "idle", size = 200 }) {
  const breathPhase = useBreathing(mood);
  const blinkState = useBlink();
  const danceTick = useDanceTick(mood);
  const isOddTick = danceTick % 2 === 1;

  let leftLegR = 0, rightLegR = 0;
  let leftArmR = 0, rightArmR = 0;
  let headR = 0, headY = 0;
  let bodyY = 0, bodyScale = 1;
  let hairBounce = 0;

  // ── ORIGINAL MOODS ──
  if (mood === "idle") {
    bodyY = breathPhase === 0 ? 0 : -2;
    bodyScale = breathPhase === 0 ? 1 : 1.01;
  } else if (mood === "happy") {
    bodyY = -5; headR = 4; leftArmR = -8; rightArmR = 8; hairBounce = 3;
  } else if (mood === "wave") {
    headR = -5; rightArmR = -130; hairBounce = -3;
  } else if (mood === "dance") {
    leftLegR = isOddTick ? 18 : -8; rightLegR = isOddTick ? -8 : 18;
    leftArmR = isOddTick ? 28 : -12; rightArmR = isOddTick ? -12 : 28;
    headR = isOddTick ? 6 : -6; bodyY = isOddTick ? -6 : 0;
    bodyScale = isOddTick ? 1.04 : 0.98; hairBounce = isOddTick ? 5 : -5;
  } else if (mood === "spin") {
    hairBounce = 6;
  } else if (mood === "celebrate") {
    leftArmR = isOddTick ? -145 : -120; rightArmR = isOddTick ? 145 : 120;
    headR = isOddTick ? -8 : 8; bodyY = isOddTick ? -10 : -5;
    bodyScale = isOddTick ? 1.06 : 1.02; hairBounce = isOddTick ? -6 : 6;
    leftLegR = isOddTick ? -8 : 5; rightLegR = isOddTick ? 8 : -5;

  // ── SPORTS MOODS ──
  } else if (mood === "football") {
    // Powerful kick — right leg sweeps forward
    rightLegR = isOddTick ? -68 : -55;
    leftLegR = isOddTick ? 12 : 8;
    leftArmR = isOddTick ? -22 : -15;
    rightArmR = isOddTick ? 30 : 20;
    headR = isOddTick ? -8 : -5;
    bodyY = isOddTick ? -6 : -3;
    hairBounce = isOddTick ? -6 : -3;

  } else if (mood === "basketball") {
    // Jump shot — both arms reaching high
    rightArmR = isOddTick ? 138 : 130;
    leftArmR = isOddTick ? -128 : -120;
    bodyY = isOddTick ? -16 : -12;
    rightLegR = isOddTick ? -18 : -12;
    leftLegR = isOddTick ? -18 : -12;
    headR = isOddTick ? 10 : 7;
    bodyScale = isOddTick ? 1.05 : 1.02;
    hairBounce = isOddTick ? 8 : 6;

  } else if (mood === "cricket") {
    // Batting swing — front-on follow-through
    rightArmR = -80;
    leftArmR = 65;
    rightLegR = 18;
    leftLegR = -12;
    headR = -12;
    bodyY = 0;
    hairBounce = 5;

  } else if (mood === "volleyball") {
    // Spike jump — right arm raised, jump
    rightArmR = isOddTick ? 148 : 140;
    leftArmR = isOddTick ? -98 : -90;
    bodyY = isOddTick ? -14 : -10;
    rightLegR = isOddTick ? -15 : -10;
    leftLegR = isOddTick ? 6 : 3;
    headR = isOddTick ? 10 : 8;
    bodyScale = isOddTick ? 1.04 : 1.02;
    hairBounce = isOddTick ? 8 : 6;

  } else if (mood === "chess") {
    // Focused thinking — leaning over board
    leftArmR = -38;
    rightArmR = 12;
    headR = 20;
    bodyY = 10;
    bodyScale = 0.97;
    hairBounce = 2;

  } else if (mood === "carrom") {
    // Flicking striker — hunched forward, arm extended
    rightArmR = 38;
    leftArmR = -12;
    headR = 26;
    bodyY = 12;
    bodyScale = 0.96;
    hairBounce = 1;

  } else if (mood === "shotput") {
    // Power throw — arm extended high at release
    rightArmR = -108;
    leftArmR = 42;
    rightLegR = -18;
    leftLegR = 24;
    headR = -20;
    bodyY = -6;
    hairBounce = -6;

  } else if (mood === "kabaddi") {
    // Wide raiding stance — arms and legs spread
    rightArmR = isOddTick ? 54 : 45;
    leftArmR = isOddTick ? -54 : -45;
    rightLegR = isOddTick ? 30 : 24;
    leftLegR = isOddTick ? -30 : -24;
    headR = isOddTick ? 5 : -5;
    bodyY = isOddTick ? 12 : 8;
    bodyScale = 0.95;
    hairBounce = isOddTick ? 3 : -3;

  } else if (mood === "running") {
    // Full sprint — alternating arms and legs fast
    leftLegR = isOddTick ? 45 : -38;
    rightLegR = isOddTick ? -38 : 45;
    leftArmR = isOddTick ? -55 : 22;
    rightArmR = isOddTick ? 22 : -55;
    headR = isOddTick ? 4 : -4;
    bodyY = isOddTick ? -8 : -4;
    bodyScale = isOddTick ? 1.03 : 0.99;
    hairBounce = isOddTick ? 7 : -7;
  }

  const scale = size / 240;

  return (
    <div style={{ width: size, height: size * 1.35, display: "inline-block", position: "relative" }}>
      <div style={{
        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: size * 0.7, height: 20, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(200,130,90,0.18) 0%, transparent 70%)",
        filter: "blur(6px)",
      }} />
      <motion.svg
        viewBox="0 0 240 324"
        width={size}
        height={size * 1.35}
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: "visible" }}
        animate={
          mood === "spin"
            ? { rotate: [0, 360], transition: { duration: 0.7, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.2 } }
            : {}
        }
      >
        <motion.g
          animate={{ y: bodyY, scaleY: bodyScale, scaleX: bodyScale }}
          transition={SOFT}
          style={{ transformOrigin: "120px 180px" }}
        >
          <ellipse cx="120" cy="310" rx="70" ry="10" fill="#00000015" />
          <Sneakers />
          <Jeans leftRotate={leftLegR} rightRotate={rightLegR} />
          <Torso />
          <Arms leftRotate={leftArmR} rightRotate={rightArmR} />
          <Neck />
          <motion.g
            animate={{ rotate: headR, y: headY }}
            transition={SPRING}
            style={{ transformOrigin: "120px 50px" }}
          >
            <Head blinkState={blinkState} />
            <Hair bounce={hairBounce} />
          </motion.g>
        </motion.g>
      </motion.svg>
    </div>
  );
}