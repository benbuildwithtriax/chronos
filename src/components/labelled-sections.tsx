import type { LabelledSection } from "@/lib/types";
import { CertaintyBadge } from "./certainty";
import { Reveal } from "./motion";

/** Prose sections that each carry a visible certainty label: fact, interpretation or disputed. */
export function LabelledSections({ sections }: { sections: LabelledSection[] }) {
  return (
    <div className="space-y-16">
      {sections.map((s, i) => (
        <Reveal as="section" key={s.heading} aria-labelledby={`sec-${i}`}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <h2 id={`sec-${i}`} className="display text-3xl text-parchment md:text-4xl">
              {s.heading}
            </h2>
            <CertaintyBadge kind={s.certainty} />
          </div>
          <div className="prose-museum mt-6">
            {s.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
