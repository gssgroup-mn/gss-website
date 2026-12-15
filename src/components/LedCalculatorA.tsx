"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/content/site";
import { href } from "@/lib/i18n";

// Design A LED calculator: geometry only (cabinet count, real size, resolution, viewing distance).
// Weight, power and brightness depend on the exact product and go into the quotation.
type Env = "indoor" | "outdoor";
const CABS = [
  { id: "500x500", w: 500, h: 500, env: ["indoor", "outdoor"] as Env[] },
  { id: "500x1000", w: 500, h: 1000, env: ["indoor", "outdoor"] as Env[] },
  { id: "640x480", w: 640, h: 480, env: ["indoor"] as Env[] },
  { id: "960x960", w: 960, h: 960, env: ["outdoor"] as Env[] },
];
const PITCH: Record<Env, number[]> = { indoor: [1.2, 1.5, 1.9, 2.5, 2.9, 3.9], outdoor: [3.9, 4.8, 6.6, 8, 10] };
/** Pitches made for one cabinet size, set by GSS's senior engineer. They replace the environment's list. */
const CAB_PITCH: Record<string, number[]> = { "960x960": [2.5, 3, 4, 6, 8] };
const pitchesFor = (env: Env, cabId: string) => (env === "outdoor" && CAB_PITCH[cabId]) || PITCH[env];

const L = {
  env: { mn: "Орчин", en: "Environment" },
  indoor: { mn: "Дотор", en: "Indoor" },
  outdoor: { mn: "Гадна", en: "Outdoor" },
  size: { mn: "Хүссэн хэмжээ, м", en: "Wanted size, m" },
  width: { mn: "Өргөн", en: "Width" },
  height: { mn: "Өндөр", en: "Height" },
  cab: { mn: "Кабинет, мм", en: "Cabinet, mm" },
  pitch: { mn: "Pixel pitch, мм", en: "Pixel pitch, mm" },
  real: { mn: "Бодит хэмжээ", en: "Actual size" },
  count: { mn: "Кабинет", en: "Cabinets" },
  res: { mn: "Нягтрал", en: "Resolution" },
  area: { mn: "Талбай", en: "Area" },
  near: { mn: "Хамгийн ойр үзэх зай", en: "Closest viewing distance" },
  best: { mn: "Тохиромжтой зай", en: "Comfortable distance" },
  pcs: { mn: "ширхэг", en: "pcs" },
  note: {
    mn: "Жин, цахилгаан зарцуулалт, гэрэлтэлт нь тухайн бүтээгдэхүүнээс хамаарах тул үнийн саналд тусгана.",
    en: "Weight, power and brightness depend on the exact product and are given in the quotation.",
  },
  quote: { mn: "Энэ хэмжээгээр үнийн санал авах", en: "Request a quote for this size" },
  person: { mn: "1.75 м өндөр хүн (харьцуулах)", en: "A 1.75 m person, for scale" },
};

