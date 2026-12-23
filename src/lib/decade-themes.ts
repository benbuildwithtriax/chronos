/**
 * Visual identity for each decade: an accent colour and a CSS-only wall
 * motif (see globals.css), so every period feels like a different room.
 */
export interface DecadeTheme {
  accent: string;
  motif: string;
  /** A two-or-three-word mood line shown on tiles. */
  mood: string;
}

const themes: Record<string, DecadeTheme> = {
  "1900s": { accent: "#bfa27a", motif: "motif-engraving", mood: "Steam, empire, first flight" },
  "1910s": { accent: "#9c9777", motif: "motif-wire", mood: "War and upheaval" },
  "1920s": { accent: "#d8b548", motif: "motif-deco", mood: "Jazz, radio, new nations" },
  "1930s": { accent: "#b08a66", motif: "motif-dust", mood: "Depression and dictators" },
  "1940s": { accent: "#8f9d78", motif: "motif-ration", mood: "World war, new order" },
  "1950s": { accent: "#74b3aa", motif: "motif-atomic", mood: "Atoms, television, freedom" },
  "1960s": { accent: "#e58a45", motif: "motif-op", mood: "Independence and the Moon" },
  "1970s": { accent: "#cf9a3f", motif: "motif-stripe", mood: "Oil, funk, Afrobeat" },
  "1980s": { accent: "#e0619a", motif: "motif-grid", mood: "Neon, micros, walls falling" },
  "1990s": { accent: "#45bfae", motif: "motif-memphis", mood: "The Web arrives" },
  "2000s": { accent: "#8cb1e0", motif: "motif-gloss", mood: "Mobile, connected, shaken" },
  "2010s": { accent: "#ec7a69", motif: "motif-flat", mood: "Smartphones and movements" },
  "2020s": { accent: "#a896f5", motif: "motif-signal", mood: "Pandemic and machines that write" },
};

/**
 * How a period set its own type: the engraved page before broadcasting, the
 * poster and record sleeve of the broadcast decades, the screen after them.
 * Decade pages take their section headings from it, so the 1920s and the
 * 1990s do not read as the same template.
 */
export type DecadeVoice = "print" | "broadcast" | "digital";

export function decadeVoice(startYear: number): DecadeVoice {
  return startYear < 1950 ? "print" : startYear < 1980 ? "broadcast" : "digital";
}

const fallback: DecadeTheme = { accent: "#c9a55c", motif: "motif-engraving", mood: "" };

export function decadeTheme(slug: string): DecadeTheme {
  return themes[slug] ?? fallback;
}

const eraAccents: Record<string, string> = {
  "ancient-world": "#d2a85a",
  "classical-age": "#c98f5e",
  "medieval-world": "#a8894f",
  "early-modern-world": "#7fa39a",
  "age-of-empire-and-industry": "#a58f7a",
  "twentieth-century": "#e58a45",
  "contemporary-era": "#a896f5",
};

export function eraAccent(slug: string): string {
  return eraAccents[slug] ?? "#c9a55c";
}
