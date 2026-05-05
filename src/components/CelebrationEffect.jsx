// CelebrationEffect.jsx
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const COLORS = ["#ff69b4","#ffd700","#9b59b6","#ff9a6c","#78e8ff","#a8ff78","#ffffff","#ff4da6"];

export default function CelebrationEffect({ onDone }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 180 }, () => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.8) * 16,
      w: 6 + Math.random() * 10,
      h: 3 + Math.random() * 7,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 8,
      gravity: 0.3 + Math.random() * 0.2,
      life: 1,
      decay: 0.007 + Math.random() * 0.006,
    }));

    let frame = 0;
    let animId;

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.rot += p.vr;
        p.life -= p.decay;

        if (p.life <= 0) return;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      frame++;
      if (frame < 220) {
        animId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        onDone();
      }
    }

    draw();
    return () => cancelAnimationFrame(animId);
  }, [onDone]);

  // Spray ring burst
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.div
      className="scene celebrate-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="stars-bg" aria-hidden="true">
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i} className="star" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: `${1 + Math.random() * 3}px`, height: `${1 + Math.random() * 3}px`, animationDelay: `${Math.random() * 4}s`, animationDuration: `${1.5 + Math.random() * 3}s` }} />
        ))}
      </div>

      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }} />

      <div style={{ position: "relative", zIndex: 20, textAlign: "center" }}>
        <motion.div
          className="celebrate-big"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.1 }}
        >
          🎉
        </motion.div>

        <motion.h1
          className="celebrate-title"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        >
          SURPRISE!
        </motion.h1>

        <motion.p
          className="celebrate-sub"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Hip hip hooray! 🥳
        </motion.p>

        {/* Light burst rings */}
        {[1, 2, 3].map((ring) => (
          <motion.div
            key={ring}
            className="light-ring"
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 3 + ring, opacity: 0 }}
            transition={{ duration: 1.2, delay: ring * 0.2, ease: "easeOut" }}
            style={{ width: 80, height: 80, position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", borderRadius: "50%", border: "2px solid #ffd700", pointerEvents: "none" }}
          />
        ))}
      </div>
    </motion.div>
  );
}