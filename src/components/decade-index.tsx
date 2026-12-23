import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { decadeTheme } from "@/lib/decade-themes";
import type { Decade } from "@/lib/types";

/**
 * Decades as an index to read down: each numeral in its own period colour,
 * with the decade's title and mood beside it. Two columns where there is room.
 */
export function DecadeIndex({ decades, label, className = "" }: { decades: Decade[]; label: string; className?: string }) {
  return (
    <ol className={`gap-x-16 border-t border-line-strong ${decades.length > 4 ? "md:columns-2" : ""} ${className}`} aria-label={label}>
      {decades.map((d) => {
        const theme = decadeTheme(d.slug);
        return (
          <li key={d.slug} className="break-inside-avoid border-b border-line" style={{ "--accent": theme.accent } as CSSProperties}>
            <Link
              href={`/decades/${d.slug}`}
              className="group grid grid-cols-[6.5rem_minmax(0,1fr)_auto] items-baseline gap-x-5 py-5 sm:grid-cols-[8rem_minmax(0,1fr)_auto]"
            >
              <span className="display text-4xl text-accent sm:text-5xl">{d.slug}</span>
              <span>
                <span className="block font-serif text-2xl leading-tight text-parchment transition-colors group-hover:text-accent">{d.title}</span>
                <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-dim">{theme.mood}</span>
              </span>
              <ArrowRight className="h-4 w-4 self-center text-dim transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
