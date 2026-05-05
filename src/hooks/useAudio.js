// useAudio.js — Web Audio API sound effects
import { useRef, useState, useCallback } from "react";

export default function useAudio() {
  const ctxRef = useRef(null);
  const [soundOn, setSoundOn] = useState(true);

  function getCtx() {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Resume if suspended (browser policy)
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume();
    }
    return ctxRef.current;
  }

  const playTone = useCallback((freq, duration, type = "sine", vol = 0.12) => {
    if (!soundOn) return;
    try {
      const ctx = getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }, [soundOn]);

  const playBlowOut = useCallback(() => {
    if (!soundOn) return;
    playTone(320, 0.25, "sine", 0.08);
    setTimeout(() => playTone(200, 0.3, "sine", 0.05), 150);
  }, [soundOn, playTone]);

  const playBirthdayJingle = useCallback(() => {
    if (!soundOn) return;
    // "Happy Birthday" melody snippet
    const melody = [
      [261, 0.3], [261, 0.15], [293, 0.45],
      [261, 0.45], [349, 0.45], [330, 0.9],
      [261, 0.3], [261, 0.15], [293, 0.45],
      [261, 0.45], [392, 0.45], [349, 0.9],
      [261, 0.3], [261, 0.15], [523, 0.45],
      [440, 0.45], [349, 0.45], [330, 0.45], [293, 0.9],
    ];
    let t = 0;
    melody.forEach(([f, d]) => {
      setTimeout(() => { if (soundOn) playTone(f, d * 1.1, "triangle", 0.11); }, t * 1000);
      t += d * 0.85;
    });
  }, [soundOn, playTone]);

  const playSlice = useCallback(() => {
    if (!soundOn) return;
    playTone(900, 0.08, "sawtooth", 0.07);
    setTimeout(() => playTone(450, 0.2, "sawtooth", 0.05), 80);
  }, [soundOn, playTone]);

  const playCelebration = useCallback(() => {
    if (!soundOn) return;
    const chord = [523, 659, 784, 1047];
    chord.forEach((f, i) => setTimeout(() => playTone(f, 0.9, "triangle", 0.1), i * 55));
    setTimeout(() => {
      const chord2 = [587, 740, 880, 1175];
      chord2.forEach((f, i) => setTimeout(() => playTone(f, 0.8, "triangle", 0.09), i * 55));
    }, 400);
  }, [soundOn, playTone]);

  const toggleSound = useCallback(() => setSoundOn((s) => !s), []);

  return { soundOn, toggleSound, playBlowOut, playBirthdayJingle, playSlice, playCelebration };
}