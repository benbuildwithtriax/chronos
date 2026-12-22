import Link from "next/link";
import { decades } from "@/lib/content";
import { primaryNav, secondaryNav } from "@/lib/site";
import { LogoMark, Wordmark } from "./logo";

export function SiteFooter() {
  return (
    <footer data-behind-splash className="mt-24 border-t border-line bg-ink-950">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 text-gold-bright" aria-label="CHRONOS — home">
            <LogoMark />
            <Wordmark className="text-parchment" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            An interactive museum of world history. Every article is referenced, every photograph is credited, and
            speculation is always labelled as speculation.
          </p>
        </div>

        <nav aria-label="Experiences">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-parchment/85 hover:text-gold-bright">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Decades">
          <h2 className="eyebrow">Decades</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {decades.map((d) => (
              <li key={d.slug}>
                <Link href={`/decades/${d.slug}`} className="text-parchment/85 hover:text-gold-bright">
                  {d.slug}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="The archive">
          <h2 className="eyebrow">The archive</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {secondaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-parchment/85 hover:text-gold-bright">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>CHRONOS is a free educational resource. Text is original; images are public-domain or freely licensed.</p>
          <p>
            <Link href="/about" className="hover:text-gold-bright">
              How we handle sources
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
