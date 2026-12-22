import { GitBranch } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CertaintyBadge } from "@/components/certainty";
import { EventCard } from "@/components/event-card";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { References } from "@/components/references";
import { getEvent, getWhatIf, whatIfScenarios } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";
import type { HistoricalEvent, Plausibility } from "@/lib/types";

// Only the curated slugs exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return whatIfScenarios.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/what-if/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getWhatIf(slug);
  if (!s) return {};
  return {
    title: `${s.title} An Alternate History`,
    description: `${s.summary} A clearly labelled hypothetical, grounded in the documented record.`,
    alternates: { canonical: `/what-if/${slug}` },
    openGraph: { type: "article", title: s.title, description: s.summary, url: `/what-if/${slug}` },
  };
}

const plausibility: Record<Plausibility, { label: string; level: number; note: string }> = {
  likely: { label: "Likely", level: 3, note: "Follows closely from the point of departure." },
  plausible: { label: "Plausible", level: 2, note: "Reasonable, but other outcomes were open." },
  speculative: { label: "Speculative", level: 1, note: "Far from the evidence. One possibility among many." },
};

export default async function WhatIfScenarioPage({ params }: PageProps<"/what-if/[slug]">) {
  const { slug } = await params;
  const s = getWhatIf(slug);
  if (!s) notFound();

  const related = s.related.map(getEvent).filter((e): e is HistoricalEvent => Boolean(e));
  const others = whatIfScenarios.filter((o) => o.slug !== slug).slice(0, 3);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: s.title,
          description: s.summary,
          genre: "Counterfactual history",
          url: absoluteUrl(`/what-if/${slug}`),
          inLanguage: "en-GB",
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <PageHero
        eyebrow="What if? · Alternate history"
        title={s.title}
        lede={s.summary}
        trail={[
          { label: "What If?", href: "/what-if" },
          { label: s.title, href: `/what-if/${slug}` },
        ]}
      >
        <div className="mt-8">
          <CertaintyBadge kind="hypothetical" />
        </div>
      </PageHero>

      <div className="container-page space-y-20">
        <Reveal as="section">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-strong pb-5">
            <div>
              <p className="eyebrow">Part one</p>
              <h2 className="display mt-2 text-4xl text-parchment md:text-5xl">The record</h2>
            </div>
            <CertaintyBadge kind="established" />
          </div>
          <p className="mt-5 text-sm text-muted">What actually happened. Everything in this part is documented history.</p>
          <ol className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
            {s.documented.map((p, i) => (
              <li key={p} className="flex gap-5">
                <span className="font-serif text-3xl leading-none text-gold-deep" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="leading-relaxed text-parchment/85">{p}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal as="section" className="border border-dashed border-fuchsia-300/40 bg-fuchsia-300/[0.03] p-7 md:p-12">
          <h2 className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-fuchsia-200">
            <GitBranch className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> The point of departure · {s.divergence.date}
          </h2>
          <p className="mt-5 max-w-4xl text-balance font-serif text-3xl leading-snug text-parchment md:text-4xl">
            {s.divergence.text}
          </p>
          <p className="mt-6 text-sm text-fuchsia-100/80">From here on, this page describes events that did not happen.</p>
        </Reveal>

        {/* The fork, drawn: one solid line for the record, one dashed for the branch that never was. */}
        <Reveal as="section" aria-labelledby="fork-h" data-testid="branch-diagram">
          <h2 id="fork-h" className="eyebrow">
            The fork in the road
          </h2>
          <div className="mt-6 overflow-x-auto pb-2" tabIndex={0} role="region" aria-label="Diagram of the real and hypothetical timelines">
            <div className="min-w-[46rem]">
              <div className="grid grid-cols-[11rem_minmax(0,1fr)]">
                <div className="relative border-b-2 border-gold pb-4 pr-6">
                  <p className="text-[0.66rem] uppercase tracking-[0.18em] text-gold">Documented history</p>
                  <p className="mt-1 font-serif text-xl text-parchment">Up to {s.divergence.date}</p>
                  <span className="absolute -bottom-[7px] -right-[6px] z-10 h-3 w-3 rotate-45 border-2 border-gold bg-ink-900" aria-hidden="true" />
                </div>
                <div className="border-b-2 border-gold pb-4 pl-8">
                  <p className="text-[0.66rem] uppercase tracking-[0.18em] text-gold">What actually happened</p>
                  <a href="#real" className="mt-1 inline-block font-serif text-xl text-parchment hover:text-gold-bright">
                    The real course of events →
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-[11rem_minmax(0,1fr)]">
                <div className="flex items-start justify-end pr-1 pt-3 text-[0.66rem] uppercase tracking-[0.18em] text-fuchsia-200">Point of departure</div>
                <ol className="ml-[-1px] flex border-l-2 border-dashed border-fuchsia-300/60 pt-10" style={{ borderBottomLeftRadius: "1.5rem" }}>
                  {s.timeline.map((step, i) => {
                    const p = plausibility[step.plausibility];
                    return (
                      <li key={step.title} className="relative flex-1 border-t-2 border-dashed border-fuchsia-300/60 pl-5 pr-3 pt-5">
                        <span
                          className="absolute -top-[7px] left-5 h-3 w-3 rounded-full border-2 border-fuchsia-200"
                          style={{ background: `rgb(245 208 254 / ${p.level / 3})` }}
                          aria-hidden="true"
                        />
                        <p className="text-xs text-fuchsia-100">{step.period}</p>
                        <p className="mt-1 font-serif text-lg leading-tight text-parchment">{step.title}</p>
                        <p className="mt-2 text-[0.66rem] uppercase tracking-[0.16em] text-fuchsia-100/80">
                          {i + 1} · {p.label}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
          <p className="mt-4 max-w-[70ch] text-xs leading-relaxed text-dim">
            The solid line is the record. The dashed line never happened. Paler points are further from the evidence: likely, then plausible, then
            speculative.
          </p>
        </Reveal>

        <section aria-labelledby="timeline">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-fuchsia-300/40 pb-5">
              <div>
                <p className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-fuchsia-200">Part two</p>
                <h2 id="timeline" className="display mt-2 text-4xl text-parchment md:text-5xl">
                  The hypothetical timeline
                </h2>
              </div>
              <CertaintyBadge kind="hypothetical" />
            </div>
          </Reveal>
          <ol className="mt-4">
            {s.timeline.map((step, i) => {
              const p = plausibility[step.plausibility];
              return (
                <Reveal as="li" key={step.title} delay={Math.min(i, 4) * 0.04}>
                  <div className="grid gap-x-10 gap-y-4 border-b border-dashed border-fuchsia-300/25 py-9 md:grid-cols-[13rem_minmax(0,1fr)]">
                    <div>
                      <p className="font-serif text-2xl text-fuchsia-100">{step.period}</p>
                      <p className="mt-4 flex items-center gap-2">
                        <span className="flex gap-1" aria-hidden="true">
                          {[1, 2, 3].map((n) => (
                            <span key={n} className={`h-1.5 w-6 ${n <= p.level ? "bg-fuchsia-200" : "bg-fuchsia-200/15"}`} />
                          ))}
                        </span>
                        <span className="text-xs uppercase tracking-[0.16em] text-fuchsia-100/90">{p.label}</span>
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-dim">{p.note}</p>
                    </div>
                    <div>
                      <h3 className="font-serif text-3xl leading-tight text-parchment">{step.title}</h3>
                      <p className="mt-3 max-w-[64ch] leading-relaxed text-parchment/80">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </section>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal as="section" className="plaque p-7 md:p-9">
            <h2 className="display text-3xl text-parchment">What would probably not have changed</h2>
            <p className="mt-2 text-sm text-muted">Forces larger than any single decision.</p>
            <ul className="mt-6 space-y-4">
              {s.constraints.map((c) => (
                <li key={c} className="flex gap-3 leading-relaxed text-parchment/85">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal as="section" className="plaque p-7 md:p-9" delay={0.06}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="display text-3xl text-parchment">Why the question is fair</h2>
              <CertaintyBadge kind="established" />
            </div>
            <p className="mt-2 text-sm text-muted">Documented near-misses and real scholarly debate.</p>
            <ul className="mt-6 space-y-4">
              {s.groundedIn.map((c) => (
                <li key={c} className="flex gap-3 leading-relaxed text-parchment/85">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="real">
            <p className="eyebrow">Back to the record</p>
            <h2 id="real" className="display mt-3 text-4xl text-parchment">
              What really happened
            </h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          </section>
        )}

        <References references={s.references} title="Sources for the documented history" />

        <nav aria-labelledby="more-what-if">
          <h2 id="more-what-if" className="eyebrow">
            More scenarios
          </h2>
          <ul className="mt-5 grid gap-px border border-line bg-line md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="bg-ink-900">
                <Link href={`/what-if/${o.slug}`} className="group block h-full p-6 hover:bg-ink-850">
                  <span className="font-serif text-2xl leading-tight text-parchment group-hover:text-gold-bright">{o.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
