import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ImageCredit } from "@/components/archive-figure";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { decades, eventsInDecade, getImage } from "@/lib/content";
import { decadeTheme } from "@/lib/decade-themes";

export const metadata: Metadata = {
  title: "The Decade Explorer: 1900s to 2020s",
  description:
    "Step into any decade from the 1900s to the 2020s. World events, African and Nigerian history, technology, music, fashion, politics and everyday life, decade by decade.",
  alternates: { canonical: "/decades" },
};

export default function DecadesPage() {
  return (
    <>
      <PageHero
        eyebrow="The decade explorer"
        title="Thirteen rooms, thirteen worlds"
        lede="Each decade has its own gallery: what happened across the world, in Africa and in Nigeria; what people built, wore, watched and listened to; and what an ordinary day was like."
        trail={[{ label: "Decades", href: "/decades" }]}
      />
      {/* The century as one line down the page: each decade hangs from it, photograph on one side, words on the other. */}
      <ol className="container-page" data-testid="decade-walk">
        {decades.map((d, i) => {
          const theme = decadeTheme(d.slug);
          const image = getImage(`decade:${d.slug}`);
          const accounts = eventsInDecade(d.slug).length;
          const flip = i % 2 === 1;
          return (
            <li
              key={d.slug}
              style={{ "--accent": theme.accent } as CSSProperties}
              className="grid gap-x-6 max-md:border-t max-md:border-line max-md:py-12 md:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] md:items-center"
            >
              <Reveal className={`${flip ? "md:order-3" : ""} md:py-14`}>
                {image ? (
                  <>
                    <Link href={`/decades/${d.slug}`} tabIndex={-1} aria-hidden="true" className="group relative block aspect-[3/2] overflow-hidden bg-ink-800">
                      <Image src={image.src} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="photo photo-zoom object-cover" priority={i === 0} />
                    </Link>
                    <p className="mt-3 text-xs leading-relaxed text-dim">
                      <span className="text-muted">{image.caption} </span>
                      <ImageCredit image={image} />
                    </p>
                  </>
                ) : (
                  <div className={`motif ${theme.motif} relative aspect-[3/2]`} aria-hidden="true" />
                )}
              </Reveal>

              <div className="relative order-2 hidden self-stretch md:block" aria-hidden="true">
                <span className={`absolute left-1/2 w-px -translate-x-1/2 bg-line-strong ${i === 0 ? "bottom-0 top-1/2" : i === decades.length - 1 ? "bottom-1/2 top-0" : "inset-y-0"}`} />
                <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-accent" />
              </div>

              <Reveal delay={0.06} className={`max-md:mt-8 md:py-14 ${flip ? "md:order-1 md:text-right" : "md:order-3"}`}>
                <p className="text-xs uppercase tracking-[0.18em] tabular-nums text-muted">
                  {d.startYear} – {d.startYear + 9}
                </p>
                <h2 className="mt-2">
                  <Link href={`/decades/${d.slug}`} className="group block">
                    <span className="display block text-7xl leading-[0.9] text-accent sm:text-8xl lg:text-9xl">{d.slug}</span>
                    <span className="display mt-3 block text-balance text-3xl text-parchment transition-colors group-hover:text-accent md:text-4xl">{d.title}</span>
                  </Link>
                </h2>
                <p className={`mt-4 max-w-md leading-relaxed text-parchment/75 ${flip ? "md:ml-auto" : ""}`}>{d.tagline}</p>
                <p className="mt-4 font-serif text-xl italic text-parchment/90">{d.themes.join(" · ")}</p>
                <p className={`mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] ${flip ? "md:justify-end" : ""}`}>
                  <Link href={`/decades/${d.slug}`} className="group inline-flex items-center gap-2 text-accent">
                    Enter the {d.slug} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  {accounts > 0 && (
                    <span className="text-dim">
                      {accounts} full {accounts === 1 ? "account" : "accounts"}
                    </span>
                  )}
                </p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </>
  );
}