export default function LedCalculatorA({ lang }: { lang: Locale }) {
  const tt = (x: { mn: string; en: string }) => x[lang];
  const [env, setEnv] = useState<Env>("indoor");
  const [w, setW] = useState(6);
  const [h, setH] = useState(3.5);
  const [cabId, setCab] = useState("500x500");
  const [pitchSel, setPitch] = useState(2.5);

  const cabs = CABS.filter((c) => c.env.includes(env));
  const cab = cabs.find((c) => c.id === cabId) ?? cabs[0];
  const pitches = pitchesFor(env, cab.id);
  const pitch = pitches.includes(pitchSel) ? pitchSel : pitches[Math.min(pitches.length - 1, env === "indoor" ? 3 : 2)];
  const cols = Math.max(1, Math.round((w * 1000) / cab.w));
  const rows = Math.max(1, Math.round((h * 1000) / cab.h));
  const rw = (cols * cab.w) / 1000;
  const rh = (rows * cab.h) / 1000;
  const pxW = cols * Math.round(cab.w / pitch);
  const pxH = rows * Math.round(cab.h / pitch);
  // Drawing space in metres: the wall at x 0…rw, the floor at y = H0, the person to the right.
  const H0 = Math.max(rh, 1.75);
  const fs = Math.max(rw + 1.4, H0) / 24; // label size, so text stays readable at any wall size
  const px = rw + Math.max(0.6, fs * 1.5); // the person's left edge: clear of the wall and its label
  const W0 = px + Math.max(0.8, 0.25 + fs * 1.4); // room for the person and the "1.75 м" label
  const mL = fs * 2.4;
  const mT = fs * 2.2;
  const vbX = -mL;
  const vbY = -mT;
  const vbW = W0 + mL;
  const vbH = H0 + mT + 0.15;
  const top = H0 - rh;
  const tick = fs * 0.35;
  const dim = "#cfe7ff";
  const step = (set: (f: (v: number) => number) => void, d: number) => () => set((v) => Math.min(30, Math.max(1, +(v + d).toFixed(1))));

  const res = [
    { k: tt(L.real), v: `${rw.toFixed(2)} × ${rh.toFixed(2)} м` },
    { k: tt(L.count), v: `${cols * rows} ${tt(L.pcs)} (${cols} × ${rows})` },
    { k: tt(L.res), v: `${pxW} × ${pxH} px` },
    { k: tt(L.area), v: `${(rw * rh).toFixed(1)} м²` },
    { k: tt(L.near), v: `≈ ${pitch} м` },
    { k: tt(L.best), v: `≈ ${(pitch * 2).toFixed(1)}–${(pitch * 3).toFixed(1)} м` },
  ];

  const card = "rounded-2xl border border-line bg-surface p-6";
  const label = "mb-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-steel";
  const opt = (on: boolean) =>
    `min-h-11 rounded-lg border px-3.5 py-2.5 text-[15px] font-medium transition-colors ${on ? "border-brand bg-brand text-white" : "border-white/20 bg-transparent text-ink hover:border-white/50"}`;
  const stepBtn = "h-11 w-11 rounded-lg border border-white/20 text-xl hover:border-white/50";

  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
        <div className={card}>
          <p className={label}>{tt(L.env)}</p>
          <div className="flex gap-2">
            {(["indoor", "outdoor"] as Env[]).map((e) => (
              <button key={e} type="button" className={opt(e === env)} aria-pressed={e === env} onClick={() => setEnv(e)}>
                {tt(L[e])}
              </button>
            ))}
          </div>
        </div>
        <div className={card}>
          <p className={label}>{tt(L.size)}</p>
          {[
            { lab: L.width, v: w, set: setW },
            { lab: L.height, v: h, set: setH },
          ].map((r) => (
            <div key={r.lab.en} className="mb-2.5 flex items-center justify-between gap-2 last:mb-0">
              <span className="w-16 text-steel">{tt(r.lab)}</span>
              <button type="button" aria-label={`${tt(r.lab)} −`} onClick={step(r.set, -0.5)} className={stepBtn}>
                −
              </button>
              <span className="min-w-20 text-center font-display text-[26px] font-semibold" aria-live="polite">
                {r.v.toFixed(1)}
              </span>
              <button type="button" aria-label={`${tt(r.lab)} +`} onClick={step(r.set, 0.5)} className={stepBtn}>
                +
              </button>
            </div>
          ))}
        </div>
        <div className={card}>
          <p className={label}>{tt(L.cab)}</p>
          <div className="flex flex-wrap gap-2">
            {cabs.map((c) => (
              <button key={c.id} type="button" className={opt(c.id === cab.id)} aria-pressed={c.id === cab.id} onClick={() => setCab(c.id)}>
                {c.w}×{c.h}
              </button>
            ))}
          </div>
        </div>
        <div className={card}>
          <p className={label}>{tt(L.pitch)}</p>
          <div className="flex flex-wrap gap-2">
            {pitches.map((p) => (
              <button key={p} type="button" className={opt(p === pitch)} aria-pressed={p === pitch} onClick={() => setPitch(p)}>
                P{p}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-5">
        <div className="overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_50%_100%,#16202c,#0c1016_70%)] px-6 pb-6 pt-8">
          <svg viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`} className="block h-[320px] w-full" preserveAspectRatio="xMidYMax meet" role="img" aria-label={`${rw.toFixed(2)} × ${rh.toFixed(2)} м`}>
            <rect x="0" y={top} width={rw} height={rh} fill="#0d2236" stroke="#7cc6ff" strokeWidth={vbH / 150} />
            {Array.from({ length: cols - 1 }, (_, k) => (
              <line key={`c${k}`} x1={((k + 1) * cab.w) / 1000} x2={((k + 1) * cab.w) / 1000} y1={top} y2={H0} stroke="#2f7fc0" strokeWidth={vbH / 400} />
            ))}
            {Array.from({ length: rows - 1 }, (_, k) => (
              <line key={`r${k}`} x1="0" x2={rw} y1={top + ((k + 1) * cab.h) / 1000} y2={top + ((k + 1) * cab.h) / 1000} stroke="#2f7fc0" strokeWidth={vbH / 400} />
            ))}

            {/* Width, above the screen */}
            <g stroke={dim} strokeWidth={fs / 14}>
              <line x1="0" x2={rw} y1={top - fs * 0.7} y2={top - fs * 0.7} />
              <line x1="0" x2="0" y1={top - fs * 0.7 - tick} y2={top - fs * 0.7 + tick} />
              <line x1={rw} x2={rw} y1={top - fs * 0.7 - tick} y2={top - fs * 0.7 + tick} />
            </g>
            <text x={rw / 2} y={top - fs * 1.05} fontSize={fs} fill={dim} textAnchor="middle" fontWeight="600">
              {rw.toFixed(2)} м
            </text>

            {/* Height, beside the screen */}
            <g stroke={dim} strokeWidth={fs / 14}>
              <line x1={-fs * 0.7} x2={-fs * 0.7} y1={top} y2={H0} />
              <line x1={-fs * 0.7 - tick} x2={-fs * 0.7 + tick} y1={top} y2={top} />
              <line x1={-fs * 0.7 - tick} x2={-fs * 0.7 + tick} y1={H0} y2={H0} />
            </g>
            <text x={-fs * 1.05} y={top + rh / 2} fontSize={fs} fill={dim} textAnchor="middle" fontWeight="600" transform={`rotate(-90 ${-fs * 1.05} ${top + rh / 2})`}>
              {rh.toFixed(2)} м
            </text>

            {/* Floor */}
            <line x1={-mL} x2={W0} y1={H0} y2={H0} stroke="#2a3542" strokeWidth={fs / 16} />

            {/* A 1.75 m person for scale: drawn 50 × 175 units = 0.5 × 1.75 m */}
            <g transform={`translate(${px} ${H0 - 1.75}) scale(0.01)`} aria-label={tt(L.person)} fill="#9aa6b4">
              <ellipse cx="25" cy="11" rx="8.5" ry="10.5" />
              <rect x="21.5" y="20" width="7" height="7" rx="2" />
              <path d="M15 27C9 28 6 31 5 37L1.5 80C1.3 84 6.3 84.5 6.8 80.5L10.5 46L11 92L12 168C12 174 22 174 22 168L23.6 102H26.4L28 168C28 174 38 174 38 168L39 92L39.5 46L43.2 80.5C43.7 84.5 48.7 84 48.5 80L45 37C44 31 41 28 35 27Z" />
            </g>
            <text x={px + 0.25} y={H0 - 1.75 - fs * 0.35} fontSize={fs * 0.8} fill="#9aa6b4" textAnchor="middle">
              1.75 м
            </text>
          </svg>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {res.map((r) => (
            <div key={r.k} className="rounded-xl border border-line bg-surface px-5 py-4">
              <dt className="text-[13px] text-steel">{r.k}</dt>
              <dd className="mt-1 text-xl font-bold">{r.v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-[13px] text-steel">{tt(L.note)}</p>
        <Link href={href(lang, ["contact"])} className="solid-btn self-start px-[26px] py-[15px]">
          {tt(L.quote)}
        </Link>
      </div>
    </div>
  );
}
