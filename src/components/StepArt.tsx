// Animated line art for the four "how we work" cards (classes and keyframes: .sa-* in globals.css).
// 0 radar sonar · 1 isometric blueprint · 2 audio spectrum & waves · 3 shield rings with a pulse line.
// All drawn in a 200×160 box; each has its own glow filter id so the four can share a page.

function Glow({ id, color, blur = 2.4 }: { id: string; color: string; blur?: number }) {
  return (
    <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="b" />
      <feFlood floodColor={color} floodOpacity="0.75" />
      <feComposite in2="b" operator="in" result="g" />
      <feMerge>
        <feMergeNode in="g" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}

function Radar({ c }: { c: string }) {
  return (
    <>
      <defs>
        <Glow id="sa-g0" color={c} />
        <linearGradient id="sa-sweep" x1="1" y1="1" x2="0.2" y2="0">
          <stop offset="0" stopColor={c} stopOpacity="0.85" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="80" r="62" fill={c} fillOpacity="0.12" />
      <g stroke={c} fill="none">
        {[22, 42, 62].map((r) => (
          <circle key={r} cx="100" cy="80" r={r} strokeOpacity="0.6" strokeWidth="1.4" />
        ))}
        <path d="M38 80h124M100 18v124" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 4" />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i * Math.PI) / 12;
          const r1 = i % 6 === 0 ? 56 : 59;
          return (
            <line key={i} x1={100 + Math.cos(a) * r1} y1={80 + Math.sin(a) * r1} x2={100 + Math.cos(a) * 62} y2={80 + Math.sin(a) * 62} strokeOpacity="0.85" strokeWidth="1.4" />
          );
        })}
      </g>
      {/* Outward ripples */}
      <circle className="sa-ripple" cx="100" cy="80" r="62" fill="none" stroke={c} strokeWidth="2.2" />
      <circle className="sa-ripple sa-d2" cx="100" cy="80" r="62" fill="none" stroke={c} strokeWidth="2.2" />
      {/* Rotating sweep: a 70° wedge with its bright leading edge */}
      <g className="sa-spin" style={{ transformOrigin: "100px 80px" }}>
        <path d="M100 80 L162 80 A62 62 0 0 0 121.2 21.7 Z" fill="url(#sa-sweep)" />
        <line x1="100" y1="80" x2="162" y2="80" stroke={c} strokeWidth="2.6" filter="url(#sa-g0)" />
      </g>
      {/* Target blips */}
      <g fill={c} filter="url(#sa-g0)">
        <circle className="sa-blip" cx="134" cy="54" r="3.6" />
        <circle className="sa-blip sa-d1" cx="72" cy="104" r="3.2" />
        <circle className="sa-blip sa-d2" cx="122" cy="118" r="3" />
        <circle className="sa-blip sa-d3" cx="66" cy="50" r="2.8" />
      </g>
      <circle cx="100" cy="80" r="4.2" fill={c} filter="url(#sa-g0)" />
    </>
  );
}

