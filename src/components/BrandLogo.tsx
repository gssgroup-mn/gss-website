// One brand mark at a consistent visual weight, shared by the partner tiles and the brand marquees.
import { basePath } from "@/lib/i18n";
import type { Brand } from "@/content/brands";

/** Every logo gets about the same area, so wide and square marks read as equals. */
export function logoBox(ar = 3, area = 4600, maxW = 150, maxH = 46) {
  let w = Math.sqrt(area * ar);
  let h = w / ar;
  if (w > maxW) { w = maxW; h = w / ar; }
  if (h > maxH) { h = maxH; w = h * ar; }
  return { width: Math.round(w), height: Math.round(h) };
}

export function BrandLogo({ b, size = "tile", decorative = false }: { b: Brand; size?: "tile" | "strip"; decorative?: boolean }) {
  const box = size === "strip" ? logoBox(b.ar, 2900, 128, 38) : logoBox(b.ar);
  if (b.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={`${basePath}/brands/${b.logo}`} alt={decorative ? "" : b.name} className="brand-on-dark block shrink-0 object-contain" style={box} />
    );
  }
  return (
    <span className={`whitespace-nowrap font-display font-semibold tracking-[0.01em] text-[#cfd6de] ${size === "strip" ? "text-[20px]" : "text-[17px]"}`}>
      {b.name}
    </span>
  );
}
