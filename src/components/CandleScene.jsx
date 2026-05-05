// CandleScene.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CandleScene({ onBlow }) {
  const [blown, setBlown] = useState(false);

  function handleBlow() {
    if (blown) return;
    setBlown(true);
    setTimeout(onBlow, 1400);
  }

  return (
    <motion.div
      className="scene candle-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      onClick={handleBlow}
    >
      {/* Stars */}
      <div className="stars-bg" aria-hidden="true">
        {Array.from({ length: 70 }).map((_, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${1.5 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="candle-wrap">
        {/* Ambient glow */}
        <motion.div
          className="candle-glow"
          animate={blown ? { opacity: 0, scale: 0.5 } : { opacity: [0.6, 1, 0.7], scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: blown ? 0 : Infinity, ease: "easeInOut" }}
        />

        {/* Flame */}
        <div className="flame-container">
          <AnimatePresence>
            {!blown && (
              <motion.div
                className="flame"
                initial={{ scaleY: 1 }}
                animate={{
                  scaleX: [1, 0.85, 1, 0.9, 1],
                  scaleY: [1, 1.1, 0.95, 1.05, 1],
                  rotate: [-2, 2, -1, 3, -2],
                }}
                exit={{ scaleY: 0, scaleX: 2, opacity: 0, transition: { duration: 0.5 } }}
                transition={{ duration: 0.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flame-inner" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Smoke after blow */}
          <AnimatePresence>
            {blown && (
              <>
                {[0, 0.2, 0.4].map((delay, i) => (
                  <motion.div
                    key={i}
                    className="smoke-puff"
                    initial={{ opacity: 0.7, y: 0, scaleX: 0.5 }}
                    animate={{ opacity: 0, y: -80 - i * 20, scaleX: 2 + i }}
                    transition={{ duration: 1.5, delay, ease: "easeOut" }}
                    style={{ left: `${45 + i * 3}%` }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Candle body */}
        <div className="candle-body">
          <div className="candle-wick" />
          <div className="wax-drip wax-drip-1" />
          <div className="wax-drip wax-drip-2" />
          <div className="candle-stripe" />
        </div>

        <div className="candle-base" />
      </div>

      {/* Prompt text */}
      <motion.p
        className="touch-hint"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        ✨ Touch the flame… ✨
      </motion.p>
    </motion.div>
  );
}