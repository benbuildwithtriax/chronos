import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { lifeFeatures } from "@/lib/content";
import { LIFE_THEME_LABEL } from "@/lib/life-themes";

export const metadata: Metadata = {
  title: "Everyday Life Through Time",
  description: "Not only what happened, but what ordinary days were like: food, homes, transport, school, work, radio, television and the telephone, from the 1920s to the 2000s.",
  alternates: { canonical: "/everyday-life" },
};

export default function EverydayLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Everyday life"
        title={
          <>
            What was an <em className="text-gold-bright">ordinary day</em> like?
          </>
        }
        lede="History is usually told through leaders and turning points. These features ask smaller questions: how people cooked, travelled, learned, worked and kept in touch."
        trail={[{ label: "Everyday life", href: "/everyday-life" }]}
      />
      <div className="container-page">
        <p className="max-w-[70ch] border-l border-gold pl-5 text-sm leading-relaxed text-muted">
          Each feature marks which parts are documented fact and which are a general picture drawn from the work of historians. Daily life differed
          enormously by wealth, place and gender; no single description fits everyone.
        </p>
        <ol className="mt-12 border-t border-line-strong" data-testid="life-list">
          {lifeFeatures.map((f) => (
            <Reveal as="li" key={f.slug} className="border-b border-line">
              <Link href={`/everyday-life/${f.slug}`} className="group grid gap-x-10 gap-y-3 py-9 md:grid-cols-[9rem_minmax(0,1fr)_auto] md:items-baseline">
                <span className="font-serif text-3xl text-gold-deep">{f.period}</span>
                <span>
                  <span className="display block text-3xl text-parchment group-hover:text-gold-bright md:text-4xl">{f.question}</span>
                  <span className="mt-3 block max-w-[62ch] leading-relaxed text-muted">{f.summary}</span>
                  <span className="mt-3 block text-xs text-dim">
                    {f.place} · {f.themes.map((t) => LIFE_THEME_LABEL[t]).join(" · ")}
                  </span>
                </span>
                <ArrowRight className="hidden h-5 w-5 text-gold transition-transform group-hover:translate-x-1 md:block" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </>
  );
}
