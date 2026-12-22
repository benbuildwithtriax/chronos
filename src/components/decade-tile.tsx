import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getImage } from "@/lib/content";
import { decadeTheme } from "@/lib/decade-themes";
import type { Decade } from "@/lib/types";

/** A doorway into a decade: its numeral, title and accent colour over a period photograph. */
export function DecadeTile({ decade, className = "", sizes }: { decade: Decade; className?: string; sizes?: string }) {
  const theme = decadeTheme(decade.slug);
  const image = getImage(`decade:${decade.slug}`);
  return (
    <Link
      href={`/decades/${decade.slug}`}
      style={{ "--accent": theme.accent } as CSSProperties}
      className={`group relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden border border-line bg-ink-850 p-6 transition-colors duration-500 hover:border-accent ${className}`}
    >
      {image && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            sizes={sizes ?? "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
            className="photo photo-zoom -z-20 object-cover opacity-55 transition-opacity duration-700 group-hover:opacity-75"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/10" />
        </>
      )}
      <div className={`motif ${theme.motif} -z-10`} aria-hidden="true" />
      <span className="absolute left-6 top-5 h-px w-10 bg-accent transition-all duration-500 group-hover:w-20" aria-hidden="true" />
      <span className="display block text-6xl text-accent md:text-7xl">{decade.slug}</span>
      <span className="mt-2 block font-serif text-2xl leading-tight text-parchment">{decade.title}</span>
      <span className="mt-2 block text-xs uppercase tracking-[0.16em] text-muted">{theme.mood}</span>
    </Link>
  );
}
