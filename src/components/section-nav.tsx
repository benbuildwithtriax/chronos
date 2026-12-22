"use client";

import { useEffect, useState } from "react";

/** Sticky in-page navigation that highlights the section currently in view. */
export function SectionNav({ sections, label }: { sections: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label={label} className="sticky top-[4.5rem] z-30 border-y border-line bg-ink-900/95 backdrop-blur">
      <ul className="container-page no-scrollbar flex gap-7 overflow-x-auto">
        {sections.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className={`block border-b-2 py-4 text-[0.72rem] uppercase tracking-[0.18em] transition-colors ${
                active === s.id
                  ? "border-accent text-parchment"
                  : "border-transparent text-muted hover:text-parchment"
              }`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
