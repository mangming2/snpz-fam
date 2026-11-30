import { ImageResponse } from "next/og";

export const alt = "SNIPER FAM — Krump, worldwide since 2014";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0c0c0a";
const BONE = "#ebe5d6";
const RED = "#ff2d14";

/** 구글 폰트에서 필요한 글자만 받아옴. 실패하면 기본 폰트로 그림 */
async function font(family: string, weight: number, text: string, italic = false) {
  try {
    const axis = italic ? `ital,wght@1,${weight}` : `wght@${weight}`;
    const url = `https://fonts.googleapis.com/css2?family=${family}:${axis}&text=${encodeURIComponent(text)}`;
    const css = await fetch(url).then((r) => r.text());
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    return await fetch(src).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OG() {
  const [display, serif, mono] = await Promise.all([
    font("Big+Shoulders", 900, "SNIPERFAM"),
    font("Instrument+Serif", 400, "Welcome to our universe.the", true),
    font("DM+Mono", 400, "KRUMP · WORLDWIDE SINCE 2014 SNIPERZ STREETISHZ CHROMAZ#"),
  ]);

  const fonts = [
    display && { name: "D", data: display, weight: 900 as const },
    serif && { name: "S", data: serif, weight: 400 as const, style: "italic" as const },
    mono && { name: "M", data: mono, weight: 400 as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 400 | 900; style?: "italic" }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          color: BONE,
          padding: "44px 56px",
          position: "relative",
          fontFamily: "M",
        }}
      >
        {/* crosshair */}
        <div style={{ position: "absolute", left: 760, top: 0, bottom: 0, width: 2, background: RED, opacity: 0.6 }} />
        <div style={{ position: "absolute", top: 330, left: 0, right: 0, height: 2, background: RED, opacity: 0.6 }} />
        <div
          style={{
            position: "absolute",
            left: 700,
            top: 270,
            width: 122,
            height: 122,
            borderRadius: 999,
            border: `3px solid ${RED}`,
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, letterSpacing: 4, color: "#a39e91" }}>
          <span>KRUMP</span>
          <span>WORLDWIDE SINCE 2014</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontFamily: "D", lineHeight: 0.8 }}>
          <span style={{ fontSize: 250, letterSpacing: -2 }}>SNIPER</span>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "flex-end", marginTop: 6 }}>
            <span style={{ fontFamily: "S", fontStyle: "italic", fontSize: 76, color: RED, marginRight: 22, marginBottom: 18 }}>
              the
            </span>
            <span style={{ fontSize: 190, color: RED }}>FAM</span>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <span style={{ fontFamily: "S", fontStyle: "italic", fontSize: 44 }}>Welcome to our universe.</span>
          <span style={{ fontSize: 18, letterSpacing: 3, color: "#a39e91" }}>#SNIPERZ #STREETISHZ #CHROMAZ</span>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
