import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { allImages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Image Credits and Licences",
  description:
    "The creator, licence and source archive of every photograph used on CHRONOS. All images are public-domain or freely licensed.",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  const images = allImages().sort((a, b) => a.image.caption.localeCompare(b.image.caption));
  return (
    <>
      <PageHero
        eyebrow="Image credits"
        title="Every photograph, accounted for"
        lede={`${images.length} images, each public-domain or freely licensed, with its creator and licence exactly as recorded by the source archive. Credits are read from the archive's own metadata when the site is built.`}
        trail={[{ label: "Image Credits", href: "/credits" }]}
      />
      <div className="container-page">
        <ul className="gap-x-14 border-t border-line-strong lg:columns-2">
          {images.map(({ key, image }) => (
            <li key={key} className="flex break-inside-avoid gap-5 border-b border-line py-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-ink-800">
                <Image src={image.src} alt={image.alt} fill sizes="80px" className="photo object-cover" />
              </div>
              <div className="min-w-0 text-sm">
                <p className="font-serif text-lg leading-snug text-parchment/90">{image.caption}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {image.credit}
                  <br />
                  {image.licenseUrl ? (
                    <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer license" className="link-gold">
                      {image.license}
                    </a>
                  ) : (
                    image.license
                  )}
                  {" · "}
                  <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-gold">
                    Source file
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-16 max-w-2xl text-sm leading-relaxed text-muted">
          Images are shown resized and, in page headers, darkened for legibility. Works under Creative Commons
          ShareAlike licences remain under those licences. If you are a rights holder and believe an image is used in
          error, it will be removed.
        </p>
      </div>
    </>
  );
}
