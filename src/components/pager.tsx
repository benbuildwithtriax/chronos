import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

export interface PagerLink {
  href: string;
  /** Small label above the title: "Earlier", "Travel back". */
  label: string;
  title: string;
  sub?: string;
  /** Period colour for the title, when the destination has one. */
  accent?: string;
}

/**
 * Previous and next at the foot of a page, set as two lines of type under a
 * rule: the destination's name is the link, with nothing boxed around it.
 */
export function Pager({
  previous,
  next,
  label,
  className = "container-page mt-20",
}: {
  previous?: PagerLink;
  next?: PagerLink;
  label: string;
  className?: string;
}) {
  if (!previous && !next) return null;
  const side = (link: PagerLink, forward: boolean) => (
    <Link
      href={link.href}
      style={link.accent ? ({ "--accent": link.accent } as CSSProperties) : undefined}
      className={`group block py-8 ${forward ? "sm:pl-10 sm:text-right" : "sm:pr-10"}`}
    >
      <span className={`flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-dim ${forward ? "sm:justify-end" : ""}`}>
        {!forward && <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />}
        {link.label}
        {forward && <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
      </span>
      <span
        className={`display mt-3 block text-balance text-4xl transition-colors md:text-5xl ${
          link.accent ? "text-accent" : "text-parchment group-hover:text-gold-bright"
        }`}
      >
        {link.title}
      </span>
      {link.sub && <span className="mt-2 line-clamp-2 font-serif text-xl leading-snug text-parchment/80">{link.sub}</span>}
    </Link>
  );
  return (
    <nav aria-label={label} className={className}>
      <div className="grid border-t border-line-strong sm:grid-cols-2">
        <div>{previous && side(previous, false)}</div>
        <div className={`border-line ${previous && next ? "border-t sm:border-l sm:border-t-0" : ""}`}>{next && side(next, true)}</div>
      </div>
    </nav>
  );
}
