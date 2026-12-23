import Image from "next/image";
import type { ArchiveImage } from "@/lib/types";

interface ArchiveFigureProps {
  image: ArchiveImage;
  /** Tailwind aspect class for the frame, e.g. "aspect-[4/3]". Omit to use the photograph's own ratio. */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Hide the caption (credit is still shown). */
  compact?: boolean;
}

/** A photograph in a museum frame, always with its caption, credit and licence. */
export function ArchiveFigure({
  image,
  aspect,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  className = "",
  compact,
}: ArchiveFigureProps) {
  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden bg-ink-800 ${aspect ?? ""}`}
        style={aspect ? undefined : { aspectRatio: `${image.width} / ${image.height}` }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="photo object-cover"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-dim">
        {!compact && <span className="text-muted">{image.caption} </span>}
        <ImageCredit image={image} />
      </figcaption>
    </figure>
  );
}

export function ImageCredit({ image, className = "" }: { image: ArchiveImage; className?: string }) {
  return (
    <span className={className}>
      {image.kind ?? "Photo"}:{" "}
      <a href={image.sourceUrl} rel="noopener noreferrer" target="_blank" className="underline-offset-2 hover:underline">
        {image.credit}
      </a>
      {" · "}
      {image.licenseUrl ? (
        <a href={image.licenseUrl} rel="noopener noreferrer license" target="_blank" className="underline-offset-2 hover:underline">
          {image.license}
        </a>
      ) : (
        image.license
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </span>
  );
}

interface BackdropProps {
  image?: ArchiveImage;
  priority?: boolean;
  /** Extra classes for the image, e.g. object position. */
  imageClassName?: string;
  /** Overlay strength. */
  tone?: "hero" | "card";
}

/** A full-bleed photograph behind text, darkened for legible type. Decorative: alt text is on the credit. */
export function Backdrop({ image, priority, imageClassName = "", tone = "hero" }: BackdropProps) {
  if (!image) return null;
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Image
        src={image.src}
        alt=""
        fill
        sizes="100vw"
        priority={priority}
        className={`photo photo-zoom object-cover ${imageClassName}`}
      />
      <div
        className={
          tone === "hero"
            ? "absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/70 to-ink-950/55"
            : "absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/15"
        }
      />
    </div>
  );
}
