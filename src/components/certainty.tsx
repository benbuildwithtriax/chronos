import { BadgeCheck, FlaskConical, MessagesSquare, Scale } from "lucide-react";
import type { Certainty } from "@/lib/types";

export const certaintyMeta: Record<Certainty, { label: string; description: string; className: string }> = {
  established: {
    label: "Established fact",
    description: "Documented in the historical record and broadly agreed by historians.",
    className: "border-emerald-300/30 text-emerald-200",
  },
  interpretation: {
    label: "Historical interpretation",
    description: "A reading of causes or significance. Historians may weigh it differently.",
    className: "border-sky-300/30 text-sky-200",
  },
  disputed: {
    label: "Disputed",
    description: "Sources or scholars materially disagree on this point.",
    className: "border-amber-300/40 text-amber-200",
  },
  hypothetical: {
    label: "Hypothetical",
    description: "Speculation about what did not happen. Not history.",
    className: "border-fuchsia-300/35 text-fuchsia-200",
  },
};

const icons = {
  established: BadgeCheck,
  interpretation: MessagesSquare,
  disputed: Scale,
  hypothetical: FlaskConical,
} as const;

/** A small label telling the reader how firmly a passage is supported. */
export function CertaintyBadge({ kind, className = "" }: { kind: Certainty; className?: string }) {
  const meta = certaintyMeta[kind];
  const Icon = icons[kind];
  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[0.66rem] font-medium uppercase tracking-[0.16em] ${meta.className} ${className}`}
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
