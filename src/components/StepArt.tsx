// Animated flat-gradient icons for the four "how we work" cards (deep navy + cyan).
// 0 puzzle + magnifying glass · 1 blueprint + lightbulb · 2 server rack + plug + check badge · 3 support headset + heartbeat.
// Each plays its move, holds for about 3 s and loops. Keyframes: .si-* in globals.css (paused off screen and for
// visitors who prefer less motion). Drawn in a 200×160 box; gradient ids are per icon so all four share a page.

const NAVY = "#0E2A4F";
const NAVY2 = "#1D4F8C";
const CYAN = "#22D3EE";
const CYAN2 = "#67E8F9";

function Defs({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}-navy`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={NAVY2} />
        <stop offset="1" stopColor={NAVY} />
      </linearGradient>
      <linearGradient id={`${id}-cyan`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={CYAN2} />
        <stop offset="1" stopColor="#0EA5E9" />
      </linearGradient>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor={CYAN2} stopOpacity="0.85" />
        <stop offset="1" stopColor={CYAN} stopOpacity="0" />
      </radialGradient>
    </>
  );
}

// Puzzle piece: a 36×36 square with a knob (or socket) on its right and bottom sides.
function piece(x: number, y: number, knobR: boolean, knobB: boolean) {
  const s = 36;
  const right = knobR ? `L${x + s} ${y + 12} a6 6 0 1 1 0 12` : `L${x + s} ${y + 12} a6 6 0 1 0 0 12`;
  const bottom = knobB ? `L${x + 24} ${y + s} a6 6 0 1 1 -12 0` : `L${x + 24} ${y + s} a6 6 0 1 0 -12 0`;
  return `M${x} ${y} H${x + s} ${right} L${x + s} ${y + s} ${bottom} L${x} ${y + s} Z`;
}

function Puzzle() {
  return (
    <>
      <defs>
        <Defs id="i0" />
      </defs>
      <g stroke="#0B1F3A" strokeWidth="1.5" strokeLinejoin="round">
        <path d={piece(58, 42, true, true)} fill="url(#i0-navy)" />
        <path d={piece(58, 84, true, false)} fill="url(#i0-cyan)" />
        <path d={piece(100, 84, false, false)} fill="url(#i0-navy)" />
        {/* the detached top-right piece floats into its slot */}
        <g className="si-piece">
          <path d={piece(100, 42, false, true)} fill="url(#i0-cyan)" />
        </g>
      </g>
      {/* magnifying glass searching over the puzzle */}
      <g className="si-glass">
        <circle cx="128" cy="78" r="24" fill="url(#i0-glow)" opacity="0.35" />
        <circle cx="128" cy="78" r="18" fill="rgb(103 232 249 / .18)" stroke={NAVY} strokeWidth="5" />
        <path d="M120 70a11 11 0 0 1 9-5" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M141 91l14 14" stroke={NAVY} strokeWidth="8" strokeLinecap="round" />
        <path d="M143 93l10 10" stroke={CYAN} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </>
  );
}

function Blueprint() {
  return (
    <>
      <defs>
        <Defs id="i1" />
        <clipPath id="i1-sheet">
          <rect x="44" y="82" width="122" height="62" rx="4" />
        </clipPath>
      </defs>
      {/* unrolled blueprint with its roll on the left */}
      <g className="si-sheet">
        <rect x="44" y="82" width="122" height="62" rx="4" fill="url(#i1-navy)" />
        <g clipPath="url(#i1-sheet)" stroke={CYAN2} strokeOpacity="0.35" strokeWidth="1">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={`v${i}`} d={`M${54 + i * 10} 82v62`} />
          ))}
          {Array.from({ length: 6 }, (_, i) => (
            <path key={`h${i}`} d={`M44 ${90 + i * 10}h122`} />
          ))}
        </g>
        <path d="M70 128V100h34v28M104 112h32v16" stroke={CYAN} strokeWidth="2.2" fill="none" strokeLinejoin="round" />
        <circle cx="136" cy="100" r="5" stroke={CYAN} strokeWidth="2" fill="none" />
      </g>
      <rect x="36" y="78" width="14" height="70" rx="7" fill="url(#i1-cyan)" stroke={NAVY} strokeWidth="1.5" />
      {/* lightbulb with rays */}
      <g>
        <circle cx="105" cy="46" r="30" fill="url(#i1-glow)" className="si-bulb-glow" />
        <g stroke={CYAN} strokeWidth="2.6" strokeLinecap="round" className="si-rays">
          {[-60, -30, 0, 30, 60].map((a) => {
            const t = ((a - 90) * Math.PI) / 180;
            return <path key={a} d={`M${(105 + Math.cos(t) * 26).toFixed(1)} ${(46 + Math.sin(t) * 26).toFixed(1)}L${(105 + Math.cos(t) * 34).toFixed(1)} ${(46 + Math.sin(t) * 34).toFixed(1)}`} />;
          })}
        </g>
        <path d="M105 28a16 16 0 0 0-9 29c2 1.5 3 4 3 6h12c0-2 1-4.5 3-6a16 16 0 0 0-9-29Z" fill="url(#i1-cyan)" stroke={NAVY} strokeWidth="1.8" className="si-bulb-glass" />
        <path d="M99 66h12M100 70h10" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
      </g>
    </>
  );
}

function Server() {
  return (
    <>
      <defs>
        <Defs id="i2" />
      </defs>
      {/* server rack */}
      <rect x="48" y="44" width="62" height="96" rx="6" fill="url(#i2-navy)" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="56" y={54 + i * 28} width="46" height="20" rx="3" fill="#163C6B" stroke={CYAN} strokeOpacity="0.35" />
          <circle cx="64" cy={64 + i * 28} r="2.6" fill={CYAN} className="si-led" style={{ animationDelay: `${i * 0.3}s` }} />
          <path d={`M72 ${64 + i * 28}h22`} stroke={CYAN2} strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {/* port on the right side */}
      <rect x="106" y="98" width="8" height="16" rx="2" fill="#0B1F3A" stroke={CYAN} strokeWidth="1.4" />
      {/* plug sliding into the port */}
      <g className="si-plug">
        <path d="M113 102h-6M113 110h-6" stroke={CYAN2} strokeWidth="2.6" strokeLinecap="round" />
        <rect x="113" y="96" width="22" height="20" rx="4" fill="url(#i2-cyan)" stroke={NAVY} strokeWidth="1.5" />
        <path d="M135 106c14 0 18 8 30 8" stroke={NAVY2} strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
      {/* check badge pops in */}
      <g className="si-check">
        <circle cx="140" cy="54" r="22" fill="url(#i2-glow)" opacity="0.6" />
        <circle cx="140" cy="54" r="15" fill="url(#i2-cyan)" stroke={NAVY} strokeWidth="1.8" />
        <path d="M133 54l5 5 9-10" stroke={NAVY} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </>
  );
}

function Headset() {
  const beat = "M74 92h12l5-9 6 18 7-28 6 24 4-5h12";
  return (
    <>
      <defs>
        <Defs id="i3" />
        <linearGradient id="i3-beat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F97316" />
          <stop offset="1" stopColor="#EF4444" />
        </linearGradient>
      </defs>
      {/* two refresh arrows turning clockwise */}
      <g className="si-arrows" stroke={CYAN} strokeWidth="3.4" strokeLinecap="round" fill="none">
        <path d="M100 22a58 58 0 0 1 54 37" />
        <path d="M100 138a58 58 0 0 1-54-37" />
        <path d="M156 47l-2 12-11-5" strokeLinejoin="round" />
        <path d="M44 113l2-12 11 5" strokeLinejoin="round" />
      </g>
      {/* headset */}
      <path d="M66 90V80a34 34 0 0 1 68 0v10" stroke="url(#i3-navy)" strokeWidth="7" strokeLinecap="round" fill="none" />
      <rect x="56" y="82" width="18" height="30" rx="8" fill="url(#i3-navy)" />
      <rect x="126" y="82" width="18" height="30" rx="8" fill="url(#i3-navy)" />
      <path d="M135 112c0 12-10 18-24 18" stroke={NAVY2} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <rect x="100" y="125" width="12" height="9" rx="4.5" fill="url(#i3-cyan)" />
      {/* heartbeat inside */}
      <path d={beat} stroke="url(#i3-beat)" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={beat} pathLength={1} className="si-beat" stroke="url(#i3-beat)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  );
}

export default function StepArt({ i }: { i: number; color?: string }) {
  return (
    <svg viewBox="0 0 200 160" className="si h-full w-full overflow-visible" aria-hidden="true">
      {i === 0 && <Puzzle />}
      {i === 1 && <Blueprint />}
      {i === 2 && <Server />}
      {i === 3 && <Headset />}
    </svg>
  );
}
