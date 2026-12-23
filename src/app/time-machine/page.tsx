import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { YearForm } from "@/components/year-form";
import { decades } from "@/lib/content";
import { decadeTheme } from "@/lib/decade-themes";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Personal Time Machine: The World in the Year You Were Born",
  description:
    "Enter your birth year and see the world you arrived in: world events, Nigerian and African history, music, technology, entertainment and the people who share your year.",
  alternates: { canonical: "/time-machine" },
};

export default function TimeMachinePage() {
  return (
    <>
      <PageHero
        eyebrow="Personal time machine"
        title="The world you were born into"
        lede="Enter a year. See the headlines, the songs on the radio, the machines on the desk and the people who arrived alongside you."
        trail={[{ label: "Time Machine", href: "/time-machine" }]}
      >
        <div className="mt-10">
          <YearForm min={site.firstYear} max={site.lastYear} />
        </div>
      </PageHero>
      <section aria-labelledby="by-decade" className="container-page">
        <h2 id="by-decade" className="eyebrow">
          Or choose from a decade
        </h2>
        <ol className="mt-6 border-t border-line-strong">
          {decades.map((d) => (
            <li key={d.slug} className="grid gap-x-10 gap-y-2 border-b border-line py-5 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-baseline">
              <Link href={`/decades/${d.slug}`} className="display text-4xl hover:underline" style={{ color: decadeTheme(d.slug).accent }}>
                {d.slug}
              </Link>
              <ul className="flex flex-wrap gap-x-6 gap-y-1">
                {Array.from({ length: 10 }, (_, i) => d.startYear + i)
                  .filter((y) => y <= site.lastYear)
                  .map((y) => (
                    <li key={y}>
                      <Link href={`/time-machine/${y}`} className="inline-block py-1 font-serif text-2xl tabular-nums text-parchment/85 hover:text-gold-bright">
                        {y}
                      </Link>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
