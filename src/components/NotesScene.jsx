// NotesScene.jsx
import { motion } from "framer-motion";
import Avatar from "./Avatar";

const NOTES = [
  { emoji: "🥳", text: "Another year older, another year of being absolutely fabulous! (And yes, you were already fabulous enough.)", type: "love" },
  { emoji: "😂", text: "I Googled 'best person in the world' and somehow YOUR face appeared. I'm not even joking… okay, maybe slightly.", type: "funny" },
  { emoji: "💫", text: "Your smile could literally charge my phone. Scientists should study it.", type: "personal" },
  { emoji: "🎀", text: "You're the kind of friend who makes ordinary days feel like celebrations. Today it's official — the world is infinitely better with you in it.", type: "love" },
  { emoji: "✨", text: "May this year bring you everything your heart desires — and also free WiFi wherever you go.", type: "funny" },
  { emoji: "🌸", text: "Thank you for being my person. The one I call when things are great, and the one I call when I need someone real. You always know.", type: "personal" },
];

const typeColors = {
  love: { border: "rgba(255,150,200,0.3)", bg: "rgba(255,100,150,0.06)", accent: "#ff69b4" },
  funny: { border: "rgba(255,230,100,0.35)", bg: "rgba(255,220,80,0.07)", accent: "#ffd700" },
  personal: { border: "rgba(150,255,200,0.3)", bg: "rgba(100,255,180,0.06)", accent: "#78e8c8" },
};

export default function NotesScene({ onDone }) {
  return (
    <motion.div
      className="scene notes-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="stars-bg" aria-hidden="true">
        {Array.from({ length: 50 }).map((_, i) => (
          <span key={i} className="star" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: `${1 + Math.random() * 2.5}px`, height: `${1 + Math.random() * 2.5}px`, animationDelay: `${Math.random() * 4}s`, animationDuration: `${2 + Math.random() * 3}s` }} />
        ))}
      </div>

      <div className="notes-scroll">
        <motion.div
          className="notes-header"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="avatar-small-wrap">
            <Avatar mood="dance" size={110} />
          </div>
          <h2 className="notes-title">💌 A Few Things About You…</h2>
        </motion.div>

        <div className="notes-grid">
          {NOTES.map((note, i) => {
            const color = typeColors[note.type];
            return (
              <motion.div
                key={i}
                className="note-card"
                style={{
                  borderColor: color.border,
                  background: color.bg,
                  "--accent": color.accent,
                }}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.35, type: "spring", stiffness: 180 }}
              >
                <span className="note-emoji">{note.emoji}</span>
                <p className="note-text">{note.text}</p>
                <div className="note-accent-bar" />
              </motion.div>
            );
          })}
        </div>

        <motion.button
          className="next-btn"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + NOTES.length * 0.35 + 0.4 }}
          onClick={onDone}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          See the final surprise 💖
        </motion.button>
      </div>
    </motion.div>
  );
}