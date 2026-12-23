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
        <ol className="border-t border-dashed border-fuchsia-300/40">
          {whatIfScenarios.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={Math.min(i, 3) * 0.05} className="border-b border-dashed border-fuchsia-300/25">
              <Link href={`/what-if/${s.slug}`} className="group grid gap-x-14 gap-y-6 py-12 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:py-16">
                <div>
                  <p className="font-serif text-xl text-gold-deep">Scenario {String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-5 text-[0.68rem] uppercase tracking-[0.2em] text-fuchsia-100/80">History departs</p>
                  <p className="display mt-1 text-balance text-4xl text-fuchsia-100 md:text-5xl">{s.divergence.date}</p>
                  <div className="mt-5">
                    <CertaintyBadge kind="hypothetical" />
                  </div>
                </div>
                <div className="md:border-l md:border-dashed md:border-fuchsia-300/30 md:pl-14">
                  <h2 className="display text-balance text-4xl text-parchment transition-colors group-hover:text-gold-bright md:text-6xl">{s.title}</h2>
                  <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-parchment/75">{s.summary}</p>
                  <p className="mt-7 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-gold">
                    Explore the scenario
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </>
  );
}
