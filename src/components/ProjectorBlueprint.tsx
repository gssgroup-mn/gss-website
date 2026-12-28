"use client";

import { motion, type Variants } from "framer-motion";
import { useState } from "react";
import type { Locale } from "@/content/site";
import { useBlueprintLoop } from "@/components/useBlueprintLoop";

// Animated, interactive side-view blueprint for the projector calculator hero.
// 1 · Line draw (0–2.2 s): ceiling and projector → screen and its 1.69 m height → the 7-colour light cone fans
//     out to the screen with the optical axis → throw distance and the 6 viewers pop in.
// 2 · Ambient: light flows along the coloured rays and the axis; the lens and the screen glow breathe.
// 3 · Hover (or tap) the projector, the light cone, the screen or the audience to intensify the rays and the
//     throw ratio, the screen glow, or show the viewers' sightlines.
// 4 · Auto-loop: hold 3 s, fade, draw again (useBlueprintLoop). Keyframes: .pb-* in globals.css.

const C1 = "#38BDF8";
const C2 = "#7DD3FC";
const SPECTRUM = ["#EF4444", "#F97316", "#EAB308", "#22C55E", "#06B6D4", "#3B82F6", "#A855F7"];
const EASE = [0.22, 1, 0.36, 1] as const;
const DRAW = 2.2;
const LENS = { x: 227, y: 150 };
const TOP = 130;
const BOTTOM = 400;
const SCREEN_X = 620;
const RAYS = SPECTRUM.map((c, i) => ({ c, y: TOP + (i * (BOTTOM - TOP)) / (SPECTRUM.length - 1) }));
const VIEWERS = [325, 370, 415, 460, 505, 550];

const draw = (delay: number, duration = 0.6) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration, ease: EASE, delay }, opacity: { duration: 0.12, delay } },
});
const fade = (delay: number, duration = 0.4) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration, ease: EASE, delay },
});
const fromLens = (delay: number, duration = 0.65) => ({
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration, ease: EASE, delay },
  style: { transformBox: "view-box" as const, transformOrigin: `${LENS.x}px ${LENS.y}px` },
});

const hatch: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.012 } } };
const hatchLine: Variants = { hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 0.4, transition: { duration: 0.22 } } };
const rays: Variants = { hidden: {}, show: { transition: { delayChildren: 1.0, staggerChildren: 0.05 } } };
const ray: Variants = { hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1, transition: { duration: 0.5, ease: EASE } } };
const viewers: Variants = { hidden: {}, show: { transition: { delayChildren: 1.75, staggerChildren: 0.06 } } };
const viewer: Variants = {
  hidden: { scale: 0.5, opacity: 0, y: 6 },
  show: { scale: 1, opacity: 1, y: 0, transition: { type: "spring", stiffness: 380, damping: 20 } },
};

