import type { Tool } from "@/content/tools";

// Planning-tool icons, drawn so each reads at a glance:
// led = a wall of LED cabinets on a stand, room = a meeting table seen from above with chairs and a wall screen,
// projector = a projector throwing its beam onto a screen. Duotone (light outline + soft fill) in a blue tile.
export default function ToolIcon({
  icon,
  size = "md",
  className = "",
}: {
  icon: Tool["icon"];
  size?: "md" | "lg";
  className?: string;
}) {
  const tile = size === "lg" ? "h-14 w-14 rounded-2xl" : "h-10 w-10 rounded-xl";
  const glyph = size === "lg" ? "h-9 w-9" : "h-6 w-6";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-[rgb(124_198_255_/_0.28)] bg-[linear-gradient(160deg,rgb(0_119_182_/_0.32),rgb(0_119_182_/_0.1))] shadow-[inset_0_1px_0_rgb(255_255_255_/_0.08)] ${tile} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="#bfe3ff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={glyph}>
        {icon === "led" && (
          <>
            <rect x="2.5" y="3.5" width="19" height="12" rx="1.4" fill="#7cc6ff" fillOpacity="0.35" />
            <rect x="2.5" y="3.5" width="19" height="12" rx="1.4" />
            <path d="M8.83 3.5v12M15.17 3.5v12M2.5 9.5h19" strokeOpacity="0.75" />
            <rect x="3.6" y="4.6" width="4.1" height="3.8" rx="0.4" fill="#bfe3ff" stroke="none" />
            <rect x="16.3" y="10.6" width="4.1" height="3.8" rx="0.4" fill="#bfe3ff" fillOpacity="0.6" stroke="none" />
            <path d="M9 15.5 8 20M15 15.5l1 4.5M6.5 20h11" />
          </>
        )}
        {icon === "room" && (
          <>
            <rect x="5" y="1.6" width="14" height="2.6" rx="0.9" fill="#bfe3ff" stroke="none" />
            <rect x="5" y="9" width="14" height="6.4" rx="3.2" fill="#7cc6ff" fillOpacity="0.35" />
            <rect x="5" y="9" width="14" height="6.4" rx="3.2" />
            <g fill="#bfe3ff" stroke="none">
              {[8, 12, 16].flatMap((x) => [6.6, 17.8].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />))}
            </g>
          </>
        )}
        {icon === "projector" && (
          <>
            <path d="M10 11.2 19.5 5v15l-9.5-6Z" fill="#7cc6ff" fillOpacity="0.4" stroke="none" />
            <rect x="1.8" y="9.6" width="9.4" height="6.6" rx="1.6" fill="#7cc6ff" fillOpacity="0.35" />
            <rect x="1.8" y="9.6" width="9.4" height="6.6" rx="1.6" />
            <circle cx="8.3" cy="12.9" r="1.8" fill="#bfe3ff" stroke="none" />
            <path d="M4 12h1.8M4 13.8h1.8M3.8 16.2v1.6M9 16.2v1.6" />
            <rect x="19.5" y="4" width="2.4" height="17" rx="0.7" fill="#bfe3ff" stroke="none" />
          </>
        )}
      </svg>
    </span>
  );
}
