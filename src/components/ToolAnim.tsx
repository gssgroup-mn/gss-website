// Planning-tool art for the home page cards: each draws itself on a shared 4.5 s loop
// (outline → parts → measurements), then fades and starts again. Keyframes: .ta-* in globals.css.
// Drawn for a light panel: navy structure, electric/sky blue for the active parts.
import type { Tool } from "@/content/tools";

export default function ToolAnim({ icon }: { icon: Tool["icon"] }) {
  if (icon === "led")
    return (
      <svg viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="ta h-full w-full overflow-visible">
  <rect className="ln" pathLength="1" style={{ animationName: "ta-dA" }} x="10" y="14" width="40" height="26" rx="2" stroke="#0f172a" strokeWidth="2.2"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-dB" }} d="M30 40 V50 M21 51.5 H39" stroke="#0f172a" strokeWidth="2.2"/>
  <rect className="pop" x="12.0" y="16.0" width="11" height="10.25" rx="1.2" fill="#2563eb" style={{ animationName: "ta-p0" }}/><rect className="pop" x="24.5" y="16.0" width="11" height="10.25" rx="1.2" fill="#3b82f6" style={{ animationName: "ta-p1" }}/><rect className="pop" x="37.0" y="16.0" width="11" height="10.25" rx="1.2" fill="#0ea5e9" style={{ animationName: "ta-p2" }}/><rect className="pop" x="12.0" y="27.75" width="11" height="10.25" rx="1.2" fill="#1d4ed8" style={{ animationName: "ta-p3" }}/><rect className="pop" x="24.5" y="27.75" width="11" height="10.25" rx="1.2" fill="#0ea5e9" style={{ animationName: "ta-p4" }}/><rect className="pop" x="37.0" y="27.75" width="11" height="10.25" rx="1.2" fill="#38bdf8" style={{ animationName: "ta-p5" }}/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-m1" }} d="M10 8 H50" stroke="#0ea5e9" strokeWidth="1.4"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-m2" }} d="M10 5.5 V10.5 M50 5.5 V10.5" stroke="#0ea5e9" strokeWidth="1.4"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-m3" }} d="M56 14 V40" stroke="#2563eb" strokeWidth="1.4"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-t2" }} d="M53.5 14 H58.5 M53.5 40 H58.5" stroke="#2563eb" strokeWidth="1.4"/>
</svg>
    );
  if (icon === "room")
    return (
      <svg viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="ta h-full w-full overflow-visible">
  <defs><linearGradient id="ta-fov" x1="32" y1="15" x2="32" y2="54" gradientUnits="userSpaceOnUse">
    <stop offset="0" stopColor="#2563eb" stopOpacity=".55"/><stop offset="1" stopColor="#0ea5e9" stopOpacity="0"/></linearGradient></defs>
  <path className="ln" pathLength="1" style={{ animationName: "ta-dA" }} d="M6 7 H58" stroke="#0f172a" strokeWidth="2.6"/>
  <rect className="ln" pathLength="1" style={{ animationName: "ta-dB" }} x="22" y="9.5" width="20" height="3" rx="1" stroke="#0f172a" strokeWidth="1.8"/>
  <circle className="ln" pathLength="1" style={{ animationName: "ta-dC" }} cx="32" cy="16" r="1.8" stroke="#2563eb" strokeWidth="1.6"/>
  <rect className="ln" pathLength="1" style={{ animationName: "ta-dB" }} x="22" y="25" width="20" height="29" rx="10" stroke="#0f172a" strokeWidth="2.2"/>
  <rect className="ln fl" pathLength="1" style={{ animationName: "ta-c0, ta-f0" }} x="13" y="29" width="6" height="7" rx="2" stroke="#0f172a" strokeWidth="1.6" fill="#93c5fd"/><path className="ln" pathLength="1" style={{ animationName: "ta-c0" }} d="M13 30.2 V34.8" stroke="#0f172a" strokeWidth="1.6"/><rect className="ln fl" pathLength="1" style={{ animationName: "ta-c1, ta-f1" }} x="13" y="42" width="6" height="7" rx="2" stroke="#0f172a" strokeWidth="1.6" fill="#93c5fd"/><path className="ln" pathLength="1" style={{ animationName: "ta-c1" }} d="M13 43.2 V47.8" stroke="#0f172a" strokeWidth="1.6"/><rect className="ln fl" pathLength="1" style={{ animationName: "ta-c2, ta-f2" }} x="45" y="29" width="6" height="7" rx="2" stroke="#0f172a" strokeWidth="1.6" fill="#93c5fd"/><path className="ln" pathLength="1" style={{ animationName: "ta-c2" }} d="M51 30.2 V34.8" stroke="#0f172a" strokeWidth="1.6"/><rect className="ln fl" pathLength="1" style={{ animationName: "ta-c3, ta-f3" }} x="45" y="42" width="6" height="7" rx="2" stroke="#0f172a" strokeWidth="1.6" fill="#93c5fd"/><path className="ln" pathLength="1" style={{ animationName: "ta-c3" }} d="M51 43.2 V47.8" stroke="#0f172a" strokeWidth="1.6"/><rect className="ln fl" pathLength="1" style={{ animationName: "ta-c4, ta-f4" }} x="29" y="56.5" width="6" height="7" rx="2" stroke="#0f172a" strokeWidth="1.6" fill="#93c5fd"/><path className="ln" pathLength="1" style={{ animationName: "ta-c4" }} d="M30.2 61.5 H33.8" stroke="#0f172a" strokeWidth="1.6"/>
  <path className="cone" d="M32 16 L12 55 Q32 60 52 55 Z" fill="url(#ta-fov)" style={{ animationName: "ta-cone" }}/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-m1" }} d="M32 16 L13.5 51 M32 16 L50.5 51" stroke="#0ea5e9" strokeWidth=".8" strokeOpacity=".8"/>
</svg>
    );
  return (
    <svg viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="ta h-full w-full overflow-visible">
  <defs><linearGradient id="ta-beam" x1="30" y1="0" x2="55" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stopColor="#0ea5e9" stopOpacity=".75"/><stop offset="1" stopColor="#2563eb" stopOpacity=".12"/></linearGradient>
    <radialGradient id="ta-lensglow"><stop offset="0" stopColor="#7dd3fc"/><stop offset="1" stopColor="#0ea5e9" stopOpacity="0"/></radialGradient></defs>
  <path className="beam" d="M30 34 L55 15 L55 47 L30 38 Z" fill="url(#ta-beam)" style={{ animationName: "ta-beam" }}/>
  <circle className="glow" cx="30.5" cy="36" r="4" fill="url(#ta-lensglow)" style={{ animationName: "ta-glow" }}/>
  <rect className="ln" pathLength="1" style={{ animationName: "ta-dA" }} x="4" y="30" width="22" height="12" rx="2.2" stroke="#0f172a" strokeWidth="2.2"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-dB" }} d="M8 33.5 V38.5 M10.5 33.5 V38.5 M13 33.5 V38.5" stroke="#0f172a" strokeWidth="1.4"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-dB" }} d="M16 30 V27.5 H21.5 V30 M18.75 27.5 V26" stroke="#0f172a" strokeWidth="1.6"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-dC" }} d="M8 42 V44.5 M22 42 V44.5" stroke="#0f172a" strokeWidth="2"/>
  <rect className="ln" pathLength="1" style={{ animationName: "ta-dB" }} x="26" y="32.5" width="4.5" height="7" rx="1.2" stroke="#2563eb" strokeWidth="2"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-dA" }} d="M55.5 12 V50 M53 12 H58 M56.75 12 V8" stroke="#0f172a" strokeWidth="2.2"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-t1" }} d="M30.5 55 H55.5" stroke="#2563eb" strokeWidth="1.5"/>
  <path className="ln" pathLength="1" style={{ animationName: "ta-t2" }} d="M33.5 52.5 L30.5 55 L33.5 57.5 M52.5 52.5 L55.5 55 L52.5 57.5 M30.5 51 V59 M55.5 51 V59" stroke="#2563eb" strokeWidth="1.5"/>
</svg>
  );
}
