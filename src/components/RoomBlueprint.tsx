"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/site";

// Animated, interactive blueprint of a meeting room for the conference-room planner hero.
// 1 · Line draw (0–2.2 s): walls and dimensions → LED screen, presenter at the lectern, PTZ camera → table
//     → the 12 seats pop in, each with its own tabletop microphone.
// 2 · Ambient: every microphone sends out soft ripples; a signal flows from the laptop to the screen.
// 3 · Hover (or tap) the screen, presenter, camera or a seat to light up its viewing cone, signal path,
//     camera view or microphone pickup zone.
// 4 · Auto-loop: after the drawing the picture holds for 3 s, fades and draws again. The loop waits while
//     the pointer is on the drawing, stops off screen, and is off for visitors who prefer less motion.
// Ripple and signal keyframes: .rb-* in globals.css.

const C1 = "#38BDF8";
const C2 = "#7DD3FC";
const HOT = "#34D399";
const EASE = [0.22, 1, 0.36, 1] as const;
const DRAW = 2.2;
const HOLD = 3;
const FADE = 0.45;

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
const box = { transformBox: "fill-box", transformOrigin: "center" } as const;

// Seats: chair centre, the direction its back faces (away from the table) and its microphone on the table.
type Seat = { x: number; y: number; dx: number; dy: number; mx: number; my: number };
const SEATS: Seat[] = [
  ...[0, 1, 2, 3, 4].map((i) => ({ x: 240 + i * 55, y: 203, dx: 0, dy: -1, mx: 240 + i * 55, my: 245 })),
  ...[0, 1, 2, 3, 4].map((i) => ({ x: 240 + i * 55, y: 387, dx: 0, dy: 1, mx: 240 + i * 55, my: 345 })),
  { x: 183, y: 295, dx: -1, dy: 0, mx: 228, my: 295 },
  { x: 517, y: 295, dx: 1, dy: 0, mx: 472, my: 295 },
];
const seats: Variants = { hidden: {}, show: { transition: { delayChildren: 1.35, staggerChildren: 0.05 } } };
const seat: Variants = {
  hidden: { scale: 0, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 420, damping: 18 } },
};

function backrest(s: Seat) {
  // A short arc on the far side of the chair.
  const r = 17;
  const a = Math.atan2(s.dy, s.dx);
  const p = (t: number) => `${(s.x + Math.cos(a + t) * r).toFixed(1)} ${(s.y + Math.sin(a + t) * r).toFixed(1)}`;
  return `M${p(-0.85)} A${r} ${r} 0 0 1 ${p(0.85)}`;
}

