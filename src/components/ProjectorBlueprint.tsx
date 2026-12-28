"use client";

import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import type { Locale } from "@/content/site";

// Animated side-view blueprint for the projector calculator hero.
// Sequence: 0–0.7 s ceiling, hatching, mount and projector · 0.5–1.1 s screen and its 1.69 m height
// · 0.9–1.6 s the beams reach the screen, the optical axis and the light fill appear
// · 1.4–2.0 s the throw-distance line and the two viewers · then the axis keeps flowing and the lens glows.
// Click the drawing or "Replay" to run it again.

const C1 = "#38BDF8";
const C2 = "#60A5FA";
const EASE = [0.22, 1, 0.36, 1] as const;
const LENS = { x: 216, y: 150 };

const draw = (delay: number, duration = 0.6) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration, ease: EASE, delay }, opacity: { duration: 0.12, delay } },
});
const fade = (delay: number, duration = 0.45) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration, ease: EASE, delay },
});
// Grows out of the lens, for the dashed axis and the light fill.
const fromLens = (delay: number, duration = 0.7) => ({
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration, ease: EASE, delay },
  style: { transformBox: "view-box" as const, transformOrigin: `${LENS.x + 11}px ${LENS.y}px` },
});

const hatch: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.012 } } };
const hatchLine: Variants = { hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 0.4, transition: { duration: 0.25 } } };
const viewers: Variants = { hidden: {}, show: { transition: { delayChildren: 1.55, staggerChildren: 0.12 } } };
const viewer: Variants = {
  hidden: { scale: 0.6, opacity: 0, y: 6 },
  show: { scale: 1, opacity: 1, y: 0, transition: { type: "spring", stiffness: 380, damping: 20 } },
};

export default function ProjectorBlueprint({ lang }: { lang: Locale }) {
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
        className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#1f4a70] bg-[#0a1a2d]/80 px-3 py-1.5 text-[12.5px] font-medium text-[#9fd8ff] backdrop-blur transition-colors hover:border-[#38BDF8] hover:text-white sm:bottom-auto sm:top-4"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v5h5" />
        </svg>
        {mn ? "Дахин зурах" : "Replay"}
      </button>

      <svg
        key={run}
        viewBox="20 40 700 560"
        fill="none"
        stroke={C1}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-auto w-full cursor-pointer"
        onClick={replay}
        role="img"
        aria-label={mn ? "Проектор, дэлгэцийн байрлалын зураг" : "Projector and screen layout drawing"}
      >
        <defs>
          <filter id="pb-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="pb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" stroke={C2} strokeOpacity="0.08" strokeWidth="0.8" />
          </pattern>
          <linearGradient id="pb-light" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={C1} stopOpacity="0.35" />
            <stop offset="1" stopColor={C1} stopOpacity="0.05" />
          </linearGradient>
          <radialGradient id="pb-lens">
            <stop offset="0" stopColor="#bfeaff" stopOpacity="0.9" />
            <stop offset="0.4" stopColor={C1} stopOpacity="0.45" />
            <stop offset="1" stopColor={C1} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="20" y="40" width="700" height="560" fill="url(#pb-grid)" stroke="none" />

        <g filter="url(#pb-glow)">
          {/* 1 · ceiling, hatching, mount, projector */}
          <motion.path d="M40 90H700" strokeWidth="2.4" {...draw(0, 0.55)} />
          <motion.g variants={hatch} initial="hidden" animate="show">
            {Array.from({ length: 22 }, (_, i) => (
              <motion.path key={i} d={`M${50 + i * 30} 90l-14-14`} variants={hatchLine} />
            ))}
          </motion.g>
          <motion.path d="M150 90V128M170 90V128" {...draw(0.25, 0.3)} />
          <motion.path d="M128 128H208A8 8 0 0 1 216 136V164A8 8 0 0 1 208 172H128A8 8 0 0 1 120 164V136A8 8 0 0 1 128 128Z" fill="rgb(56 189 248 / .1)" {...draw(0.35, 0.4)} />
          <motion.circle cx={LENS.x} cy={LENS.y} r="11" fill="rgb(56 189 248 / .25)" {...fade(0.55, 0.25)} />

          {/* 2 · screen and its height */}
          <motion.path d="M620 122H630V408H620Z" fill="rgb(56 189 248 / .25)" {...draw(0.5, 0.6)} />
          <motion.path d="M660 130V400M652 130h16M652 400h16" stroke={C2} {...draw(0.6, 0.5)} />

          {/* 3 · beams, light fill, optical axis */}
          <motion.path d="M227 150L620 130L620 400Z" fill="url(#pb-light)" stroke="none" {...fromLens(0.95, 0.65)} />
          <motion.path d="M227 150L620 130" {...draw(0.9, 0.6)} />
          <motion.path d="M227 150L620 400" {...draw(0.9, 0.6)} />
          <motion.g {...fromLens(1.0, 0.6)}>
            <motion.path
              d="M227 150L620 265"
              strokeDasharray="5 6"
              strokeOpacity="0.85"
              animate={{ strokeDashoffset: [0, -22] }}
              transition={{ duration: 1.1, ease: "linear", repeat: Infinity, delay: 1.6 }}
            />
          </motion.g>

          {/* 4 · throw distance, floor, viewers */}
          <motion.path d="M216 470H620M216 462v16M620 462v16" stroke={C2} {...draw(1.4, 0.55)} />
          <motion.path d="M40 520H700" strokeWidth="2.4" strokeOpacity="0.8" {...draw(1.4, 0.6)} />
          <motion.g variants={viewers} initial="hidden" animate="show" fill="rgb(56 189 248 / .15)">
            {[500, 550].map((x) => (
              <motion.g key={x} variants={viewer} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
                <circle cx={x} cy="488" r="9" />
                <path d={`M${x - 10} 520V506a10 10 0 0 1 20 0V520`} />
              </motion.g>
            ))}
          </motion.g>
        </g>

        {/* lens glow after the drawing */}
        <motion.circle
          cx={LENS.x}
          cy={LENS.y}
          r="26"
          fill="url(#pb-lens)"
          stroke="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.9, 0.45, 0.9] }}
          transition={{ duration: 2.4, times: [0, 0.2, 0.6, 1], ease: "easeInOut", delay: 1.6, repeat: Infinity, repeatType: "mirror" }}
        />

        {/* labels */}
        <motion.text x="120" y="200" {...label} fontSize={12} {...fade(0.5)}>
          5000 lm
        </motion.text>
        <motion.text x="600" y="112" textAnchor="end" {...label} {...fade(0.8)}>
          {mn ? "ДЭЛГЭЦ 3.0 м · 16:9" : "SCREEN 3.0 m · 16:9"}
        </motion.text>
        <motion.text x="684" y="265" {...label} fontSize={14} transform="rotate(90 684 265)" {...fade(0.85)}>
          1.69 {m}
        </motion.text>
        <motion.text x="300" y="132" {...label} fontSize={12} {...fade(1.3)}>
          Throw 1.4 : 1
        </motion.text>
        <motion.text x="330" y="455" textAnchor="middle" {...label} fontSize={14} {...fade(1.7)}>
          {mn ? `Проекцын зай 4.2 ${m}` : `Throw distance 4.2 ${m}`}
        </motion.text>
      </svg>
    </div>
  );
}
