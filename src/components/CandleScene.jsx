// CandleScene.jsx — Premium Cinematic Birthday Candle Experience
// Rebuilt with pixel-perfect flame alignment + pure CSS animation system

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── STYLES ───────────────────────────────────────────────────────────────────
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Cinzel:wght@300;400&display=swap');

  :root {
    --flame-gold: #FFD060;
    --flame-orange: #FF7A20;
    --flame-deep: #FF3A00;
    --flame-white: #FFF8E7;
    --wax-cream: #FFF5E0;
    --wax-mid: #EDD9A3;
    --wax-shadow: #C8924A;
    --bg-deep: #080408;
    --bg-warm: #140C02;
    --glow-amber: rgba(255, 180, 40, 0.6);
  }

  * { box-sizing: border-box; }

  @keyframes flicker {
    0%,100% { transform: scaleX(1) scaleY(1) rotate(0deg); }
    10%      { transform: scaleX(0.94) scaleY(1.04) rotate(-1.5deg); }
    20%      { transform: scaleX(1.06) scaleY(0.97) rotate(1deg); }
    30%      { transform: scaleX(0.96) scaleY(1.05) rotate(-0.8deg); }
    45%      { transform: scaleX(1.04) scaleY(0.96) rotate(1.2deg); }
    60%      { transform: scaleX(0.97) scaleY(1.03) rotate(-0.5deg); }
    75%      { transform: scaleX(1.03) scaleY(0.98) rotate(0.7deg); }
    90%      { transform: scaleX(0.98) scaleY(1.02) rotate(-0.3deg); }
  }

  @keyframes flameCore {
    0%,100% { transform: scaleX(1) scaleY(1); opacity: 1; }
    25%      { transform: scaleX(0.88) scaleY(1.08); opacity: 0.95; }
    50%      { transform: scaleX(1.1) scaleY(0.94); opacity: 1; }
    75%      { transform: scaleX(0.92) scaleY(1.06); opacity: 0.97; }
  }

  @keyframes glowPulse {
    0%,100% { opacity: 0.55; transform: scale(1); }
    30%     { opacity: 0.75; transform: scale(1.04); }
    65%     { opacity: 0.62; transform: scale(0.97); }
  }

  @keyframes glowOrb {
    0%,100% { opacity: 0.4; transform: translate(-50%, -50%) scale(1); }
    40%     { opacity: 0.65; transform: translate(-50%, -50%) scale(1.06); }
    70%     { opacity: 0.5; transform: translate(-50%, -50%) scale(0.96); }
  }

  @keyframes smokeRise {
    0%   { opacity: 0; transform: translateX(-50%) translateY(0) scaleX(0.4) scaleX(0.4); }
    15%  { opacity: 0.55; }
    60%  { opacity: 0.35; transform: translateX(calc(-50% + 6px)) translateY(-70px) scaleX(1.8); }
    100% { opacity: 0; transform: translateX(calc(-50% - 4px)) translateY(-130px) scaleX(2.6); }
  }

  @keyframes smokeRise2 {
    0%   { opacity: 0; transform: translateX(-50%) translateY(0) scaleX(0.4); }
    20%  { opacity: 0.45; }
    65%  { opacity: 0.25; transform: translateX(calc(-50% - 8px)) translateY(-80px) scaleX(2); }
    100% { opacity: 0; transform: translateX(calc(-50% + 6px)) translateY(-140px) scaleX(3); }
  }

  @keyframes waxDripDown {
    0%   { height: 0; opacity: 0.9; }
    70%  { height: 28px; opacity: 0.85; }
    100% { height: 32px; opacity: 0.7; }
  }

  @keyframes bokehFloat {
    0%,100% { transform: translateY(0) translateX(0); opacity: 0.25; }
    50%     { transform: translateY(-40px) translateX(8px); opacity: 0.65; }
  }

  @keyframes sparkle {
    0%   { opacity: 0; transform: scale(0) translateY(0); }
    30%  { opacity: 1; transform: scale(1) translateY(-10px); }
    100% { opacity: 0; transform: scale(0.3) translateY(-50px); }
  }

  @keyframes haloRotate {
    from { transform: translate(-50%, -50%) rotate(0deg); }
    to   { transform: translate(-50%, -50%) rotate(360deg); }
  }

  @keyframes textReveal {
    from { opacity: 0; letter-spacing: 0.55em; filter: blur(8px); }
    to   { opacity: 1; letter-spacing: 0.22em; filter: blur(0); }
  }

  @keyframes floatHint {
    0%,100% { transform: translateX(-50%) translateY(0); }
    50%     { transform: translateX(-50%) translateY(-8px); }
  }

  @keyframes dotBounce {
    0%,100% { transform: translateY(0); opacity: 0.5; }
    50%     { transform: translateY(-5px); opacity: 1; }
  }

  @keyframes cardSlideUp {
    from { opacity: 0; transform: translateX(-50%) translateY(30px) scale(0.92); }
    to   { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
  }

  @keyframes wishPop {
    0%  { opacity: 0; transform: scale(0.5) translateY(20px); }
    60% { transform: scale(1.15) translateY(-4px); }
    100%{ opacity: 1; transform: scale(1) translateY(0); }
  }

  @keyframes emberFade {
    0%   { opacity: 1; transform: translateX(-50%) scale(1); }
    100% { opacity: 0; transform: translateX(-50%) scale(0.3); }
  }

  .candle-scene {
    position: relative;
    width: 100%;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background:
      radial-gradient(ellipse at 50% 20%, #2a1400 0%, transparent 55%),
      radial-gradient(ellipse at 20% 80%, #1a0820 0%, transparent 50%),
      radial-gradient(ellipse at 80% 60%, #200a00 0%, transparent 45%),
      #060308;
  }

  .heading-wrap {
    text-align: center;
    margin-bottom: clamp(32px, 8vw, 56px);
    position: relative;
    z-index: 10;
    animation: textReveal 1.6s 0.4s both ease-out;
  }

  .heading-title {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: clamp(30px, 8.5vw, 52px);
    font-weight: 300;
    font-style: italic;
    letter-spacing: 0.22em;
    color: rgba(255, 242, 210, 0.96);
    margin: 0;
    text-shadow:
      0 0 60px rgba(255, 160, 40, 0.55),
      0 0 120px rgba(255, 100, 0, 0.2),
      0 2px 10px rgba(0,0,0,0.7);
  }

  .heading-sub {
    font-family: 'Cinzel', serif;
    font-size: clamp(9px, 2.5vw, 12px);
    letter-spacing: 0.38em;
    color: rgba(255, 195, 90, 0.45);
    margin: 10px 0 0;
    text-transform: uppercase;
    font-weight: 300;
    animation: textReveal 1.6s 1s both ease-out;
  }

  /* ── CANDLE CONTAINER ── */
  .candle-wrap {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
  }

  /* ── FLAME SYSTEM ── */
  .flame-assembly {
    position: relative;
    width: 40px;
    /* flame sits on top of candle - overlap handles alignment */
    margin-bottom: -4px;
    z-index: 20;
    display: flex;
    justify-content: center;
  }

  .flame-outer {
    position: absolute;
    bottom: 0;          /* anchors to wick top */
    left: 20%;
    transform: translateX(-50%);
    width: 52px;
    height: 88px;
    transform-origin: bottom center;
    animation: flicker 1.8s ease-in-out infinite;
  }

  .flame-mid {
    position: absolute;
    bottom: 2px;
    left: 35%;
    transform: translateX(-50%);
    width: 34px;
    height: 68px;
    transform-origin: bottom center;
    animation: flicker 1.4s 0.15s ease-in-out infinite;
  }

  .flame-core {
    position: absolute;
    bottom: 4px;
    left: 40%;
    transform: translateX(-50%);
    width: 18px;
    height: 44px;
    transform-origin: bottom center;
    animation: flameCore 1.1s 0.05s ease-in-out infinite;
  }

  .flame-tip {
    position: absolute;
    bottom: 38px;
    left: 50%;
    transform: translateX(-50%);
    width: 9px;
    height: 16px;
    border-radius: 50% 50% 40% 40%;
    background: radial-gradient(ellipse at 50% 70%, #fff 0%, #fffce0 40%, transparent 100%);
    filter: blur(1px);
    animation: flameCore 0.9s 0.1s ease-in-out infinite;
  }

  .flame-glow {
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: radial-gradient(circle,
      rgba(255, 200, 60, 0.28) 0%,
      rgba(255, 120, 20, 0.14) 40%,
      transparent 70%
    );
    animation: glowPulse 2s ease-in-out infinite;
    pointer-events: none;
  }

  .flame-spacer {
    width: 80px;
    height: 96px; /* reserves space so candle body starts below flame */
    visibility: hidden;
  }

  /* ── SMOKE ── */
  .smoke-wrap {
    position: absolute;
    bottom: 94px; /* sits just above wick top */
    left: 50%;
    width: 4px;
    height: 0;
    pointer-events: none;
    z-index: 25;
  }

  .smoke-puff {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(210,205,230,0.7) 0%, transparent 70%);
    filter: blur(5px);
    transform-origin: bottom center;
  }

  .smoke-puff:nth-child(1) { animation: smokeRise 2.2s 0s ease-out forwards infinite; width: 16px; height: 16px; }
  .smoke-puff:nth-child(2) { animation: smokeRise2 2.4s 0.22s ease-out forwards infinite; width: 24px; height: 24px; }
  .smoke-puff:nth-child(3) { animation: smokeRise 2.0s 0.44s ease-out forwards infinite; width: 12px; height: 12px; }

  .ember-dot {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: radial-gradient(circle, #FF7020 0%, #FF3800 70%, transparent 100%);
    box-shadow: 0 0 8px #FF5010;
    animation: emberFade 3.5s ease-out forwards;
  }

  /* ── CANDLE SVG OVERRIDES ── */
  .candle-svg-wrap {
    position: relative;
    z-index: 10;
    /* bring candle body up so wick aligns with flame base */
  }

  /* ── AMBIENT ORB ── */
  .ambient-orb {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle,
      rgba(255, 148, 30, 0.2) 0%,
      rgba(255, 80, 10, 0.07) 45%,
      transparent 70%
    );
    pointer-events: none;
    z-index: 1;
    animation: glowOrb 3.2s ease-in-out infinite;
  }

  .ambient-table {
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 220px;
    height: 24px;
    background: radial-gradient(ellipse, rgba(255,148,30,0.18) 0%, transparent 70%);
    border-radius: 50%;
    filter: blur(6px);
    pointer-events: none;
    z-index: 2;
    animation: glowPulse 2.8s ease-in-out infinite;
  }

  /* ── HALO ── */
  .halo-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    border: 1px solid rgba(255, 170, 50, 0.1);
    pointer-events: none;
    z-index: 0;
    animation: haloRotate 16s linear infinite;
  }

  .halo-ring::before {
    content: '';
    position: absolute;
    top: 10px; left: 10px; right: 10px; bottom: 10px;
    border-radius: 50%;
    border: 1px dashed rgba(255, 160, 40, 0.06);
  }

  /* ── BOKEH ── */
  .bokeh-field {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }

  .bokeh-dot {
    position: absolute;
    border-radius: 50%;
    animation: bokehFloat var(--dur) var(--delay) ease-in-out infinite;
  }

  /* ── PLATE ── */
  .plate-wrap {
    position: relative;
    z-index: 5;
    margin-top: 2px;
  }

  .plate-disc {
    width: 128px;
    height: 16px;
    border-radius: 50%;
    background: linear-gradient(
      180deg,
      rgba(255,255,255,0.13) 0%,
      rgba(255,255,255,0.04) 100%
    );
    border: 1px solid rgba(255,255,255,0.13);
    backdrop-filter: blur(8px);
    box-shadow:
      0 6px 24px rgba(0,0,0,0.45),
      inset 0 1px 0 rgba(255,255,255,0.18);
    margin: 0 auto;
  }

  /* ── HINT ── */
  .hint-wrap {
    position: absolute;
    bottom: 9%;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    pointer-events: none;
    z-index: 20;
    animation: floatHint 3s ease-in-out infinite;
  }

  .hint-text {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: clamp(13px, 3.8vw, 17px);
    font-weight: 300;
    font-style: italic;
    letter-spacing: 0.18em;
    color: rgba(255, 210, 140, 0.7);
    margin: 0;
    text-shadow: 0 0 20px rgba(255, 160, 40, 0.35);
  }

  .hint-dots { display: flex; justify-content: center; gap: 8px; margin-top: 8px; }
  .hint-dot {
    width: 4px; height: 4px; border-radius: 50%;
    background: rgba(255, 195, 90, 0.65);
    animation: dotBounce 1s ease-in-out infinite;
  }
  .hint-dot:nth-child(2) { animation-delay: 0.18s; }
  .hint-dot:nth-child(3) { animation-delay: 0.36s; }

  /* ── WISH GRANTED ── */
  .wish-wrap {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 40;
    pointer-events: none;
  }

  .wish-star {
    font-size: 52px;
    filter: drop-shadow(0 0 24px rgba(255, 200, 80, 0.9));
    animation: wishPop 0.8s 1s both cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .wish-text {
    font-family: 'Cinzel', serif;
    font-size: clamp(14px, 4vw, 18px);
    font-weight: 300;
    letter-spacing: 0.3em;
    color: rgba(255, 238, 195, 0.95);
    text-transform: uppercase;
    
    text-shadow: 0 0 30px rgba(255, 200, 80, 0.7);
    opacity: 0;
    animation: textReveal 5s 5.6s both ease-out;
  }

  /* ── BOTTOM CARD ── */
  .wish-card {
    position: absolute;
    bottom: 8%;
    left: 50%;
    transform: translateX(-50%);
    width: min(320px, 85vw);
    padding: 22px 26px;
    border-radius: 20px;
    background: rgba(255,255,255,0.055);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(255,255,255,0.11);
    box-shadow:
      0 10px 50px rgba(0,0,0,0.45),
      inset 0 1px 0 rgba(255,255,255,0.1);
    text-align: center;
    z-index: 20;
    opacity: 0;
    animation: cardSlideUp 0.9s 2.4s both cubic-bezier(0.34, 1.2, 0.64, 1);
  }

  .wish-card p {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: clamp(15px, 4.5vw, 18px);
    font-weight: 400;
    color: rgba(255, 233, 195, 0.9);
    margin: 0;
    line-height: 1.7;
    letter-spacing: 0.04em;
  }

  /* ── PRESS RING ── */
  @keyframes pressRing {
    from { transform: translate(-50%,-50%) scale(0.7); opacity: 0.8; }
    to   { transform: translate(-50%,-50%) scale(2.2); opacity: 0; }
  }

  .press-ring {
    position: absolute;
    top: 50%; left: 50%;
    width: 80px; height: 80px;
    border-radius: 50%;
    border: 2px solid rgba(255, 200, 80, 0.55);
    pointer-events: none;
    z-index: 30;
    animation: pressRing 0.9s ease-out forwards;
  }
`;

// ─── BOKEH FIELD ──────────────────────────────────────────────────────────────
const BOKEH_SEEDS = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 4 + Math.random() * 16,
  dur: `${5 + Math.random() * 8}s`,
  delay: `${Math.random() * 6}s`,
  hue: Math.random() > 0.5 ? "255,190,60" : Math.random() > 0.5 ? "255,130,40" : "255,240,160",
  opacity: 0.08 + Math.random() * 0.2,
}));

function BokehField() {
  return (
    <div className="bokeh-field">
      {BOKEH_SEEDS.map((s) => (
        <div
          key={s.id}
          className="bokeh-dot"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            background: `radial-gradient(circle, rgba(${s.hue},${s.opacity + 0.1}) 0%, transparent 70%)`,
            filter: `blur(${2 + s.size * 0.3}px)`,
            "--dur": s.dur,
            "--delay": s.delay,
          }}
        />
      ))}
    </div>
  );
}

// ─── CANDLE SVG ───────────────────────────────────────────────────────────────
function CandleSVG() {
  return (
    <svg
      viewBox="0 0 80 200"
      width="80"
      height="200"
      style={{
        overflow: "visible",
        filter: "drop-shadow(0 6px 28px rgba(0,0,0,0.55)) drop-shadow(0 0 12px rgba(255,160,40,0.12))",
        display: "block",
      }}
    >
      <defs>
        <linearGradient id="cgBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#7A4010" stopOpacity="0.65" />
          <stop offset="12%"  stopColor="#EDD090" />
          <stop offset="38%"  stopColor="#FFF8EE" />
          <stop offset="55%"  stopColor="#FFFAF2" />
          <stop offset="72%"  stopColor="#E8C880" />
          <stop offset="100%" stopColor="#7A3A08" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="cgTop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="#C09050" />
          <stop offset="35%"  stopColor="#EDD490" />
          <stop offset="55%"  stopColor="#FFF4D0" />
          <stop offset="100%" stopColor="#B88040" />
        </linearGradient>
        <linearGradient id="cgDrip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#FFF8EE" />
          <stop offset="100%" stopColor="#E8D0A0" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="cgShine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.42)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <linearGradient id="cgBottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
        </linearGradient>
        <filter id="bodyShadow">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="rgba(0,0,0,0.35)" />
        </filter>
      </defs>

      {/* candle body */}
      <rect x="10" y="28" width="60" height="166" rx="6" fill="url(#cgBody)" filter="url(#bodyShadow)" />

      {/* subtle birthday stripe tints */}
      {[0,1,2,3,4,5,6,7,8,9,10].map((i) => (
        <rect key={i} x="10" y={28 + i * 15.1} width="60" height="7.5"
          fill={i % 2 === 0 ? "rgba(255,100,160,0.055)" : "rgba(130,80,255,0.055)"} rx="0" />
      ))}

      {/* vertical highlight & shadow lines */}
      <line x1="20" y1="28" x2="20" y2="194" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="28" x2="60" y2="194" stroke="rgba(80,40,0,0.14)" strokeWidth="2" strokeLinecap="round" />

      {/* shine strip */}
      <rect x="14" y="28" width="14" height="166" rx="5" fill="url(#cgShine)" opacity="0.65" />

      {/* bottom fade */}
      <rect x="10" y="170" width="60" height="24" rx="0" fill="url(#cgBottom)" />

      {/* top ellipse rim */}
      <ellipse cx="40" cy="29" rx="30" ry="7.5" fill="url(#cgTop)" />
      <ellipse cx="40" cy="27.5" rx="26" ry="5.5" fill="#FFFAF0" opacity="0.85" />

      {/* melted wax pool */}
      <ellipse cx="40" cy="28" rx="21" ry="4.2" fill="#FFFAF4" opacity="0.95" />
      <ellipse cx="40" cy="27.2" rx="15" ry="3" fill="#FFFFFF" opacity="0.55" />

      {/* wax drip 1 (left) */}
      <path d="M21 28 Q17 42 18 58 Q19 70 21 75 Q23 70 23 58 Q23 42 23 28 Z"
        fill="url(#cgDrip)" opacity="0.88" />
      {/* wax drip 2 (right) */}
      <path d="M55 28 Q57 40 58 52 Q58 62 57 66 Q55 62 55 52 Q54 40 54 28 Z"
        fill="url(#cgDrip)" opacity="0.78" />
      {/* wax drip 3 (small center-left) */}
      <path d="M34 28 Q33 36 33 43 Q34 47 35 43 Q35 36 35 28 Z"
        fill="url(#cgDrip)" opacity="0.62" />

      {/* wick — curved slightly */}
      <path d="M40 28 Q40.5 22 41 18 Q41.5 14 40 11"
        stroke="#1E0D02" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* base shadow strip */}
      <rect x="10" y="188" width="60" height="6" rx="0" fill="rgba(0,0,0,0.18)" />
    </svg>
  );
}

// ─── FLAME COMPONENT ─────────────────────────────────────────────────────────
// SVG-based flame layers, all bottom-anchored so they sit on wick
function Flame() {
  return (
    <div style={{ position: "relative", width: 80, height: 96 }}>
      {/* ambient glow behind flame */}
      <div className="flame-glow" />

      {/* outer flame */}
      <div className="flame-outer">
        <svg viewBox="0 0 52 88" width="52" height="88" style={{ overflow: "visible" }}>
          <defs>
            <radialGradient id="fo" cx="50%" cy="88%" r="65%">
              <stop offset="0%"   stopColor="#FF6800" stopOpacity="0.95" />
              <stop offset="55%"  stopColor="#FF3A00" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FF1A00" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M26 86 C10 86 3 68 5 50 C7 34 16 22 20 10 C22 4 24 0 26 0 C28 0 30 4 32 10 C36 22 45 34 47 50 C49 68 42 86 26 86Z"
            fill="url(#fo)" />
        </svg>
      </div>

      {/* mid flame */}
      <div className="flame-mid">
        <svg viewBox="0 0 34 68" width="34" height="68" style={{ overflow: "visible" }}>
          <defs>
            <radialGradient id="fm" cx="50%" cy="82%" r="58%">
              <stop offset="0%"   stopColor="#FFCC00" />
              <stop offset="45%"  stopColor="#FF8800" />
              <stop offset="100%" stopColor="#FF4400" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M17 66 C8 66 3 54 5 42 C7 32 12 22 14 12 C15 7 16 2 17 2 C18 2 19 7 20 12 C22 22 27 32 29 42 C31 54 26 66 17 66Z"
            fill="url(#fm)" />
        </svg>
      </div>

      {/* core bright flame */}
      <div className="flame-core">
        <svg viewBox="0 0 18 44" width="18" height="44" style={{ overflow: "visible" }}>
          <defs>
            <radialGradient id="fc" cx="50%" cy="80%" r="52%">
              <stop offset="0%"   stopColor="#FFFFFF" />
              <stop offset="25%"  stopColor="#FFFFC8" />
              <stop offset="60%"  stopColor="#FFEE50" />
              <stop offset="100%" stopColor="#FFA800" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M9 42 C4 42 1 32 2 24 C3 16 6 8 7.5 3 C8 1 8.5 0 9 0 C9.5 0 10 1 10.5 3 C12 8 15 16 16 24 C17 32 14 42 9 42Z"
            fill="url(#fc)" />
        </svg>
      </div>

      {/* pure white tip */}
      <div className="flame-tip" />
    </div>
  );
}

// ─── MAIN SCENE ───────────────────────────────────────────────────────────────
export default function CandleScene({ onBlow }) {
  const [blown, setBlown] = useState(false);
  const [showSmoke, setShowSmoke] = useState(false);
  const [showEmber, setShowEmber] = useState(false);
  const [showWish, setShowWish] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [showRipple, setShowRipple] = useState(false);
  const longPressRef = useRef(null);

  const triggerBlow = useCallback(() => {
    if (blown) return;
    setBlown(true);
    setShowSmoke(true);
    setShowEmber(true);
    setShowRipple(true);
    setRippleKey((k) => k + 1);
    setTimeout(() => setShowRipple(false), 900);
    setTimeout(() => setShowWish(true), 600);
    setTimeout(() => setShowSmoke(false), 3200);
    setTimeout(() => setShowEmber(false), 3800);
    if (onBlow) setTimeout(onBlow, 3400);
  }, [blown, onBlow]);

  const handlePointerDown = useCallback(() => {
    if (blown) return;
    longPressRef.current = setTimeout(triggerBlow, 600);
  }, [blown, triggerBlow]);

  const handlePointerUp = useCallback(() => {
    clearTimeout(longPressRef.current);
  }, []);

  const handleClick = useCallback(() => {
    clearTimeout(longPressRef.current);
    triggerBlow();
  }, [triggerBlow]);

  return (
    <>
      <style>{STYLES}</style>

      <div className="candle-scene">
        {/* backgrounds */}
        <BokehField />
        {!blown && <div className="halo-ring" />}
        {!blown && <div className="ambient-orb" />}

        {/* heading */}
        <div className="heading-wrap">
          <h1 className="heading-title">Make a Wish</h1>
          <p className="heading-sub">✦ &nbsp; close your eyes &nbsp; ✦</p>
        </div>

        {/* candle assembly */}
        <div
          className="candle-wrap"
          onClick={handleClick}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          style={{ opacity: 1, transition: "transform 0.1s", transform: "scale(1)" }}
        >
          {showRipple && (
            <div
              key={rippleKey}
              className="press-ring"
              style={{ position: "absolute", top: "50%", left: "50%" }}
            />
          )}

          {/* FLAME — positioned above candle, anchored at bottom (wick tip) */}
          {!blown && (
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              style={{
                transformOrigin: "bottom center",
                marginBottom: -4,  /* overlap so flame base meets wick */
                position: "relative",
                zIndex: 20,
              }}
            >
              <Flame />
            </motion.div>
          )}

          {/* flame extinguish exit */}
          {blown && (
            <motion.div
              initial={{ scaleX: 1, scaleY: 1, opacity: 1 }}
              animate={{ scaleX: 2.5, scaleY: 0, opacity: 0, x: 10 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.6, 1] }}
              style={{
                transformOrigin: "bottom center",
                marginBottom: -4,
                position: "relative",
                zIndex: 20,
                height: 96,
              }}
            >
              <Flame />
            </motion.div>
          )}

          {/* SMOKE — appears after blow, anchored at wick */}
          {showSmoke && (
            <div
              className="smoke-wrap"
              style={{
                position: "absolute",
                /* align with wick tip: candle top at ~28px from top of SVG */
                /* flame-assembly h=96, candle SVG starts after, wick tip ≈ 11px from SVG top */
                bottom: "auto",
                top: blown ? "calc(50% - 90px)" : 0,
                left: "50%",
                zIndex: 25,
              }}
            >
              <div className="smoke-puff" />
              <div className="smoke-puff" />
              <div className="smoke-puff" />
              {showEmber && <div className="ember-dot" style={{ transform: "translateX(-50%)" }} />}
            </div>
          )}

          {/* CANDLE BODY */}
          <motion.div
            className="candle-svg-wrap"
            initial={{ scaleY: 0, opacity: 0, y: 30 }}
            animate={{ scaleY: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 110, damping: 18 }}
            style={{ transformOrigin: "bottom center" }}
          >
            <CandleSVG />
          </motion.div>

          {/* plate */}
          <div className="plate-wrap">
            <div className="ambient-table" />
            <div className="plate-disc" />
          </div>
        </div>

        {/* hint */}
        {!blown && (
          <div className="hint-wrap">
            <p className="hint-text">tap the flame</p>
            <div className="hint-dots">
              <div className="hint-dot" />
              <div className="hint-dot" />
              <div className="hint-dot" />
            </div>
          </div>
        )}

        {/* wish granted */}
        {showWish && (
          <div className="wish-wrap">
            <div className="wish-star">✨</div>
            <div className="wish-text">Wish Granted</div>
          </div>
        )}

        {/* bottom card */}
        {blown && (
          <div className="wish-card">
            <p>May everything you wished for<br />find its way to you 🌙</p>
          </div>
        )}
      </div>
    </>
  );
}