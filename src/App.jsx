// App.jsx — Birthday Surprise Website
import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import CandleScene from "./components/CandleScene";
import CakeScene from "./components/CakeScene";
import CelebrationEffect from "./components/CelebrationEffect";
import NotesScene from "./components/NotesScene";
import FinalMessage from "./components/FinalMessage";
import useAudio from "./hooks/useAudio";
import "./App.css";

const SCENES = ["candle", "cake", "celebrate", "notes", "final"];

export default function App() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const { soundOn, toggleSound, playBlowOut, playBirthdayJingle, playSlice, playCelebration } = useAudio();

  useEffect(() => {
    const onMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    function spawnSpark(e) {
      const colors = ["#ff69b4","#ffd700","#9b59b6","#ff9a6c","#78e8ff","#a8ff78"];
      for (let i = 0; i < 7; i++) {
        const el = document.createElement("div");
        el.className = "click-spark";
        const size = 5 + Math.random() * 9;
        const tx = (Math.random() - 0.5) * 80;
        const ty = (Math.random() - 0.5) * 80;
        el.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px;background:${colors[Math.floor(Math.random()*colors.length)]};--tx:${tx}px;--ty:${ty}px;`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 800);
      }
    }
    window.addEventListener("click", spawnSpark);
    return () => window.removeEventListener("click", spawnSpark);
  }, []);

  const goTo = useCallback((idx) => setSceneIdx(idx), []);

  const handleCandleBlow = useCallback(() => {
    playBlowOut();
    setTimeout(() => { playBirthdayJingle(); goTo(1); }, 200);
  }, [playBlowOut, playBirthdayJingle, goTo]);

  const handleSlice = useCallback(() => {
    playSlice();
    setTimeout(() => { playCelebration(); goTo(2); }, 200);
  }, [playSlice, playCelebration, goTo]);

  const handleCelebDone = useCallback(() => goTo(3), [goTo]);
  const handleNotesDone = useCallback(() => goTo(4), [goTo]);
  const handleReplay = useCallback(() => setSceneIdx(0), []);

  const scene = SCENES[sceneIdx];

  return (
    <div className="app-root">
      <div className="cursor-glow" style={{ left: cursorPos.x, top: cursorPos.y }} aria-hidden="true" />
      <button className="sound-btn" onClick={toggleSound} aria-label="Toggle sound">{soundOn ? "🔊" : "🔇"}</button>
      <div className="progress-dots">
        {SCENES.map((_, i) => (
          <div key={i} className={`dot ${i === sceneIdx ? "dot-active" : ""} ${i < sceneIdx ? "dot-done" : ""}`} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        {scene === "candle" && <CandleScene key="candle" onBlow={handleCandleBlow} />}
        {scene === "cake" && <CakeScene key="cake" onSlice={handleSlice} />}
        {scene === "celebrate" && <CelebrationEffect key="celebrate" onDone={handleCelebDone} />}
        {scene === "notes" && <NotesScene key="notes" onDone={handleNotesDone} />}
        {scene === "final" && <FinalMessage key="final" onReplay={handleReplay} />}
      </AnimatePresence>
    </div>
  );
}