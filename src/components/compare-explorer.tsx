"use client";

import { ArrowLeftRight, ArrowRight, RotateCw } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useState } from "react";
import type { CompareKind, CompareLine, CompareOption, CompareProfile, CompareSection } from "@/lib/compare";
import { ArchiveFigure } from "./archive-figure";

interface ModeConfig {
  kind: CompareKind;
  /** "Two years" */
  label: string;
  /** "year" */
  noun: string;
  options: CompareOption[];
  defaults: [string, string];
  /** Pairs worth starting from. */
  pairs: { a: string; b: string; label: string }[];
}

type Side = "a" | "b";

const SIDE_TEXT: Record<Side, string> = { a: "text-gold", b: "text-copper-bright" };
const SIDE_BORDER: Record<Side, string> = { a: "border-gold/60", b: "border-copper-bright/60" };
const SIDE_BG: Record<Side, string> = { a: "bg-gold", b: "bg-copper-bright" };

/* Profiles are small static files; each is fetched once and kept for the visit. */
const cache = new Map<string, Promise<CompareProfile>>();
function load(key: string): Promise<CompareProfile> {
  let request = cache.get(key);
  if (!request) {
    request = fetch(`/data/compare/${key}`).then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.json() as Promise<CompareProfile>;
    });
    request.catch(() => cache.delete(key));
    cache.set(key, request);
  }
  return request;
}

type Loaded = { key: string; profile?: CompareProfile; failed?: boolean };

function useProfile(kind: CompareKind, id: string, attempt: number) {
  const key = `${kind}/${id}`;
  const [state, setState] = useState<Loaded | null>(null);
  useEffect(() => {
    let live = true;
    load(key).then(
      (profile) => live && setState({ key, profile }),
      () => live && setState({ key, failed: true }),
    );
    return () => {
      live = false;
    };
  }, [key, attempt]);
  // A result for an earlier choice is not a result for this one.
  return state?.key === key ? state : null;
}

/**
 * Sets two years, two decades or two centuries side by side, section by
 * section. The mode and both choices live in the URL (?mode=…&a=…&b=…), so a
 * comparison can be shared or bookmarked.
 */
