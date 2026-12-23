"use client";

import { ArrowRight, ChevronRight, CornerDownRight, Route, Shuffle } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId, useMemo } from "react";
import type { ConnectionGraph, GraphNode, NodeKind } from "@/lib/connections";

interface Props {
  graph: ConnectionGraph;
  /** Shown when the URL names no starting point. */
  defaultId: string;
  /** Well-connected entries offered as starting points. */
  hubs: string[];
  kindLabel: Record<NodeKind, string>;
}

interface Neighbour {
  node: GraphNode;
  reasons: string[];
  degree: number;
}

const KIND_ORDER: NodeKind[] = ["event", "person", "civilization", "life", "exhibit", "gallery"];
const GROUP_LABEL: Record<NodeKind, string> = {
  event: "Events",
  person: "People",
  civilization: "Africa through time",
  life: "Everyday life",
  exhibit: "Technology exhibits",
  gallery: "Technology galleries",
};
const MAX_TRAIL = 8;

/**
 * One entry at the centre, everything the archive connects to it on either
 * side: what came before on the left, what followed on the right. Choosing a
 * neighbour moves it to the centre. The position, the path taken and any
 * traced route live in the URL (?at=…&via=…&to=…).
 */
export function ConnectionsExplorer({ graph, defaultId, hubs, kindLabel }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const jumpId = useId();
  const traceId = useId();

  const { byId, adjacency } = useMemo(() => {
    const byId = new Map(graph.nodes.map((n) => [n.id, n]));
    const adjacency = new Map<string, { id: string; reasons: string[] }[]>();
    const add = (from: string, to: string, reasons: string[]) => adjacency.set(from, [...(adjacency.get(from) ?? []), { id: to, reasons }]);
    for (const e of graph.edges) {
      add(e.a, e.b, e.reasons);
      add(e.b, e.a, e.reasons);
    }
    return { byId, adjacency };
  }, [graph]);

  const focus = byId.get(params.get("at") ?? "") ?? byId.get(defaultId)!;
  const trail = (params.get("via") ?? "")
    .split(",")
    .map((id) => byId.get(id))
    .filter((n): n is GraphNode => Boolean(n));
  const target = byId.get(params.get("to") ?? "");

  const go = (id: string, via: GraphNode[], to?: string) => {
    const next = new URLSearchParams();
    next.set("at", id);
    if (via.length) next.set("via", via.slice(-MAX_TRAIL).map((n) => n.id).join(","));
    if (to && to !== id) next.set("to", to);
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  };
  /** Move a neighbour to the centre, remembering where we came from. */
  const visit = (id: string) => go(id, [...trail.filter((n) => n.id !== id), focus], target?.id);
  const random = () => {
    const pool = graph.nodes.filter((n) => n.id !== focus.id && (adjacency.get(n.id)?.length ?? 0) >= 3);
    go(pool[Math.floor(Math.random() * pool.length)].id, []);
  };

  const neighbours: Neighbour[] = (adjacency.get(focus.id) ?? []).map((n) => ({
    node: byId.get(n.id)!,
    reasons: n.reasons,
    degree: adjacency.get(n.id)?.length ?? 0,
  }));
  // People and galleries have no single moment, so they sit beneath the chronology.
  const timed = (n: Neighbour) => n.node.year !== undefined && n.node.kind !== "person" && n.node.kind !== "gallery";
  const anchored = focus.year !== undefined && focus.kind !== "person" && focus.kind !== "gallery";
  const byYear = (a: Neighbour, b: Neighbour) => a.node.year! - b.node.year! || a.node.title.localeCompare(b.node.title);
  const before = anchored ? neighbours.filter((n) => timed(n) && n.node.year! < focus.year!).sort(byYear) : [];
  const after = neighbours.filter((n) => timed(n) && (!anchored || n.node.year! >= focus.year!)).sort(byYear);
  const persons = neighbours.filter((n) => n.node.kind === "person").sort((a, b) => a.node.title.localeCompare(b.node.title));
  const galleries = neighbours.filter((n) => n.node.kind === "gallery");

  // Shortest chain of stated connections from the centre to a chosen entry.
  const route = (() => {
    if (!target || target.id === focus.id) return null;
    const previous = new Map<string, { id: string; reasons: string[] }>();
    const queue = [focus.id];
    const seen = new Set(queue);
    while (queue.length) {
      const id = queue.shift()!;
      if (id === target.id) break;
      for (const n of adjacency.get(id) ?? []) {
        if (seen.has(n.id)) continue;
        seen.add(n.id);
        previous.set(n.id, { id, reasons: n.reasons });
        queue.push(n.id);
      }
    }
    if (!previous.has(target.id)) return [];
    const steps: { node: GraphNode; reasons: string[] }[] = [];
    for (let id = target.id; id !== focus.id; id = previous.get(id)!.id) steps.unshift({ node: byId.get(id)!, reasons: previous.get(id)!.reasons });
    return steps;
  })();

  const grouped = KIND_ORDER.map((kind) => ({ kind, nodes: graph.nodes.filter((n) => n.kind === kind).sort((a, b) => a.title.localeCompare(b.title)) })).filter((g) => g.nodes.length);
  const options = grouped.map((g) => (
    <optgroup key={g.kind} label={GROUP_LABEL[g.kind]}>
      {g.nodes.map((n) => (
        <option key={n.id} value={n.id}>
          {n.title}
        </option>
      ))}
    </optgroup>
  ));

  return (
    <div data-testid="connections">
      {/* ── Where to start ── */}
      <div className="flex flex-wrap items-end gap-x-8 gap-y-4 border-y border-line py-5">
        <label htmlFor={jumpId} className="flex flex-col gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted">
          Put at the centre
          <select
            id={jumpId}
            value={focus.id}
            onChange={(e) => go(e.target.value, [])}
            className="h-11 max-w-[min(22rem,80vw)] border-0 border-b border-line-strong bg-ink-900 pl-0 pr-6 font-serif text-lg normal-case tracking-normal text-parchment focus-visible:border-gold"
            data-testid="connections-jump"
          >
            {options}
          </select>
        </label>
        <button type="button" onClick={random} className="flex h-11 items-center gap-2 border-b border-line-strong text-xs uppercase tracking-[0.16em] text-parchment/85 hover:border-gold hover:text-gold-bright" data-testid="connections-random">
          <Shuffle className="h-4 w-4" aria-hidden="true" /> Somewhere unexpected
        </button>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <li className="text-[0.7rem] uppercase tracking-[0.2em] text-dim">Or begin with</li>
          {hubs
            .map((id) => byId.get(id))
            .filter((n): n is GraphNode => Boolean(n) && n!.id !== focus.id)
            .slice(0, 5)
            .map((n) => (
              <li key={n.id}>
                <button type="button" onClick={() => go(n.id, [])} className="link-gold text-left">
                  {n.title}
                </button>
              </li>
            ))}
        </ul>
      </div>

      {/* ── The path so far ── */}
      {trail.length > 0 && (
        <nav aria-label="Your path so far" className="mt-5 flex flex-wrap items-center gap-x-1 gap-y-2 text-xs text-muted" data-testid="connections-trail">
          <span className="mr-2 uppercase tracking-[0.18em] text-dim">Your path</span>
          {trail.map((n, i) => (
            <span key={n.id} className="flex items-center gap-1">
              <button type="button" onClick={() => go(n.id, trail.slice(0, i), target?.id)} className="underline decoration-line-strong underline-offset-4 hover:text-gold-bright">
                {n.title}
              </button>
              <ChevronRight className="h-3 w-3 text-dim" aria-hidden="true" />
            </span>
          ))}
          <span className="text-parchment">{focus.title}</span>
        </nav>
      )}

      {/* ── The map ── */}
      <div className="mt-10 grid gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,25rem)_minmax(0,1fr)]" aria-live="polite">
        <Column heading="What came before" side="before" items={before} visit={visit} kindLabel={kindLabel} empty={anchored ? "Nothing earlier in the archive connects here." : "This entry spans many years, so its connections are listed in order on the right."} />

        <div className="order-first lg:order-none lg:px-7">
          <div className="conn-focus relative border-y border-gold/70 py-8 lg:sticky lg:top-28" data-testid="connections-focus">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-gold">
              {kindLabel[focus.kind]} · {focus.when}
            </p>
            <h2 className="display mt-3 text-balance text-4xl text-parchment">{focus.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-parchment/80">{focus.summary}</p>
            <p className="mt-5 text-xs text-dim">
              {neighbours.length} {neighbours.length === 1 ? "connection" : "connections"} in the archive
            </p>
            <Link href={focus.href} className="btn btn-primary mt-5 w-full">
              Read the full entry <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Column heading={anchored ? "What followed" : "Connected, in order"} side="after" items={after} visit={visit} kindLabel={kindLabel} empty="Nothing later in the archive connects here yet." />
      </div>

      {(persons.length > 0 || galleries.length > 0) && (
        <div className="mt-12 grid gap-10 border-t border-line pt-8 lg:grid-cols-2">
          {persons.length > 0 && <Row heading="The people in it" items={persons} visit={visit} />}
          {galleries.length > 0 && <Row heading="The technology behind it" items={galleries} visit={visit} />}
        </div>
      )}

      {/* ── Trace a route ── */}
      <section aria-labelledby={`${traceId}-h`} className="mt-16 border-t border-line-strong pt-10" data-testid="connections-trace">
        <p className="flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-gold">
          <Route className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" /> Trace a route
        </p>
        <h2 id={`${traceId}-h`} className="display mt-3 text-3xl text-parchment md:text-4xl">
          How does {focus.title} lead to…
        </h2>
        <label htmlFor={traceId} className="sr-only">
          Choose where the route should end
        </label>
        <select
          id={traceId}
          value={target?.id ?? ""}
          onChange={(e) => go(focus.id, trail, e.target.value || undefined)}
          className="mt-5 h-12 w-full max-w-md border-0 border-b border-line-strong bg-ink-900 pl-0 pr-6 font-serif text-xl text-parchment focus-visible:border-gold"
          data-testid="connections-target"
        >
          <option value="">Choose any entry in the archive</option>
          {options}
        </select>

        {route && route.length === 0 && target && (
          <p className="mt-6 text-sm text-muted">The archive records no chain of connections between these two. That is a statement about the archive, not about history.</p>
        )}
        {route && route.length > 0 && target && (
          <>
            <p className="mt-6 text-sm text-muted" data-testid="connections-route-length">
              {route.length} {route.length === 1 ? "step" : "steps"}, each one a connection the archive states. It is the shortest such chain, not a claim that one caused the other.
            </p>
            <ol className="mt-6 space-y-5">
              <li className="font-serif text-2xl text-parchment">{focus.title}</li>
              {route.map((step) => (
                <li key={step.node.id} className="flex gap-3">
                  <CornerDownRight className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <p className="max-w-[70ch] text-xs leading-relaxed text-muted">{step.reasons[0]}</p>
                    <button type="button" onClick={() => visit(step.node.id)} className="mt-1 text-left font-serif text-2xl text-parchment hover:text-gold-bright">
                      {step.node.title}
                    </button>
                    <p className="text-xs text-dim">{step.node.when}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
    </div>
  );
}

function Column({
  heading,
  side,
  items,
  visit,
  kindLabel,
  empty,
}: {
  heading: string;
  side: "before" | "after";
  items: Neighbour[];
  visit: (id: string) => void;
  kindLabel: Record<NodeKind, string>;
  empty: string;
}) {
  const isBefore = side === "before";
  return (
    <section aria-label={heading} className={isBefore ? "lg:border-r lg:border-line-strong lg:pr-7" : "lg:border-l lg:border-line-strong lg:pl-7"} data-testid={`connections-${side}`}>
      <h3 className={`text-[0.7rem] font-medium uppercase tracking-[0.2em] text-copper-bright ${isBefore ? "lg:text-right" : ""}`}>{heading}</h3>
      {items.length === 0 ? (
        <p className={`mt-5 text-sm leading-relaxed text-dim ${isBefore ? "lg:text-right" : ""}`}>{empty}</p>
      ) : (
        <ol className="mt-5 border-t border-line">
          {items.map((n) => (
            <li key={n.node.id} className={`conn-item relative ${isBefore ? "conn-before" : "conn-after"}`}>
              <button
                type="button"
                onClick={() => visit(n.node.id)}
                className={`group block w-full border-b border-line py-4 text-left transition-colors hover:border-gold ${isBefore ? "lg:text-right" : ""}`}
                data-testid="connections-neighbour"
              >
                <span className="block text-xs text-gold">
                  {n.node.when}
                  {n.node.kind !== "event" && <span className="text-dim"> · {kindLabel[n.node.kind]}</span>}
                </span>
                <span className="mt-1 block font-serif text-xl leading-snug text-parchment group-hover:text-gold-bright">{n.node.title}</span>
                <span className="mt-2 block text-xs leading-relaxed text-muted">{n.reasons.find((r) => r.includes(": ")) ?? n.reasons[0]}</span>
                {n.degree > 1 && (
                  <span className="mt-2 block text-[0.68rem] uppercase tracking-[0.16em] text-dim">
                    {n.degree - 1} more {n.degree - 1 === 1 ? "connection" : "connections"} from here
                  </span>
                )}
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function Row({ heading, items, visit }: { heading: string; items: Neighbour[]; visit: (id: string) => void }) {
  return (
    <section aria-label={heading}>
      <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-copper-bright">{heading}</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {items.map((n) => (
          <li key={n.node.id}>
            <button type="button" onClick={() => visit(n.node.id)} className="group flex w-full items-baseline justify-between gap-4 py-3 text-left" data-testid="connections-neighbour">
              <span>
                <span className="font-serif text-xl text-parchment group-hover:text-gold-bright">{n.node.title}</span>
                <span className="mt-0.5 block text-xs text-dim">{n.node.summary}</span>
              </span>
              <span className="shrink-0 text-xs tabular-nums text-dim">{n.node.when}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
