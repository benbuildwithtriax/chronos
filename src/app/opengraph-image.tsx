import { ogCard, ogSize } from "@/lib/og";

export const alt = "CHRONOS — The Internet Time Machine";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "An interactive museum of history",
    title: "Step into any year of the modern world",
    subtitle: "Decades, events, technology, and the world in the year you were born.",
  });
}
