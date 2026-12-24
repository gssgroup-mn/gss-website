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
const PITCH: Record<Env, number[]> = {
  indoor: [1.2, 1.5, 1.9, 2.5, 2.9, 3.9],
  outdoor: [3.9, 4.8, 6.6, 8, 10],
};
/** Pitches made for one cabinet size, set by GSS's senior engineer. They replace the environment's list. */
const CAB_PITCH: Record<string, number[]> = { "960x960": [2.5, 3, 4, 6, 8] };
const pitchesFor = (env: Env, cabId: string) =>
  (env === "outdoor" && CAB_PITCH[cabId]) || PITCH[env];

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
  from: { mn: "LED дэлгэц — тооцоолуураас", en: "LED screen — from the calculator" },
  quote: {
    mn: "Энэ хэмжээгээр үнийн санал авах",
    en: "Request a quote for this size",
  },
  person: {
    mn: "1.75 м өндөр хүн (харьцуулах)",
    en: "A 1.75 m person, for scale",
  },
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
  const pitch = pitches.includes(pitchSel)
    ? pitchSel
    : pitches[Math.min(pitches.length - 1, env === "indoor" ? 3 : 2)];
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
  const step = (set: (f: (v: number) => number) => void, d: number) => () =>
    set((v) => Math.min(30, Math.max(1, +(v + d).toFixed(1))));

  const res = [
    { k: tt(L.real), v: `${rw.toFixed(2)} × ${rh.toFixed(2)} м` },
    { k: tt(L.count), v: `${cols * rows} ${tt(L.pcs)} (${cols} × ${rows})` },
    { k: tt(L.res), v: `${pxW} × ${pxH} px` },
    { k: tt(L.area), v: `${(rw * rh).toFixed(1)} м²` },
    { k: tt(L.near), v: `≈ ${pitch} м` },
    {
      k: tt(L.best),
      v: `≈ ${(pitch * 2).toFixed(1)}–${(pitch * 3).toFixed(1)} м`,
    },
  ];

  // The result goes to the inquiry form on the contact page, which fills its fields from the URL.
  const summary = [
    `${tt(L.from)}:`,
    `${tt(L.env)}: ${tt(L[env])}`,
    `${tt(L.size).replace(/, м$|, m$/, "")}: ${w} × ${h} ${lang === "mn" ? "м" : "m"}`,
    `${tt(L.real)}: ${rw.toFixed(2)} × ${rh.toFixed(2)} ${lang === "mn" ? "м" : "m"} (${(rw * rh).toFixed(1)} ${lang === "mn" ? "м²" : "m²"})`,
    `${tt(L.count)}: ${cab.w}×${cab.h} ${lang === "mn" ? "мм" : "mm"}, ${cols * rows} ${tt(L.pcs)} (${cols} × ${rows})`,
    `Pixel pitch: P${pitch}, ${tt(L.res).toLowerCase()} ${pxW} × ${pxH} px`,
    `${tt(L.near)}: ≈ ${pitch} ${lang === "mn" ? "м" : "m"}`,
  ].join("\n");
  const quoteHref = `${href(lang, ["contact"])}?interest=displays-led-projection&request=${encodeURIComponent(summary)}#inquiry`;

  const card = "rounded-2xl border border-line bg-surface p-6";
  const label =
    "mb-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-steel";
  const opt = (on: boolean) =>
    `min-h-11 rounded-lg border px-3.5 py-2.5 text-[15px] font-medium transition-colors ${on ? "border-accent/70 bg-[rgb(0_119_182_/_0.22)] text-white shadow-[inset_0_0_0_1px_rgb(124_198_255_/_0.25)]" : "border-white/20 bg-transparent text-ink hover:border-white/50"}`;
  const stepBtn =
    "h-11 w-11 rounded-lg border border-white/20 text-xl hover:border-white/50";

  return (
    <div className="flex flex-wrap items-start gap-8">
      <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
        <div className={card}>
          <p className={label}>{tt(L.env)}</p>
          <div className="flex gap-2">
            {(["indoor", "outdoor"] as Env[]).map((e) => (
              <button
                key={e}
                type="button"
                className={opt(e === env)}
                aria-pressed={e === env}
                onClick={() => setEnv(e)}
              >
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
            <div
              key={r.lab.en}
              className="mb-2.5 flex items-center justify-between gap-2 last:mb-0"
            >
              <span className="w-16 text-steel">{tt(r.lab)}</span>
              <button
                type="button"
                aria-label={`${tt(r.lab)} −`}
                onClick={step(r.set, -0.5)}
                className={stepBtn}
              >
                −
              </button>
              <span
                className="min-w-20 text-center font-display text-[26px] font-semibold"
                aria-live="polite"
              >
                {r.v.toFixed(1)}
              </span>
              <button
                type="button"
                aria-label={`${tt(r.lab)} +`}
                onClick={step(r.set, 0.5)}
                className={stepBtn}
              >
                +
              </button>
            </div>
          ))}
        </div>
        <div className={card}>
          <p className={label}>{tt(L.cab)}</p>
          <div className="flex flex-wrap gap-2">
            {cabs.map((c) => (
              <button
                key={c.id}
                type="button"
                className={opt(c.id === cab.id)}
                aria-pressed={c.id === cab.id}
                onClick={() => setCab(c.id)}
              >
                {c.w}×{c.h}
              </button>
            ))}
          </div>
        </div>
        <div className={card}>
          <p className={label}>{tt(L.pitch)}</p>
          <div className="flex flex-wrap gap-2">
            {pitches.map((p) => (
              <button
                key={p}
                type="button"
                className={opt(p === pitch)}
                aria-pressed={p === pitch}
                onClick={() => setPitch(p)}
              >
                P{p}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-[2_1_560px] flex-col gap-5">
        <div className="overflow-hidden rounded-xl bg-[radial-gradient(ellipse_at_50%_100%,#16202c,#0c1016_70%)] px-6 pb-6 pt-8">
          <svg
            viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
            className="block h-[320px] w-full"
            preserveAspectRatio="xMidYMax meet"
            role="img"
            aria-label={`${rw.toFixed(2)} × ${rh.toFixed(2)} м`}
          >
            <rect
              x="0"
              y={top}
              width={rw}
              height={rh}
              fill="#0d2236"
              stroke="#7cc6ff"
              strokeWidth={vbH / 150}
            />
            {Array.from({ length: cols - 1 }, (_, k) => (
              <line
                key={`c${k}`}
                x1={((k + 1) * cab.w) / 1000}
                x2={((k + 1) * cab.w) / 1000}
                y1={top}
                y2={H0}
                stroke="#2f7fc0"
                strokeWidth={vbH / 400}
              />
            ))}
            {Array.from({ length: rows - 1 }, (_, k) => (
              <line
                key={`r${k}`}
                x1="0"
                x2={rw}
                y1={top + ((k + 1) * cab.h) / 1000}
                y2={top + ((k + 1) * cab.h) / 1000}
                stroke="#2f7fc0"
                strokeWidth={vbH / 400}
              />
            ))}

            {/* Width, above the screen */}
            <g stroke={dim} strokeWidth={fs / 14}>
              <line x1="0" x2={rw} y1={top - fs * 0.7} y2={top - fs * 0.7} />
              <line
                x1="0"
                x2="0"
                y1={top - fs * 0.7 - tick}
                y2={top - fs * 0.7 + tick}
              />
              <line
                x1={rw}
                x2={rw}
                y1={top - fs * 0.7 - tick}
                y2={top - fs * 0.7 + tick}
              />
            </g>
            <text
              x={rw / 2}
              y={top - fs * 1.05}
              fontSize={fs}
              fill={dim}
              textAnchor="middle"
              fontWeight="600"
            >
              {rw.toFixed(2)} м
            </text>

            {/* Height, beside the screen */}
            <g stroke={dim} strokeWidth={fs / 14}>
              <line x1={-fs * 0.7} x2={-fs * 0.7} y1={top} y2={H0} />
              <line
                x1={-fs * 0.7 - tick}
                x2={-fs * 0.7 + tick}
                y1={top}
                y2={top}
              />
              <line
                x1={-fs * 0.7 - tick}
                x2={-fs * 0.7 + tick}
                y1={H0}
                y2={H0}
              />
            </g>
            <text
              x={-fs * 1.05}
              y={top + rh / 2}
              fontSize={fs}
              fill={dim}
              textAnchor="middle"
              fontWeight="600"
              transform={`rotate(-90 ${-fs * 1.05} ${top + rh / 2})`}
            >
              {rh.toFixed(2)} м
            </text>

            {/* Floor */}
            <line
              x1={-mL}
              x2={W0}
              y1={H0}
              y2={H0}
              stroke="#2a3542"
              strokeWidth={fs / 16}
            />

            {/* A 1.75 m person for scale: drawn in 175 units = 1.75 m */}
            <g
              transform={`translate(${px - 0.1} ${H0 - 1.75}) scale(0.01)`}
              aria-label={tt(L.person)}
            >
              <defs>
                <radialGradient id="ledp-sh">
                  <stop offset="0" stopColor="#000" stopOpacity=".55" />
                  <stop offset="1" stopColor="#000" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ledp-top" x1="0" x2="1">
                  <stop offset="0" stopColor="#5d6f88" />
                  <stop offset=".6" stopColor="#4a5a70" />
                  <stop offset="1" stopColor="#3a475a" />
                </linearGradient>
                <linearGradient id="ledp-arm" x1="0" x2="1">
                  <stop offset="0" stopColor="#53647c" />
                  <stop offset="1" stopColor="#3b485b" />
                </linearGradient>
                <linearGradient id="ledp-leg" x1="0" x2="1">
                  <stop offset="0" stopColor="#344052" />
                  <stop offset=".55" stopColor="#2a3443" />
                  <stop offset="1" stopColor="#202835" />
                </linearGradient>
                <linearGradient id="ledp-skin" x1="0" x2="1">
                  <stop offset="0" stopColor="#e0bc9f" />
                  <stop offset="1" stopColor="#c49a7c" />
                </linearGradient>
              </defs>
              <ellipse
                cx="30"
                cy="174.6"
                rx="21"
                ry="2.6"
                fill="url(#ledp-sh)"
              />
              <path
                d="M13 88C13 100 14.5 115 16 130C16.8 145 18 158 19.5 168H26.5C27 155 28 140 28.6 128L30 100L31.4 128C32 140 33 155 33.5 168H40.5C42 158 43.2 145 44 130C45.5 115 47 100 47 88Z"
                fill="url(#ledp-leg)"
              />
              <path d="M30 100V122" stroke="#1c232e" strokeWidth=".6" />
              <path
                d="M19 167H27C27.8 170 27.8 173 27 175H15.5C15 171.5 16.8 168.5 19 167Z"
                fill="#eef2f6"
              />
              <path
                d="M33 167H41C43.2 168.5 45 171.5 44.5 175H33C32.2 173 32.2 170 33 167Z"
                fill="#eef2f6"
              />
              <path
                d="M15.4 173.4H27.2M32.8 173.4H44.6"
                stroke="#a9b3bf"
                strokeWidth="1.2"
              />
              <path
                d="M9.5 33.5C6.5 35 5.2 38.5 5 43L4.2 68C4 76 5 84 6.2 92L11.6 92C11.4 84 11.6 76 12.4 68L14 46Z"
                fill="url(#ledp-arm)"
              />
              <path
                d="M50.5 33.5C53.5 35 54.8 38.5 55 43L55.8 68C56 76 55 84 53.8 92L48.4 92C48.6 84 48.4 76 47.6 68L46 46Z"
                fill="url(#ledp-arm)"
              />
              <path
                d="M17 30C22 28.5 38 28.5 43 30C48 31 51 33.5 51 38L48.5 62C47.5 72 47 80 47.5 90H12.5C13 80 12.5 72 11.5 62L9 38C9 33.5 12 31 17 30Z"
                fill="url(#ledp-top)"
              />
              <path d="M12.6 86H47.4V90H12.5Z" fill="#3a475a" />
              <path
                d="M6 91C5.2 95 5.6 100 8 102.5C10.4 104 12.2 101 12 96.5L11.8 91Z"
                fill="url(#ledp-skin)"
              />
              <path
                d="M54 91C54.8 95 54.4 100 52 102.5C49.6 104 47.8 101 48 96.5L48.2 91Z"
                fill="url(#ledp-skin)"
              />
              <path
                d="M26 19H34L34.6 30C31.5 32 28.5 32 25.4 30Z"
                fill="#c9a183"
              />
              <path
                d="M24.5 29.4C26.5 32.2 33.5 32.2 35.5 29.4L34.6 28.6C31.8 30.6 28.2 30.6 25.4 28.6Z"
                fill="#6fb3e8"
              />
              <ellipse cx="22.3" cy="12.2" rx="1.4" ry="2.6" fill="#cba386" />
              <ellipse cx="37.7" cy="12.2" rx="1.4" ry="2.6" fill="#c49a7c" />
              <path
                d="M30 0.5C35 0.5 38 4.5 38 10.5C38 17 34.8 23 30 23C25.2 23 22 17 22 10.5C22 4.5 25 0.5 30 0.5Z"
                fill="url(#ledp-skin)"
              />
              <path
                d="M21.8 10.5C21 4 25 0 30.2 0C35.8 0 39 4 38.2 10.5C37.4 7.4 35 5.6 31.5 5.6C27.5 5.6 24 7 21.8 10.5Z"
                fill="#23272e"
              />
            </g>
            <text
              x={px + 0.2}
              y={H0 - 1.75 - fs * 0.35}
              fontSize={fs * 0.8}
              fill="#9aa6b4"
              textAnchor="middle"
            >
              1.75 м
            </text>
          </svg>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {res.map((r) => (
            <div
              key={r.k}
              className="rounded-xl border border-line bg-surface px-5 py-4"
            >
              <dt className="text-[13px] text-steel">{r.k}</dt>
              <dd className="mt-1 text-xl font-bold">{r.v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-[13px] text-steel">{tt(L.note)}</p>
        <Link
          href={quoteHref}
          className="soft-btn-blue inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold self-start"
        >
          {tt(L.quote)} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
