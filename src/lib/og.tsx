import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared social-card design: midnight ground, gold rule, one large line. */
export function ogCard({
  eyebrow,
  title,
  subtitle,
  accent = "#c9a55c",
  big,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: string;
  /** Renders the title as a very large numeral (used for years). */
  big?: boolean;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #09090a 0%, #1a1918 100%)",
          color: "#ede5d5",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: 14, color: "#ede5d5" }}>CHRONOS</div>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 5, color: accent, textTransform: "uppercase" }}>
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: big ? 300 : title.length > 40 ? 72 : 96,
              lineHeight: big ? 0.9 : 1.05,
              color: big ? accent : "#ede5d5",
              letterSpacing: big ? -6 : -1,
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ display: "flex", marginTop: 24, fontSize: 32, lineHeight: 1.3, color: "#aaa193", maxWidth: 980 }}>
              {subtitle.length > 150 ? `${subtitle.slice(0, 147)}…` : subtitle}
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", width: 120, height: 2, background: accent }} />
          <div style={{ display: "flex", marginLeft: 20, fontSize: 22, letterSpacing: 4, color: "#8b8477", textTransform: "uppercase" }}>
            The Internet Time Machine
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
