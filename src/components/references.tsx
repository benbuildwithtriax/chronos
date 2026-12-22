import { ArrowUpRight } from "lucide-react";
import type { Reference, ReferenceKind } from "@/lib/types";

const kindLabel: Record<ReferenceKind, string> = {
  archive: "Archive",
  museum: "Museum",
  university: "University",
  government: "Government record",
  institution: "Institution",
  journal: "Journal",
  reference: "Reference work",
  primary: "Primary source",
};

/** De-duplicates by URL, preserving order. */
export function uniqueReferences(refs: Reference[]): Reference[] {
  const seen = new Set<string>();
  return refs.filter((r) => (seen.has(r.url) ? false : (seen.add(r.url), true)));
}

export function References({
  references,
  title = "References",
  id = "references",
}: {
  references: Reference[];
  title?: string;
  id?: string;
}) {
  const refs = uniqueReferences(references);
  if (!refs.length) return null;
  return (
    <section aria-labelledby={id} className="border-t border-line pt-10">
      <h2 id={id} className="eyebrow">
        {title}
      </h2>
      <ol className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
        {refs.map((ref, i) => (
          <li key={ref.url} className="flex gap-4 text-sm">
            <span className="font-serif text-lg leading-none text-gold-deep" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <a
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-start gap-1 text-parchment/90 hover:text-gold-bright"
              >
                <span className="underline decoration-line-strong underline-offset-4 group-hover:decoration-gold">
                  {ref.title}
                </span>
                <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="mt-1 text-xs text-dim">
                {ref.publisher} · {kindLabel[ref.kind] ?? "Source"}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