function Blueprint({ c }: { c: string }) {
  // Isometric rack: top face, sides and two shelves, plus a linked smaller unit.
  const lines = [
    "M100 22 L140 44 L100 66 L60 44 Z",
    "M60 44 V104 L100 126 V66",
    "M140 44 V104 L100 126",
    "M60 64 L100 86 L140 64",
    "M60 84 L100 106 L140 84",
    "M150 98 L172 110 L150 122 L128 110 Z",
    "M128 110 V128 L150 140 L172 128 V110",
    "M140 74 C150 80 152 90 150 98",
  ];
  const nodes: [number, number][] = [
    [100, 22],
    [140, 44],
    [60, 104],
    [100, 126],
    [172, 110],
  ];
  return (
    <>
      <defs>
        <Glow id="sa-g1" color={c} blur={2} />
        <pattern id="sa-grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke={c} strokeOpacity="0.3" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect x="10" y="6" width="180" height="148" fill="url(#sa-grid)" rx="6" />
      <path d="M100 22 L140 44 L100 66 L60 44 Z" fill={c} fillOpacity="0.22" />
      <path d="M60 44 V104 L100 126 V66 Z" fill={c} fillOpacity="0.1" />
      <g fill="none" stroke={c} strokeWidth="2.3" strokeLinejoin="round" filter="url(#sa-g1)">
        {lines.map((d, i) => (
          <path key={i} d={d} pathLength={1} className="sa-draw" style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
      </g>
      {/* Dimension line */}
      <g stroke={c} strokeWidth="1.4" strokeOpacity="0.9">
        <path d="M54 48 L54 108 M50 48h8 M50 108h8" />
        <path d="M44 112 L96 140" strokeDasharray="2 3" strokeOpacity="0.7" />
      </g>
      {/* Laser measuring rings on the nodes */}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3.4" fill={c} filter="url(#sa-g1)" />
          <circle className="sa-ping" cx={x} cy={y} r="9" fill="none" stroke={c} strokeWidth="1.8" style={{ animationDelay: `${i * 0.55}s`, transformOrigin: `${x}px ${y}px` }} />
        </g>
      ))}
    </>
  );
}

function Spectrum({ c }: { c: string }) {
  const bars = Array.from({ length: 18 }, (_, i) => i);
  const wave = (amp: number, len: number) => {
    let d = "M0 80";
    for (let x = 0; x <= 400; x += len / 2) d += ` Q${x + len / 4} ${80 - amp * (Math.round(x / (len / 2)) % 2 ? -1 : 1)} ${x + len / 2} 80`;
    return d;
  };
  return (
    <>
      <defs>
        <Glow id="sa-g2" color={c} blur={2.2} />
        <linearGradient id="sa-bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={c} stopOpacity="0.55" />
          <stop offset="1" stopColor={c} stopOpacity="1" />
        </linearGradient>
        <clipPath id="sa-clip2">
          <rect x="10" y="10" width="180" height="140" rx="6" />
        </clipPath>
      </defs>
      <path d="M12 136h176" stroke={c} strokeOpacity="0.7" strokeWidth="1.4" />
      <g filter="url(#sa-g2)">
        {bars.map((i) => (
          <rect
            key={i}
            className="sa-bar"
            x={16 + i * 9.6}
            y="44"
            width="5.4"
            height="92"
            rx="2.4"
            fill="url(#sa-bar)"
            style={{ animationDelay: `${-((i * 37) % 11) / 10}s`, animationDuration: `${0.9 + ((i * 13) % 7) / 10}s` }}
          />
        ))}
      </g>
      <g clipPath="url(#sa-clip2)" fill="none" strokeLinecap="round">
        <path className="sa-wave" style={{ "--shift": "-160px" } as React.CSSProperties} d={wave(22, 80)} stroke={c} strokeWidth="2.8" filter="url(#sa-g2)" />
        <g transform="translate(0 -8)">
          <path className="sa-wave sa-slow" style={{ "--shift": "-168px" } as React.CSSProperties} d={wave(14, 56)} stroke="#9b7bff" strokeWidth="1.8" strokeOpacity="1" />
        </g>
      </g>
    </>
  );
}

function Shield({ c }: { c: string }) {
  const ecg = "M44 82 H70 L76 74 L82 82 H88 L94 54 L102 108 L109 70 L114 82 H124 L130 76 L136 82 H156";
  return (
    <>
      <defs>
        <Glow id="sa-g3" color={c} blur={2.4} />
        <clipPath id="sa-clip3">
          <circle cx="100" cy="80" r="44" />
        </clipPath>
      </defs>
      <circle cx="100" cy="80" r="66" fill="none" stroke={c} strokeOpacity="0.25" strokeWidth="9" />
      <circle cx="100" cy="80" r="44" fill={c} fillOpacity="0.14" />
      <g className="sa-spin-slow" style={{ transformOrigin: "100px 80px" }}>
        <circle cx="100" cy="80" r="64" fill="none" stroke={c} strokeWidth="2.6" strokeDasharray="14 8 3 8" strokeOpacity="1" filter="url(#sa-g3)" />
      </g>
      <g className="sa-spin-rev" style={{ transformOrigin: "100px 80px" }}>
        <circle cx="100" cy="80" r="52" fill="none" stroke={c} strokeWidth="1.8" strokeDasharray="2 6" strokeOpacity="1" />
        <path d="M100 26 v6 M100 128 v6 M46 80 h6 M148 80 h6" stroke={c} strokeWidth="2.4" />
      </g>
      <g clipPath="url(#sa-clip3)" fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={ecg} stroke={c} strokeOpacity="0.45" strokeWidth="1.8" />
        <path d={ecg} pathLength={1} className="sa-pulse" stroke={c} strokeWidth="3" filter="url(#sa-g3)" />
      </g>
    </>
  );
}

export default function StepArt({ i, color }: { i: number; color: string }) {
  return (
    <svg viewBox="0 0 200 160" className="sa h-full w-full overflow-visible" aria-hidden="true">
      {i === 0 && <Radar c={color} />}
      {i === 1 && <Blueprint c={color} />}
      {i === 2 && <Spectrum c={color} />}
      {i === 3 && <Shield c={color} />}
    </svg>
  );
}
