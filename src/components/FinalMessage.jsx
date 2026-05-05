// FinalMessage.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Avatar from "./Avatar";

const SPARKLE_COLORS = ["#ffd700", "#ff69b4", "#9b59b6", "#ff9a6c", "#78e8ff", "#a8ff78"];

function Sparkles({ count = 20 }) {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            left: `${10 + Math.random() * 80}%`,
            top: `${5 + Math.random() * 80}%`,
            width: 8 + Math.random() * 10,
            height: 8 + Math.random() * 10,
            borderRadius: "50%",
            background: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
          }}
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.2, 0],
            rotate: [0, 180, 360],
            y: [0, -30 - Math.random() * 40],
          }}
          transition={{
            duration: 1 + Math.random() * 0.8,
            delay: Math.random() * 1.5,
            repeat: Infinity,
            repeatDelay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

export default function FinalMessage({ onReplay }) {
  const [avatarMood, setAvatarMood] = useState("dance");
  const [showMsg, setShowMsg] = useState(false);
  const [showSub, setShowSub] = useState(false);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setAvatarMood("spin"), 1000);
    const t2 = setTimeout(() => { setAvatarMood("wave"); setShowMsg(true); }, 1800);
    const t3 = setTimeout(() => setShowSub(true), 2600);
    const t4 = setTimeout(() => { setAvatarMood("dance"); setShowBtn(true); }, 3400);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      className="scene final-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Background sparkles */}
      <Sparkles count={24} />

      {/* Radial glow behind avatar */}
      <div className="final-glow" />

      {/* Stars */}
      <div className="stars-bg" aria-hidden="true">
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} className="star" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: `${1 + Math.random() * 3}px`, height: `${1 + Math.random() * 3}px`, animationDelay: `${Math.random() * 4}s`, animationDuration: `${1.5 + Math.random() * 3}s` }} />
        ))}
      </div>

      <div className="final-content">
        {/* Avatar with mood animations */}
        <motion.div
          className={`avatar-anim avatar-${avatarMood}`}
          layout
          transition={{ type: "spring", stiffness: 200 }}
        >
          <Avatar mood={avatarMood} size={170} />
        </motion.div>

        {/* Main message */}
        <AnimatePresence>
          {showMsg && (
            <motion.div
              className="final-msg-wrap"
              initial={{ scale: 0.6, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 14 }}
            >
              <p className="final-msg">This is for my friend ❤️</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sub message */}
        <AnimatePresence>
          {showSub && (
            <motion.p
              className="final-sub"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Wishing you all the joy, laughter, and magic this world can hold 🌟
            </motion.p>
          )}
        </AnimatePresence>

        {/* Replay button */}
        <AnimatePresence>
          {showBtn && (
            <motion.button
              className="replay-btn"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              onClick={onReplay}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
            >
              🔁 Replay Experience
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}