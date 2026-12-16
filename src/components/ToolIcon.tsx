import type { Tool } from "@/content/tools";

export default function ToolIcon({
  icon,
  className = "",
}: {
  icon: Tool["icon"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7cc6ff"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icon === "led" && (
        <>
          <rect x="3" y="4" width="18" height="12" rx="1" />
          <path d="M3 8h18M3 12h18M9 4v12M15 4v12M12 16v4M8 20h8" />
        </>
      )}
      {icon === "room" && (
        <>
          <rect x="7" y="9" width="10" height="6" rx="1" />
          <path d="M5 3h14M12 3v3M9 6h6" />
          <circle cx="5" cy="12" r="1.4" />
          <circle cx="19" cy="12" r="1.4" />
          <circle cx="9" cy="19" r="1.4" />
          <circle cx="15" cy="19" r="1.4" />
        </>
      )}
      {icon === "projector" && (
        <>
          <rect x="2.5" y="12" width="12" height="6" rx="1.5" />
          <circle cx="11" cy="15" r="1.8" />
          <path d="M13 13.5 21.5 6M13 16.5l8.5 3.5M21.5 6v14" />
          <path d="M5 18v2M12 18v2" />
        </>
      )}
    </svg>
  );
}