export function CompareExplorer({ modes }: { modes: ModeConfig[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const selectA = useId();
  const selectB = useId();
  const [attempt, setAttempt] = useState(0);

  const mode = modes.find((m) => m.kind === params.get("mode")) ?? modes[0];
  const valid = (id: string | null, fallback: string) => (mode.options.some((o) => o.id === id) ? id! : fallback);
  const a = valid(params.get("a"), mode.defaults[0]);
  const b = valid(params.get("b"), mode.defaults[1]);

  const go = (kind: CompareKind, nextA?: string, nextB?: string) => {
    const next = new URLSearchParams({ mode: kind });
    if (nextA) next.set("a", nextA);
    if (nextB) next.set("b", nextB);
    router.push(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const left = useProfile(mode.kind, a, attempt);
  const right = useProfile(mode.kind, b, attempt);
  const failed = left?.failed || right?.failed;
  const ready = left?.profile && right?.profile ? { a: left.profile, b: right.profile } : null;

  const selectClass =
    "w-full appearance-none border bg-ink-900 px-4 py-3.5 pr-10 font-serif text-xl text-parchment focus-visible:border-gold";

  const picker = (side: Side, id: string, value: string, onChange: (v: string) => void) => {
    const groups = [...new Set(mode.options.map((o) => o.group))];
    return (
      <div>
        <label htmlFor={id} className={`eyebrow ${SIDE_TEXT[side]}`}>
          {side === "a" ? `First ${mode.noun}` : `Second ${mode.noun}`}
        </label>
        <div className="relative mt-3">
          <select
            id={id}
            data-testid={`compare-${side}`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${selectClass} ${SIDE_BORDER[side]}`}
          >
            {groups.map((group) => {
              const options = mode.options
                .filter((o) => o.group === group)
                .map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ));
              return group ? (
                <optgroup key={group} label={group}>
                  {options}
                </optgroup>
              ) : (
                options
              );
            })}
          </select>
          <span className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 ${SIDE_TEXT[side]}`} aria-hidden="true">
            ▾
          </span>
        </div>
      </div>
    );
  };

  return (
    <div data-testid="compare">
      <div role="group" aria-label="What to compare" className="flex flex-wrap gap-px border border-line bg-line sm:inline-flex">
        {modes.map((m) => (
          <button
            key={m.kind}
            type="button"
            data-testid={`compare-mode-${m.kind}`}
            aria-pressed={m.kind === mode.kind}
            onClick={() => go(m.kind)}
            className={`flex-1 px-6 py-3.5 text-xs uppercase tracking-[0.18em] transition-colors sm:flex-none ${
              m.kind === mode.kind ? "bg-gold text-ink-950" : "bg-ink-900 text-parchment hover:text-gold-bright"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid items-end gap-4 md:grid-cols-[1fr_auto_1fr]">
        {picker("a", selectA, a, (v) => go(mode.kind, v, b))}
        <button
          type="button"
          data-testid="compare-swap"
          onClick={() => go(mode.kind, b, a)}
          className="mx-auto flex h-[3.4rem] w-[3.4rem] items-center justify-center border border-line-strong text-gold transition-colors hover:border-gold hover:text-gold-bright"
          aria-label="Swap the two sides"
        >
          <ArrowLeftRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
        {picker("b", selectB, b, (v) => go(mode.kind, a, v))}
      </div>

      <p className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm text-muted">
        <span className="eyebrow !text-dim">Or try</span>
        {mode.pairs.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => go(mode.kind, p.a, p.b)}
            className="link-gold font-serif text-lg"
          >
            {p.label}
          </button>
        ))}
      </p>

      <div className="mt-12" aria-live="polite" aria-busy={!ready && !failed}>
        {failed ? (
          <div role="alert" className="border-l-2 border-gold/50 pl-6 md:pl-10" data-testid="compare-error">
            <p className="font-serif text-2xl text-parchment">This comparison could not be loaded.</p>
            <p className="mt-2 text-sm text-muted">The connection may have dropped. Your choices are kept.</p>
            <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn btn-ghost mt-6">
              <RotateCw className="h-4 w-4" aria-hidden="true" /> Try again
            </button>
          </div>
        ) : ready ? (
          <Comparison a={ready.a} b={ready.b} noun={mode.noun} />
        ) : (
          <Skeleton />
        )}
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div data-testid="compare-loading">
      <p className="sr-only">Loading the comparison…</p>
      <div className="grid gap-6 md:grid-cols-2" aria-hidden="true">
        {[0, 1].map((i) => (
          <div key={i} className="h-72 animate-pulse border-t-2 border-line pt-7 motion-reduce:animate-none">
            <div className="h-16 w-40 bg-ink-800" />
            <div className="mt-6 h-5 w-3/4 bg-ink-800" />
            <div className="mt-3 h-5 w-1/2 bg-ink-800" />
          </div>
        ))}
      </div>
    </div>
  );
}

function distance(a: CompareProfile, b: CompareProfile, noun: string): string {
  const [first, second] = a.span[0] <= b.span[0] ? [a, b] : [b, a];
  if (first.id === second.id) return `The same ${noun} on both sides. Choose another to compare.`;
  const years = second.span[0] - first.span[0] - (first.span[0] < 0 && second.span[0] > 0 ? 1 : 0);
  if (a.kind === "years") {
    return `${years} ${years === 1 ? "year" : "years"} apart. Someone born in ${first.label} turned ${years} in ${second.label}.`;
  }
  if (a.kind === "decades") {
    const n = Math.round(years / 10);
    return `${n} ${n === 1 ? "decade" : "decades"} apart: a child of the ${first.label} was about ${years} when the ${second.label} began.`;
  }
  const n = Math.round(years / 100);
  return `${n} ${n === 1 ? "century" : "centuries"} apart, about ${Math.round(years / 25)} generations.`;
}

function Comparison({ a, b, noun }: { a: CompareProfile; b: CompareProfile; noun: string }) {
  const order = [...a.sections, ...b.sections.filter((s) => !a.sections.some((x) => x.key === s.key))];
  const rows = order
    .map((s) => ({
      key: s.key,
      label: s.label,
      a: a.sections.find((x) => x.key === s.key),
      b: b.sections.find((x) => x.key === s.key),
    }))
    .filter((r) => r.a?.lines.length || r.b?.lines.length);

  return (
    <div>
      <p data-testid="compare-distance" className="font-serif text-2xl leading-snug text-parchment md:text-3xl">
        {distance(a, b, noun)}
      </p>

      <div className="mt-10 grid gap-x-14 gap-y-12 md:grid-cols-2">
        <Summary profile={a} side="a" />
        <Summary profile={b} side="b" />
      </div>

      {rows.map((row) => (
        <section key={row.key} aria-labelledby={`compare-${row.key}`} data-testid="compare-section" className="mt-14 border-t border-line pt-8">
          <h2 id={`compare-${row.key}`} className="display text-3xl text-parchment md:text-4xl">
            {row.label}
          </h2>
          <div className="mt-6 grid gap-x-12 gap-y-10 md:grid-cols-2">
            <Column profile={a} section={row.a} side="a" />
            <Column profile={b} section={row.b} side="b" />
          </div>
        </section>
      ))}
    </div>
  );
}

function Summary({ profile, side }: { profile: CompareProfile; side: Side }) {
  return (
    <article data-testid={`compare-summary-${side}`} className={`flex flex-col border-t-2 pt-7 ${SIDE_BORDER[side]}`}>
      <p className={`display text-6xl leading-none sm:text-7xl ${SIDE_TEXT[side]}`}>{profile.label}</p>
      {profile.title && <p className="mt-4 font-serif text-2xl leading-snug text-parchment">{profile.title}</p>}
      {profile.tagline && <p className="mt-2 text-sm leading-relaxed text-muted">{profile.tagline}</p>}
      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
        {profile.stats.map((s) => (
          <div key={s.label}>
            <dd className="font-serif text-3xl tabular-nums text-parchment">{s.value}</dd>
            <dt className="text-xs text-dim">{s.label}</dt>
          </div>
        ))}
      </dl>
      {profile.note && <p className="mt-5 border-l border-line-strong pl-4 text-xs leading-relaxed text-muted">{profile.note}</p>}
      {profile.image && (
        <div className="mt-7">
          <ArchiveFigure image={profile.image} aspect="aspect-[16/9]" sizes="(min-width: 768px) 45vw, 100vw" />
          {profile.imageNote && <p className="mt-1 text-xs text-dim">Shown for: {profile.imageNote}.</p>}
        </div>
      )}
      {profile.href && (
        <Link href={profile.href} className="link-gold mt-auto inline-flex items-center gap-2 self-start pt-7 text-sm">
          {profile.hrefLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}

function Column({ profile, section, side }: { profile: CompareProfile; section?: CompareSection; side: Side }) {
  const lines = section?.lines ?? [];
  return (
    <div>
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted">
        <span className={`h-2 w-2 ${SIDE_BG[side]}`} aria-hidden="true" />
        <span className={SIDE_TEXT[side]}>{profile.label}</span>
      </p>
      {lines.length === 0 ? (
        <p className="mt-4 text-sm leading-relaxed text-dim">Nothing in the archive under this heading for {profile.label}.</p>
      ) : section?.compact ? (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-serif text-lg">
          {lines.map((line, i) => (
            <li key={i}>
              <LineTitle line={line} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-4 space-y-5">
          {lines.map((line, i) => (
            <li key={i} className="border-l border-line pl-4">
              {line.when && <p className="text-xs tabular-nums text-dim">{line.when}</p>}
              {line.title && (
                <p className="font-serif text-xl leading-snug text-parchment">
                  <LineTitle line={line} />
                </p>
              )}
              {line.text && <p className={`text-sm leading-relaxed text-parchment/80 ${line.title ? "mt-1" : ""}`}>{line.text}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function LineTitle({ line }: { line: CompareLine }) {
  return line.href ? (
    <Link href={line.href} className="link-gold">
      {line.title}
    </Link>
  ) : (
    <>{line.title}</>
  );
}
