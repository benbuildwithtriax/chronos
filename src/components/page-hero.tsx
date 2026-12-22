import type { ReactNode } from "react";
import type { ArchiveImage } from "@/lib/types";
import { Backdrop, ImageCredit } from "./archive-figure";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { Enter } from "./motion";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  trail?: Crumb[];
  image?: ArchiveImage;
  children?: ReactNode;
  /** Taller hero for detail pages with a photograph. */
  tall?: boolean;
}

/** Shared cinematic header for index and detail pages. */
export function PageHero({ eyebrow, title, lede, trail, image, children, tall }: PageHeroProps) {
  return (
    <header data-testid="page-hero" className={`group relative isolate overflow-hidden ${tall && image ? "min-h-[78vh]" : ""} flex items-end`}>
      <Backdrop image={image} priority />
      {!image && (
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgb(201_165_92/0.10),transparent_60%)]"
          aria-hidden="true"
        />
      )}
      <div className="container-page relative w-full pb-12 pt-36 md:pb-16 md:pt-44">
        {trail && <Breadcrumbs trail={trail} className="mb-8" />}
        <Enter>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display mt-4 max-w-5xl text-balance text-5xl text-parchment sm:text-6xl lg:text-7xl">{title}</h1>
          {lede && <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-parchment/80">{lede}</p>}
        </Enter>
        {children && <Enter delay={0.15}>{children}</Enter>}
        {image && (
          <p className="mt-10 max-w-3xl text-[0.7rem] leading-relaxed text-parchment/60">
            {image.caption} <ImageCredit image={image} />
          </p>
        )}
      </div>
    </header>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  id,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className="display mt-3 max-w-3xl text-balance text-4xl text-parchment md:text-5xl">
          {title}
        </h2>
        {lede && <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted">{lede}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
