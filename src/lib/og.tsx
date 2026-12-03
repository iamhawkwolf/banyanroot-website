import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Banyanroot: HR consultancy, one login.";

const MARK_SVG = (() => {
  // The tile from docs/kit/brand: never recoloured.
  const leaf = "M24 23.500C15.500 20 15.500 9.500 24 4.500c8.500 5 8.500 15.500 0 19z";
  const leaves = [
    [-78, 0.74, 0.6], [78, 0.74, 0.6], [-52, 0.86, 0.76], [52, 0.86, 0.76], [-26, 0.96, 0.9], [26, 0.96, 0.9], [0, 1.04, 1],
  ]
    .map(([r, s, o]) => `<path d="${leaf}" fill="url(#l)" opacity="${o}" transform="translate(24 24) rotate(${r}) scale(${s}) translate(-24 -24)"/>`)
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="t" x1="6" y1="0" x2="42" y2="48" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1b3550"/><stop offset="1" stop-color="#07111b"/></linearGradient><radialGradient id="g" cx="24" cy="14" r="24" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#458eec" stop-opacity=".42"/><stop offset="1" stop-color="#458eec" stop-opacity="0"/></radialGradient><linearGradient id="l" x1="24" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#a9c8f6"/></linearGradient></defs><rect width="48" height="48" rx="11" fill="url(#t)"/><rect width="48" height="48" rx="11" fill="url(#g)"/><rect x=".5" y=".5" width="47" height="47" rx="10.5" fill="none" stroke="#fff" stroke-opacity=".14"/>${leaves}<g fill="none" stroke="#6fa6f2" stroke-linecap="round"><path d="M24 25V42" stroke-width="2.4"/><path d="M24 25C24 31 19.500 33.500 19.500 41" stroke-width="1.9" opacity=".95"/><path d="M24 25C24 31 19.500 33.500 19.500 41" stroke-width="1.9" opacity=".95" transform="translate(48 0) scale(-1 1)"/><path d="M24 25C21.500 29.500 14.500 30.500 12.500 38.500" stroke-width="1.5" opacity=".8"/><path d="M24 25C21.500 29.500 14.500 30.500 12.500 38.500" stroke-width="1.5" opacity=".8" transform="translate(48 0) scale(-1 1)"/></g><circle cx="24" cy="24" r="2.2" fill="#fff"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
})();

/** Navy tile, lockup, headline. Shared by the Open Graph and Twitter images. */
export async function renderOg() {
  const fontDir = join(process.cwd(), "node_modules/@fontsource");
  const [inter, serif] = await Promise.all([
    readFile(join(fontDir, "inter/files/inter-latin-600-normal.woff")),
    readFile(join(fontDir, "instrument-serif/files/instrument-serif-latin-400-italic.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(160deg, #1b3550 0%, #07111b 70%)",
          color: "#fff",
          fontFamily: "Inter",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -160,
            width: 760,
            height: 760,
            borderRadius: 760,
            background: "radial-gradient(circle at 50% 50%, rgba(69,142,236,0.42), rgba(69,142,236,0) 62%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MARK_SVG} width={72} height={72} alt="" />
          <div style={{ display: "flex", fontSize: 44, fontWeight: 600, letterSpacing: -1 }}>
            Banyan<span style={{ color: "#6fa6f2" }}>root</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 108, fontWeight: 600, letterSpacing: -4, lineHeight: 1.02 }}>
            <span>HR consultancy,&nbsp;</span>
            <span style={{ fontFamily: "Instrument Serif", fontStyle: "italic", fontWeight: 400, color: "#a3bfe4" }}>one login.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "rgba(255,255,255,0.72)", fontWeight: 600 }}>
            Every client, requisition, candidate and compliance date in one place.
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter", data: inter, style: "normal", weight: 600 },
        { name: "Instrument Serif", data: serif, style: "italic", weight: 400 },
      ],
    },
  );
}
