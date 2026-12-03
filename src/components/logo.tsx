import { useId } from "react";
import Link from "next/link";

const LEAF = "M24 23.500C15.500 20 15.500 9.500 24 4.500c8.500 5 8.500 15.500 0 19z";
const LEAVES = [
  { r: -78, s: 0.74, o: 0.6 },
  { r: 78, s: 0.74, o: 0.6 },
  { r: -52, s: 0.86, o: 0.76 },
  { r: 52, s: 0.86, o: 0.76 },
  { r: -26, s: 0.96, o: 0.9 },
  { r: 26, s: 0.96, o: 0.9 },
  { r: 0, s: 1.04, o: 1 },
];
const ROOT_PATHS = [
  { d: "M24 25V42", w: 2.4, o: 1, mirror: false },
  { d: "M24 25C24 31 19.500 33.500 19.500 41", w: 1.9, o: 0.95, mirror: false },
  { d: "M24 25C24 31 19.500 33.500 19.500 41", w: 1.9, o: 0.95, mirror: true },
  { d: "M24 25C21.500 29.500 14.500 30.500 12.500 38.500", w: 1.5, o: 0.8, mirror: false },
  { d: "M24 25C21.500 29.500 14.500 30.500 12.500 38.500", w: 1.5, o: 0.8, mirror: true },
];

/** The tile: deep-blue rounded square with the banyan on it. Never recoloured. */
export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={`logo-mark ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}t`} x1="6" y1="0" x2="42" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1b3550" />
          <stop offset="1" stopColor="#07111b" />
        </linearGradient>
        <radialGradient id={`${id}g`} cx="24" cy="14" r="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#458eec" stopOpacity=".42" />
          <stop offset="1" stopColor="#458eec" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}l`} x1="24" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#a9c8f6" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill={`url(#${id}t)`} />
      <rect width="48" height="48" rx="11" fill={`url(#${id}g)`} />
      <rect x=".5" y=".5" width="47" height="47" rx="10.5" fill="none" stroke="#fff" strokeOpacity=".14" />
      {LEAVES.map((l, i) => (
        <g key={i} transform={`translate(24 24) rotate(${l.r}) scale(${l.s}) translate(-24 -24)`}>
          <path
            className="m-leaf"
            d={LEAF}
            fill={`url(#${id}l)`}
            opacity={l.o}
            style={{ ["--k" as string]: Math.abs(l.r) / 26 }}
          />
        </g>
      ))}
      <g fill="none" stroke="#6fa6f2" strokeLinecap="round">
        {ROOT_PATHS.map((r, i) => (
          <path
            key={i}
            d={r.d}
            strokeWidth={r.w}
            opacity={r.o}
            transform={r.mirror ? "translate(48 0) scale(-1 1)" : undefined}
          />
        ))}
      </g>
      <circle cx="24" cy="24" r="2.2" fill="#fff" />
    </svg>
  );
}

/** Mark + "Banyan" + "root". Built as a component so the mark always loads. */
export function Logo({
  tone = "dark",
  href = "/",
  size = 40,
  label = "Banyanroot home",
}: {
  tone?: "dark" | "light";
  href?: string | null;
  size?: number;
  label?: string;
}) {
  const inner = (
    <>
      <LogoMark size={size} />
      <span
        className="font-semibold tracking-[-0.02em]"
        style={{ fontSize: size * 0.55, color: tone === "dark" ? "#fff" : "var(--ink)" }}
      >
        Banyan<span style={{ color: tone === "dark" ? "var(--blue-light)" : "var(--blue-ink)" }}>root</span>
      </span>
    </>
  );
  const cls = "logo inline-flex items-center gap-3 rounded-lg";
  if (href === null) return <span className={cls}>{inner}</span>;
  return (
    <Link href={href} className={cls} aria-label={label}>
      {inner}
    </Link>
  );
}

/** The mark without its tile. Leaves take the CSS colour; roots are brand blue. */
export function Glyph({
  className = "",
  rootColor = "#6fa6f2",
  svgRef,
}: {
  className?: string;
  rootColor?: string;
  svgRef?: React.Ref<SVGSVGElement>;
}) {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 48 48"
      fill="none"
      className={`glyph ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        {LEAVES.map((l, i) => (
          <g key={i} transform={`translate(24 24) rotate(${l.r}) scale(${l.s}) translate(-24 -24)`}>
            <path className="leaf" data-o={l.o} data-order={Math.abs(l.r)} d={LEAF} opacity={l.o} />
          </g>
        ))}
        <circle className="core" cx="24" cy="24" r="2.2" fill="#fff" />
      </g>
      <g stroke={rootColor} strokeLinecap="round" fill="none">
        {ROOT_PATHS.map((r, i) => (
          <path
            key={i}
            className="root"
            data-o={r.o}
            d={r.d}
            pathLength={1}
            strokeWidth={r.w}
            opacity={r.o}
            transform={r.mirror ? "translate(48 0) scale(-1 1)" : undefined}
          />
        ))}
      </g>
    </svg>
  );
}
