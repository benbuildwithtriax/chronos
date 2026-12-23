import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ConnectionsExplorer } from "@/components/connections-explorer";
import { Enter } from "@/components/motion";
import { buildGraph, kindLabel } from "@/lib/connections";

export const metadata: Metadata = {
  title: "Connections: How History Links Together",
  description:
    "Follow history from one event to the next. Put any event, person, kingdom or invention at the centre and see what led to it, what followed, and the shortest chain of connections to anything else in the archive.",
  alternates: { canonical: "/connections" },
};

export default function ConnectionsPage() {
  const graph = buildGraph();
  const degree = new Map<string, number>();
  for (const e of graph.edges) for (const id of [e.a, e.b]) degree.set(id, (degree.get(id) ?? 0) + 1);
  const hubs = [...graph.nodes]
    .filter((n) => n.kind === "event")
    .sort((a, b) => (degree.get(b.id) ?? 0) - (degree.get(a.id) ?? 0))
    .slice(0, 6)
    .map((n) => n.id);

  return (
    <>
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgb(185_118_79/0.14),transparent_60%)]" aria-hidden="true" />
        <div className="container-page pb-10 pt-32 md:pt-40">
          <Breadcrumbs trail={[{ label: "Connections", href: "/connections" }]} className="mb-8" />
          <Enter>
            <p className="eyebrow">The connections engine</p>
            <h1 className="display mt-4 max-w-4xl text-balance text-5xl text-parchment sm:text-6xl lg:text-7xl">
              Nothing in history <em className="font-normal text-gold-bright">happens alone</em>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-parchment/80">
              {graph.nodes.length} entries joined by {graph.edges.length} connections. Put one at the centre and see what came before it and what followed.
              Choose any neighbour and the map turns around it.
            </p>
          </Enter>
        </div>
      </header>

      <div className="container-page">
        <Suspense fallback={<p className="py-24 text-muted">Drawing the connections…</p>}>
          <ConnectionsExplorer graph={graph} defaultId="event:nigerian-independence" hubs={hubs} kindLabel={kindLabel} />
        </Suspense>
      </div>

      <section aria-labelledby="conn-method" className="container-page mt-20 grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <h2 id="conn-method" className="eyebrow">
          What a connection is
        </h2>
        <div className="prose-museum">
          <p>
            Every line here was drawn by an editor, not by an algorithm: one article lists another as related, names a person, or follows another on a
            curated journey, where the reason is written out. The engine only gathers those links into one map. It does not guess at new ones.
          </p>
          <p>
            A connection is not a claim of cause. “Before” and “after” describe order in time. Where the archive does argue that one thing led to
            another, the wording beside the line says so, and the full article gives the sources.
          </p>
        </div>
      </section>
    </>
  );
}
