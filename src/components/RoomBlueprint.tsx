"use client";

import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import type { Locale } from "@/content/site";

// Animated blueprint of a meeting room for the conference-room planner hero.
// Sequence: 0–0.8 s walls and dimension lines draw in · 0.6–1.2 s table outline, LED screen and PTZ camera
// · 1.0–1.6 s the 12 chairs pop in one after another · 1.5–2.2 s the viewing cone opens and the
// microphone rings spread, then the rings keep a slow pulse. Click the drawing or "Replay" to run it again.

const C1 = "#38BDF8";
const C2 = "#60A5FA";
const EASE = [0.22, 1, 0.36, 1] as const;

const draw = (delay: number, duration = 0.8) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration, ease: EASE, delay }, opacity: { duration: 0.15, delay } },
});
const fade = (delay: number, duration = 0.5) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration, ease: EASE, delay },
});

const chairs: Variants = { hidden: {}, show: { transition: { delayChildren: 1.0, staggerChildren: 0.05 } } };
const chair: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 420, damping: 18 } },
};
const pop = { transformBox: "fill-box", transformOrigin: "center" } as const;

// Chair positions: 5 above the table, 5 below, one at each end.
const CHAIRS: [number, number][] = [
  ...[0, 1, 2, 3, 4].map((i) => [240 + i * 55, 205] as [number, number]),
  ...[0, 1, 2, 3, 4].map((i) => [240 + i * 55, 385] as [number, number]),
  [185, 295],
  [515, 295],
];

export default function RoomBlueprint({ lang }: { lang: Locale }) {
  const mn = lang === "mn";
  const m = mn ? "м" : "m";
  const [run, setRun] = useState(0);
  const replay = () => setRun((r) => r + 1);
  const label = { fill: C1, stroke: "none", fontSize: 13, fontFamily: "var(--font-sans)", letterSpacing: "0.04em" } as const;

  return (
    <div className="relative rounded-[22px] border border-[#1b3350] bg-[#06101D] p-3 shadow-[0_30px_80px_-30px_rgb(56_189_248_/_0.35)] sm:p-5">
      <button
        type="button"
        onClick={replay}
        className="absolute bottom-4 right-4 z-10 inline-flex sm:bottom-auto sm:top-4 items-center gap-1.5 rounded-full border border-[#1f4a70] bg-[#0a1a2d]/80 px-3 py-1.5 text-[12.5px] font-medium text-[#9fd8ff] backdrop-blur transition-colors hover:border-[#38BDF8] hover:text-white"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v5h5" />
        </svg>
        {mn ? "Дахин зурах" : "Replay"}
      </button>

      <svg
        key={run}
        viewBox="40 20 680 590"
        fill="none"
        stroke={C1}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-auto w-full cursor-pointer"
        onClick={replay}
        role="img"
        aria-label={mn ? "Хурлын танхимын төлөвлөгөөний зураг" : "Meeting room plan drawing"}
      >
        <defs>
          <filter id="rb-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="rb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" stroke={C2} strokeOpacity="0.08" strokeWidth="0.8" />
          </pattern>
          <linearGradient id="rb-cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C1} stopOpacity="0.22" />
            <stop offset="1" stopColor={C1} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="40" y="20" width="680" height="590" fill="url(#rb-grid)" stroke="none" />

        <g filter="url(#rb-glow)">
          {/* 1 · walls and dimension lines */}
          <motion.path d="M80 90H620V510H80Z" strokeWidth="2.4" {...draw(0)} />
          <motion.path d="M80 560H620M80 552v16M620 552v16" stroke={C2} {...draw(0.15, 0.65)} />
          <motion.path d="M650 90V510M642 90h16M642 510h16" stroke={C2} {...draw(0.15, 0.65)} />
          <motion.path d="M80 518v34M620 518v34M628 90h22M628 510h22" stroke={C2} strokeOpacity="0.5" strokeDasharray="2 4" {...fade(0.4)} />

          {/* 2 · table, screen, camera */}
          <motion.path d="M275 230H425A65 65 0 0 1 425 360H275A65 65 0 0 1 275 230Z" strokeWidth="1.9" {...draw(0.6, 0.6)} />
          <motion.rect
            x="230"
            y="60"
            width="240"
            height="14"
            rx="2"
            fill="rgb(56 189 248 / .28)"
            initial={{ opacity: 0, scaleX: 0.2 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.65 }}
            style={pop}
          />
          <motion.g {...fade(0.8, 0.45)}>
            <path d="M600 110l-30 22" />
            <circle cx="604" cy="106" r="8" fill="rgb(56 189 248 / .2)" />
            <circle cx="604" cy="106" r="3" fill={C1} stroke="none" />
          </motion.g>

          {/* 3 · chairs */}
          <motion.g variants={chairs} initial="hidden" animate="show" fill="rgb(56 189 248 / .16)">
            {CHAIRS.map(([x, y]) => (
              <motion.circle key={`${x}-${y}`} cx={x} cy={y} r="14" variants={chair} style={pop} />
            ))}
          </motion.g>

          {/* 4 · viewing cone and microphone rings */}
          <motion.g initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: 1, scaleY: 1 }} transition={{ duration: 0.7, ease: EASE, delay: 1.5 }} style={{ transformBox: "view-box", transformOrigin: "350px 76px" }}>
            <path d="M350 76 L250 220 H450 Z" fill="url(#rb-cone)" stroke="none" />
            <path d="M350 76 L250 220 M350 76 L450 220" strokeDasharray="5 6" strokeOpacity="0.85" />
          </motion.g>
          <motion.circle cx="350" cy="295" r="10" fill="rgb(56 189 248 / .25)" {...fade(1.5, 0.3)} />
          {[30, 55].map((r, i) => (
            <motion.circle
              key={r}
              cx="350"
              cy="295"
              r={r}
              strokeDasharray={i ? "3 7" : "3 5"}
              strokeOpacity={i ? 0.6 : 0.9}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 1.6 + i * 0.1 }}
              style={pop}
            />
          ))}
          {/* ambient pulse after the drawing */}
          <motion.circle
            cx="350"
            cy="295"
            r="55"
            stroke={C2}
            strokeWidth="1.2"
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: [0.55, 0.55, 1.3], opacity: [0, 0.7, 0] }}
            transition={{ duration: 2.6, times: [0, 0.05, 1], ease: "easeOut", delay: 2.2, repeat: Infinity, repeatDelay: 0.4 }}
            style={pop}
          />
        </g>

        {/* labels */}
        <motion.text x="350" y="50" textAnchor="middle" {...label} {...fade(0.75)}>
          {mn ? "LED / ДЭЛГЭЦ 4.0 м" : "LED / DISPLAY 4.0 m"}
        </motion.text>
        <motion.text x="548" y="152" {...label} fontSize={12} {...fade(0.9)}>
          {mn ? "PTZ камер" : "PTZ camera"}
        </motion.text>
        <motion.text x="350" y="585" textAnchor="middle" {...label} fontSize={14} {...fade(0.5)}>
          8.4 {m}
        </motion.text>
        <motion.text x="672" y="300" {...label} fontSize={14} transform="rotate(90 672 300)" {...fade(0.5)}>
          6.2 {m}
        </motion.text>
      </svg>
    </div>
  );
}
