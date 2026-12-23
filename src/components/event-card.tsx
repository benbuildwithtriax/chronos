import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { categoryMeta, getImage } from "@/lib/content";
import { formatDateRange } from "@/lib/dates";
import type { HistoricalEvent } from "@/lib/types";

export function CategoryTags({ event, max = 3 }: { event: HistoricalEvent; max?: number }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1" aria-label="Categories">
      {event.categories.slice(0, max).map((c) => (
        <li key={c} className="text-[0.66rem] uppercase tracking-[0.18em] text-copper-bright">
          {categoryMeta[c].label}
        </li>
      ))}
    </ul>
  );
}

/** Editorial card: photograph (when held) above date, title and summary. */
export function EventCard({
  event,
  variant = "standard",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  event: HistoricalEvent;
  variant?: "standard" | "feature" | "compact";
  sizes?: string;
}) {
  const image = getImage(`event:${event.slug}`);

  if (variant === "compact") {
    return (
      <Link
        href={`/events/${event.slug}`}
        className="group flex break-inside-avoid items-baseline gap-5 border-b border-line py-4 transition-colors hover:border-line-strong"
      >
        <span className="w-14 shrink-0 font-serif text-xl text-gold">{event.date.slice(0, 4)}</span>
        <span className="flex-1">
          <span className="font-serif text-xl leading-snug text-parchment group-hover:text-gold-bright">
            {event.title}
          </span>
          <span className="mt-1 block text-xs text-dim">{event.location}</span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 self-center text-dim transition-colors group-hover:text-gold-bright" aria-hidden="true" />
      </Link>
    );
  }

  const feature = variant === "feature";
  return (
    <article className="group relative flex h-full flex-col">
      {image ? (
        <div className={`relative overflow-hidden bg-ink-800 ${feature ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
          <Image src={image.src} alt={image.alt} fill sizes={sizes} className="photo photo-zoom object-cover" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
        </div>
      ) : (
        <div
          className={`relative flex items-end overflow-hidden border border-line bg-ink-850 p-6 ${feature ? "aspect-[16/10]" : "aspect-[4/3]"}`}
          aria-hidden="true"
        >
          <span className="font-serif text-7xl leading-none text-gold/25 transition-colors duration-500 group-hover:text-gold/45">
            {event.date.slice(0, 4)}
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">{formatDateRange(event.date, event.endDate)}</p>
        <h3 className={`mt-2 font-serif leading-tight text-parchment ${feature ? "text-3xl md:text-4xl" : "text-2xl"}`}>
          <Link href={`/events/${event.slug}`} className="after:absolute after:inset-0 group-hover:text-gold-bright">
            {event.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{event.summary}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="flex items-center gap-1.5 text-xs text-dim">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            {event.location}
          </p>
          <CategoryTags event={event} max={2} />
        </div>
      </div>
    </article>
  );
}
