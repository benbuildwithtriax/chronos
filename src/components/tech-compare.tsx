"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";
import { useId, useState } from "react";

export interface CompareItem {
  id: string;
  name: string;
  year: number;
  maker: string;
  summary: string;
  specs: Record<string, string>;
}

/** Sets any two generations of a technology side by side, specification by specification. */
export function TechCompare({ items, specFields }: { items: CompareItem[]; specFields: string[] }) {
  const [leftId, setLeftId] = useState(items[0].id);
  const [rightId, setRightId] = useState(items[items.length - 1].id);
  const leftSelect = useId();
  const rightSelect = useId();

  const left = items.find((i) => i.id === leftId) ?? items[0];
  const right = items.find((i) => i.id === rightId) ?? items[items.length - 1];
  const gap = Math.abs(right.year - left.year);

  const selectClass =
    "w-full appearance-none border border-line-strong bg-ink-900 px-4 py-3.5 pr-10 font-serif text-xl text-parchment focus-visible:border-gold";

  return (
    <div>
      <div className="grid items-end gap-4 md:grid-cols-[1fr_auto_1fr]">
        <div>
          <label htmlFor={leftSelect} className="eyebrow">
            First exhibit
          </label>
          <div className="relative mt-3">
            <select id={leftSelect} value={leftId} onChange={(e) => setLeftId(e.target.value)} className={selectClass}>
              {items.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.year} — {i.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gold" aria-hidden="true">
              ▾
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setLeftId(rightId);
            setRightId(leftId);
          }}
          className="mx-auto flex h-[3.4rem] w-[3.4rem] items-center justify-center border border-line-strong text-gold transition-colors hover:border-gold hover:text-gold-bright"
          aria-label="Swap the two exhibits"
        >
          <ArrowLeftRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
        <div>
          <label htmlFor={rightSelect} className="eyebrow">
            Second exhibit
          </label>
          <div className="relative mt-3">
            <select id={rightSelect} value={rightId} onChange={(e) => setRightId(e.target.value)} className={selectClass}>
              {items.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.year} — {i.name}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gold" aria-hidden="true">
              ▾
            </span>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center font-serif text-2xl text-parchment" aria-live="polite">
        {left.id === right.id ? (
          "Choose two different exhibits to compare them."
        ) : (
          <>
            <span className="text-gold-bright">{gap}</span> {gap === 1 ? "year" : "years"} apart
          </>
        )}
      </p>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-left">
          <caption className="sr-only">
            Comparison of {left.name} ({left.year}) and {right.name} ({right.year})
          </caption>
          <thead>
            <tr className="border-b border-line-strong align-bottom">
              <th scope="col" className="w-[22%] py-4 pr-4 text-xs font-medium uppercase tracking-[0.18em] text-dim">
                Specification
              </th>
              {[left, right].map((item, i) => (
                <th key={`${item.id}-${i}`} scope="col" className="w-[39%] px-4 py-4 font-normal">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="block font-serif text-4xl text-gold">{item.year}</span>
                      <span className="mt-1 block font-serif text-2xl leading-tight text-parchment">{item.name}</span>
                      <span className="mt-1 block text-xs text-dim">{item.maker}</span>
                    </motion.div>
                  </AnimatePresence>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specFields.map((field) => (
              <tr key={field} className="border-b border-line align-top">
                <th scope="row" className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                  {field}
                </th>
                {[left, right].map((item, i) => (
                  <td key={`${item.id}-${i}`} className="px-4 py-4 text-sm leading-relaxed text-parchment/90">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={item.id}
                        className="block"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.specs[field] ?? "—"}
                      </motion.span>
                    </AnimatePresence>
                  </td>
                ))}
              </tr>
            ))}
            <tr className="align-top">
              <th scope="row" className="py-4 pr-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                In a sentence
              </th>
              {[left, right].map((item, i) => (
                <td key={`${item.id}-${i}`} className="px-4 py-4 text-sm leading-relaxed text-muted">
                  {item.summary}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