export default function RoomBlueprint({ lang }: { lang: Locale }) {
  const mn = lang === "mn";
  const m = mn ? "м" : "m";
  const [run, setRun] = useState(0);
  const [out, setOut] = useState(false);
  const [hot, setHot] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-loop: draw, hold, fade out, draw again.
  useEffect(() => {
    if (hot || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t1 = setTimeout(() => setOut(true), (DRAW + HOLD) * 1000);
    const t2 = setTimeout(() => {
      setRun((r) => r + 1);
      setOut(false);
    }, (DRAW + HOLD + FADE) * 1000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [run, hot, visible]);

  const on = (k: string) => ({
    onMouseEnter: () => setHot(k),
    onMouseLeave: () => setHot(null),
    onClick: () => setHot((h) => (h === k ? null : k)),
    className: "cursor-pointer",
  });
  const is = (k: string) => hot === k;
  const label = { fill: C2, stroke: "none", fontSize: 13, fontFamily: "var(--font-sans)", letterSpacing: "0.04em" } as const;

  return (
    <div ref={ref} className="relative rounded-[22px] border border-[#1b3350] bg-[#06101D] p-3 shadow-[0_30px_80px_-30px_rgb(56_189_248_/_0.35)] sm:p-5">
      <svg
        key={run}
        viewBox="40 20 680 590"
        fill="none"
        stroke={C1}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="rb h-auto w-full transition-opacity"
        style={{ opacity: out ? 0 : 1, transitionDuration: `${FADE}s` }}
        role="img"
        aria-label={mn ? "Хурлын танхимын төлөвлөгөөний зураг" : "Meeting room plan drawing"}
        onMouseLeave={() => setHot(null)}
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
            <path d="M20 0H0V20" stroke={C2} strokeOpacity="0.07" strokeWidth="0.8" />
          </pattern>
          <linearGradient id="rb-cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C1} stopOpacity="0.22" />
            <stop offset="1" stopColor={C1} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rb-cone-hot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={HOT} stopOpacity="0.4" />
            <stop offset="1" stopColor={HOT} stopOpacity="0.04" />
          </linearGradient>
          <radialGradient id="rb-zone">
            <stop offset="0" stopColor={HOT} stopOpacity="0.28" />
            <stop offset="1" stopColor={HOT} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="40" y="20" width="680" height="590" fill="url(#rb-grid)" stroke="none" />

        <g filter="url(#rb-glow)">
          {/* 1 · walls and dimensions */}
          <motion.path d="M80 90H620V510H80Z" strokeWidth="2.4" {...draw(0, 0.7)} />
          <motion.path d="M80 560H620M80 552v16M620 552v16" stroke={C2} {...draw(0.2, 0.5)} />
          <motion.path d="M650 90V510M642 90h16M642 510h16" stroke={C2} {...draw(0.2, 0.5)} />
          <motion.path d="M80 518v34M620 518v34M628 90h22M628 510h22" stroke={C2} strokeOpacity="0.45" strokeDasharray="2 4" {...fade(0.5)} />

          {/* 2 · LED screen and its viewing cone */}
          <motion.g {...fade(1.95, 0.35)}>
            <path d="M350 76 L250 228 H450 Z" fill={`url(#${is("led") ? "rb-cone-hot" : "rb-cone"})`} stroke="none" />
            <path d="M350 76 L250 228 M350 76 L450 228" stroke={is("led") ? HOT : C1} strokeDasharray="5 6" strokeOpacity="0.85" />
          </motion.g>
          <motion.g initial={{ opacity: 0, scaleX: 0.2 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: 0.5, ease: EASE, delay: 0.6 }} style={box} {...on("led")}>
            <rect x="235" y="52" width="230" height="30" fill="transparent" stroke="none" />
            <rect x="240" y="60" width="220" height="14" rx="2" fill={is("led") ? "rgb(52 211 153 / .35)" : "rgb(56 189 248 / .28)"} stroke={is("led") ? HOT : C1} />
          </motion.g>

          {/* presenter at a lectern with a laptop, top-left */}
          <motion.g {...fade(0.7, 0.45)} {...on("presenter")}>
            <rect x="104" y="100" width="88" height="62" fill="transparent" stroke="none" />
            <ellipse cx="148" cy="112" rx="17" ry="7.5" stroke={is("presenter") ? HOT : C1} fill="rgb(56 189 248 / .12)" />
            <circle cx="148" cy="111" r="6" stroke={is("presenter") ? HOT : C1} fill="rgb(56 189 248 / .3)" />
            <rect x="124" y="124" width="48" height="20" rx="2.5" stroke={is("presenter") ? HOT : C1} fill="rgb(56 189 248 / .08)" />
            <rect x="139" y="130" width="18" height="10" rx="1.5" stroke={is("presenter") ? HOT : C2} strokeWidth="1.2" fill="rgb(125 211 252 / .18)" />
            <path d="M138 129.5h20" stroke={is("presenter") ? HOT : C2} strokeWidth="2" />
          </motion.g>
          {/* laptop → screen signal */}
          <motion.path
            d="M158 129 C 196 129, 210 98, 238 72"
            className="rb-signal"
            stroke={is("presenter") ? HOT : C2}
            strokeWidth={is("presenter") ? 2.2 : 1.4}
            strokeDasharray="4 6"
            {...fade(2.0, 0.3)}
          />

          {/* PTZ camera, top-right, with its field of view */}
          <motion.g {...fade(1.95, 0.35)}>
            <path d="M590 120 L470 236 L560 330 Z" fill={is("ptz") ? "rgb(52 211 153 / .14)" : "rgb(56 189 248 / .06)"} stroke="none" />
            <path d="M590 120 L470 236 M590 120 L560 330" stroke={is("ptz") ? HOT : C1} strokeDasharray="4 6" strokeOpacity="0.75" />
          </motion.g>
          <motion.g {...fade(0.85, 0.4)} {...on("ptz")}>
            <circle cx="598" cy="112" r="22" fill="transparent" stroke="none" />
            <circle cx="598" cy="112" r="11" stroke={is("ptz") ? HOT : C1} fill="rgb(56 189 248 / .18)" />
            <circle cx="594" cy="116" r="4" fill={is("ptz") ? HOT : C1} stroke="none" />
            <path d="M590 120l-9 9" stroke={is("ptz") ? HOT : C1} strokeWidth="2.2" />
          </motion.g>

          {/* 3 · table */}
          <motion.path d="M275 230H425A65 65 0 0 1 425 360H275A65 65 0 0 1 275 230Z" strokeWidth="1.9" fill="rgb(56 189 248 / .04)" {...draw(1.0, 0.45)} />

          {/* 4 · seats: chair with backrest + tabletop microphone */}
          <motion.g variants={seats} initial="hidden" animate="show">
            {SEATS.map((s, i) => {
              const k = `seat-${i}`;
              const c = is(k) ? HOT : C1;
              const x0 = Math.min(s.x, s.mx) - 18;
              const y0 = Math.min(s.y, s.my) - 18;
              return (
                <motion.g key={k} variants={seat} style={box} {...on(k)}>
                  <rect x={x0} y={y0} width={Math.abs(s.x - s.mx) + 36} height={Math.abs(s.y - s.my) + 36} fill="transparent" stroke="none" />
                  {is(k) && <circle cx={s.mx} cy={s.my} r="44" fill="url(#rb-zone)" stroke={HOT} strokeOpacity="0.5" strokeDasharray="3 5" />}
                  <circle cx={s.x} cy={s.y} r="12" stroke={c} fill={is(k) ? "rgb(52 211 153 / .22)" : "rgb(56 189 248 / .14)"} />
                  <path d={backrest(s)} stroke={c} strokeWidth="2.4" />
                  <circle cx={s.mx} cy={s.my} r="3.4" fill={c} stroke="none" />
                  <path d={`M${s.mx - s.dx * 4} ${s.my - s.dy * 4} l${s.dx * 8} ${s.dy * 8}`} stroke={c} strokeWidth="1.2" />
                </motion.g>
              );
            })}
          </motion.g>

          {/* microphone ripples (ambient, after the drawing) */}
          <motion.g {...fade(DRAW, 0.4)} style={{ pointerEvents: "none" }}>
            {SEATS.map((s, i) => (
              <g key={i}>
                {[0, 1].map((j) => (
                  <circle
                    key={j}
                    className="rb-ripple"
                    cx={s.mx}
                    cy={s.my}
                    r="16"
                    stroke={is(`seat-${i}`) ? HOT : C2}
                    strokeWidth="1"
                    style={{ animationDelay: `${(i % 6) * 0.25 + j * 1.1}s` }}
                  />
                ))}
              </g>
            ))}
          </motion.g>
        </g>

        {/* labels */}
        <motion.text x="350" y="46" textAnchor="middle" {...label} {...fade(0.8)}>
          {mn ? "LED / ДЭЛГЭЦ 4.0 м" : "LED / DISPLAY 4.0 m"}
        </motion.text>
        <motion.text x="148" y="178" textAnchor="middle" {...label} fontSize={11.5} {...fade(0.9)}>
          {mn ? "Илтгэгч" : "Presenter"}
        </motion.text>
        <motion.text x="604" y="150" textAnchor="end" {...label} fontSize={12} {...fade(1.0)}>
          {mn ? "PTZ камер" : "PTZ camera"}
        </motion.text>
        <motion.text x="350" y="585" textAnchor="middle" {...label} fontSize={14} {...fade(0.55)}>
          8.4 {m}
        </motion.text>
        <motion.text x="672" y="300" {...label} fontSize={14} transform="rotate(90 672 300)" {...fade(0.55)}>
          6.2 {m}
        </motion.text>
      </svg>
    </div>
  );
}