export default function ProjectorBlueprint({ lang }: { lang: Locale }) {
  const mn = lang === "mn";
  const m = mn ? "м" : "m";
  const [hot, setHot] = useState<string | null>(null);
  const { ref, run, out, fade: fadeOut } = useBlueprintLoop({ draw: DRAW, paused: hot !== null });
  const on = (k: string) => ({
    onMouseEnter: () => setHot(k),
    onMouseLeave: () => setHot(null),
    onClick: () => setHot((h) => (h === k ? null : k)),
    className: "cursor-pointer",
  });
  const beam = hot === "projector" || hot === "cone";
  const label = { fill: C2, stroke: "none", fontSize: 13, fontFamily: "var(--font-sans)", letterSpacing: "0.04em" } as const;

  return (
    <div ref={ref} className="relative rounded-[22px] border border-[#1b3350] bg-[#06101D] p-3 shadow-[0_30px_80px_-30px_rgb(56_189_248_/_0.35)] sm:p-5">
      <svg
        key={run}
        viewBox="20 40 700 560"
        fill="none"
        stroke={C1}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pb h-auto w-full transition-opacity"
        style={{ opacity: out ? 0 : 1, transitionDuration: `${fadeOut}s` }}
        role="img"
        aria-label={mn ? "Проектор, дэлгэцийн байрлалын зураг" : "Projector and screen layout drawing"}
        onMouseLeave={() => setHot(null)}
      >
        <defs>
          <filter id="pb-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="pb-soft" x="-50%" y="-10%" width="200%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <pattern id="pb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" stroke={C2} strokeOpacity="0.07" strokeWidth="0.8" />
          </pattern>
          {/* Spectrum from top (red) to bottom (violet), across the cone and the screen */}
          <linearGradient id="pb-spectrum" gradientUnits="userSpaceOnUse" x1="0" y1={TOP} x2="0" y2={BOTTOM}>
            {SPECTRUM.map((c, i) => (
              <stop key={c} offset={i / (SPECTRUM.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
          <linearGradient id="pb-fade" gradientUnits="userSpaceOnUse" x1={LENS.x} y1="0" x2={SCREEN_X} y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.35" />
          </linearGradient>
          <mask id="pb-cone-mask">
            <path d={`M${LENS.x} ${LENS.y}L${SCREEN_X} ${TOP}L${SCREEN_X} ${BOTTOM}Z`} fill="url(#pb-fade)" />
          </mask>
          <radialGradient id="pb-lens">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#7DD3FC" stopOpacity="0.55" />
            <stop offset="0.7" stopColor="#A855F7" stopOpacity="0.18" />
            <stop offset="1" stopColor="#EF4444" stopOpacity="0" />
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
          <motion.g {...on("projector")}>
            <rect x="110" y="120" width="130" height="90" fill="transparent" stroke="none" />
            <motion.path
              d="M128 128H208A8 8 0 0 1 216 136V164A8 8 0 0 1 208 172H128A8 8 0 0 1 120 164V136A8 8 0 0 1 128 128Z"
              fill={hot === "projector" ? "rgb(125 211 252 / .2)" : "rgb(56 189 248 / .1)"}
              stroke={hot === "projector" ? C2 : C1}
              {...draw(0.35, 0.4)}
            />
            <motion.circle cx="216" cy="150" r="11" fill="rgb(56 189 248 / .25)" {...fade(0.6, 0.25)} />
          </motion.g>

          {/* 2 · screen and its height */}
          <motion.g {...on("screen")}>
            <rect x="600" y="110" width="50" height="310" fill="transparent" stroke="none" />
            <motion.path d="M620 122H630V408H620Z" fill="rgb(56 189 248 / .22)" stroke={hot === "screen" ? C2 : C1} {...draw(0.6, 0.5)} />
          </motion.g>
          <motion.path d="M660 130V400M652 130h16M652 400h16" stroke={hot === "screen" ? "#ffffff" : C2} {...draw(0.7, 0.45)} />

          {/* 3 · 7-colour light cone */}
          <motion.g {...fade(1.25, 0.6)}>
            <path
              d={`M${LENS.x} ${LENS.y}L${SCREEN_X} ${TOP}L${SCREEN_X} ${BOTTOM}Z`}
              fill="url(#pb-spectrum)"
              mask="url(#pb-cone-mask)"
              stroke="none"
              className="cursor-pointer"
              style={{ opacity: beam ? 0.42 : 0.2, transition: "opacity .3s" }}
              onMouseEnter={() => setHot("cone")}
              onMouseLeave={() => setHot(null)}
              onClick={() => setHot((h) => (h === "cone" ? null : "cone"))}
            />
          </motion.g>
          <motion.g variants={rays} initial="hidden" animate="show" style={{ pointerEvents: "none" }}>
            {RAYS.map((r) => (
              <motion.path key={r.c} d={`M${LENS.x} ${LENS.y}L${SCREEN_X} ${r.y}`} stroke={r.c} strokeWidth={beam ? 1.8 : 1.1} strokeOpacity={beam ? 1 : 0.7} variants={ray} />
            ))}
          </motion.g>
          {/* light flowing along the rays and the axis (ambient) */}
          <motion.g {...fade(DRAW, 0.4)} style={{ pointerEvents: "none" }}>
            {RAYS.map((r, i) => (
              <path
                key={r.c}
                className="pb-flow"
                d={`M${LENS.x} ${LENS.y}L${SCREEN_X} ${r.y}`}
                stroke={r.c}
                strokeWidth={beam ? 2.6 : 1.8}
                strokeDasharray="10 34"
                style={{ animationDelay: `${-i * 0.18}s` }}
              />
            ))}
          </motion.g>
          <g style={{ pointerEvents: "none" }}>
            <motion.g {...fromLens(1.15, 0.6)}>
              <path d={`M${LENS.x} ${LENS.y}L${SCREEN_X} 265`} className="pb-axis" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.2" strokeDasharray="5 6" />
            </motion.g>
          </g>
          {/* multi-colour glow where the light lands on the screen */}
          <motion.g {...fade(1.6, 0.5)} style={{ pointerEvents: "none" }}>
            <rect x="606" y={TOP} width="14" height={BOTTOM - TOP} fill="url(#pb-spectrum)" stroke="none" filter="url(#pb-soft)" className={hot === "screen" ? "" : "pb-breathe"} />
          </motion.g>

          {/* 4 · throw distance, floor, audience */}
          <motion.path d="M216 470H620M216 462v16M620 462v16" stroke={hot === "audience" ? "#ffffff" : C2} {...draw(1.6, 0.5)} />
          <motion.path d="M40 520H700" strokeWidth="2.4" strokeOpacity="0.8" {...draw(1.6, 0.5)} />
          {hot === "audience" && (
            <g stroke="#34D399" strokeDasharray="3 5" strokeOpacity="0.8" style={{ pointerEvents: "none" }}>
              {VIEWERS.map((x) => (
                <path key={x} d={`M${x + 6} 486L${SCREEN_X} 265`} />
              ))}
            </g>
          )}
          <motion.g variants={viewers} initial="hidden" animate="show" fill="rgb(56 189 248 / .15)" {...on("audience")}>
            <rect x="300" y="470" width="275" height="52" fill="transparent" stroke="none" />
            {VIEWERS.map((x) => (
              <motion.g key={x} variants={viewer} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }} stroke={hot === "audience" ? "#34D399" : C1}>
                <circle cx={x} cy="489" r="8" />
                <path d={`M${x - 11} 520V508a11 9 0 0 1 22 0V520`} />
              </motion.g>
            ))}
          </motion.g>
        </g>

        {/* breathing multi-colour lens glow */}
        <motion.g {...fade(1.2, 0.5)} style={{ pointerEvents: "none" }}>
          <circle cx="216" cy="150" r={hot === "projector" ? 34 : 26} fill="url(#pb-lens)" stroke="none" className={hot === "projector" ? "" : "pb-breathe"} />
        </motion.g>

        {/* labels */}
        <motion.text x="120" y="200" {...label} fontSize={12} {...fade(0.5)}>
          5000 lm
        </motion.text>
        <motion.text x="600" y="112" textAnchor="end" {...label} {...fade(0.8)}>
          {mn ? "ДЭЛГЭЦ 3.0 м · 16:9" : "SCREEN 3.0 m · 16:9"}
        </motion.text>
        <motion.text x="684" y="265" {...label} fontSize={14} transform="rotate(90 684 265)" fill={hot === "screen" ? "#ffffff" : C2} {...fade(0.9)}>
          1.69 {m}
        </motion.text>
        <motion.text x="300" y="132" {...label} fontSize={beam ? 13.5 : 12} fill={beam ? "#ffffff" : C2} {...fade(1.4)}>
          Throw 1.4 : 1
        </motion.text>
        <motion.text x="330" y="455" textAnchor="middle" {...label} fontSize={14} fill={hot === "audience" ? "#ffffff" : C2} {...fade(1.8)}>
          {mn ? `Проекцын зай 4.2 ${m}` : `Throw distance 4.2 ${m}`}
        </motion.text>
      </svg>
    </div>
  );
}
