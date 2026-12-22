import { ArrowRight, FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CertaintyBadge } from "@/components/certainty";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { whatIfScenarios } from "@/lib/content";

export const metadata: Metadata = {
  title: "What If? Alternate Histories",
  description:
    "Carefully reasoned alternate-history scenarios, each anchored in the documented record and clearly labelled as speculation.",
  alternates: { canonical: "/what-if" },
};

export default function WhatIfPage() {
  return (
    <>
      <PageHero
        eyebrow="What if?"
        title="The roads history did not take"
        lede="Counterfactuals are a way of asking why things happened as they did. Each scenario begins with the documented record, names one point of departure, and then reasons forward, with every step graded for plausibility."
        trail={[{ label: "What If?", href: "/what-if" }]}
      >
        <p className="mt-8 flex max-w-2xl items-start gap-3 border border-dashed border-fuchsia-300/40 bg-fuchsia-300/[0.04] p-4 text-sm leading-relaxed text-parchment/85">
          <FlaskConical className="mt-0.5 h-5 w-5 shrink-0 text-fuchsia-200" strokeWidth={1.5} aria-hidden="true" />
          <span>
            Everything in this section beyond the heading “The record” is hypothetical. It did not happen. It is marked
            with a dashed border wherever it appears.
          </span>
        </p>
      </PageHero>
      <div className="container-page">
        <ol className="grid gap-6 md:grid-cols-2">
          {whatIfScenarios.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 0.06}>
              <Link
                href={`/what-if/${s.slug}`}
                className="group flex h-full flex-col border border-dashed border-fuchsia-300/30 bg-ink-850 p-7 transition-colors hover:border-fuchsia-200/70 md:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-xl text-gold-deep">Scenario {String(i + 1).padStart(2, "0")}</span>
                  <CertaintyBadge kind="hypothetical" />
                </div>
                <h2 className="display mt-8 text-balance text-4xl text-parchment group-hover:text-gold-bright">{s.title}</h2>
                <p className="mt-4 flex-1 leading-relaxed text-muted">{s.summary}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.18em] text-dim">Point of departure · {s.divergence.date}</p>
                <p className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold">
                  Explore the scenario
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </p>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </>
  );
}
