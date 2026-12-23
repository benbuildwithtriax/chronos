import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CompareExplorer } from "@/components/compare-explorer";
import { PageHero } from "@/components/page-hero";
import { compareOptions } from "@/lib/compare";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Compare Two Years, Two Decades or Two Centuries",
  description:
    "Set any two years, decades or centuries side by side: world events, Africa and Nigeria, technology, music, everyday life and the people of each, drawn from the CHRONOS archive.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  const modes = [
    {
      kind: "years" as const,
      label: "Two years",
      noun: "year",
      options: compareOptions("years"),
      defaults: ["1960", "2020"] as [string, string],
      pairs: [
        { a: "1914", b: "2014", label: "1914 and 2014" },
        { a: "1960", b: "1994", label: "1960 and 1994" },
        { a: "1969", b: "2019", label: "1969 and 2019" },
      ],
    },
    {
      kind: "decades" as const,
      label: "Two decades",
      noun: "decade",
      options: compareOptions("decades"),
      defaults: ["1960s", "2010s"] as [string, string],
      pairs: [
        { a: "1900s", b: "2000s", label: "The 1900s and the 2000s" },
        { a: "1920s", b: "2020s", label: "The 1920s and the 2020s" },
        { a: "1960s", b: "1990s", label: "The 1960s and the 1990s" },
      ],
    },
    {
      kind: "centuries" as const,
      label: "Two centuries",
      noun: "century",
      options: compareOptions("centuries"),
      defaults: ["19", "20"] as [string, string],
      pairs: [
        { a: "20", b: "21", label: "The 20th and the 21st" },
        { a: "15", b: "19", label: "The 15th and the 19th" },
        { a: "6-bce", b: "14", label: "The 6th BCE and the 14th" },
      ],
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Side by side"
        title={
          <>
            Two moments, <em className="text-gold">one view</em>
          </>
        }
        lede="Choose two years, two decades or two centuries and read them against each other: what the world was doing, what Africa and Nigeria were doing, what people listened to, built and lived with."
        trail={[{ label: "Compare", href: "/compare" }]}
      />

      <div className="container-page">
        <Suspense fallback={<p className="text-muted">Loading the comparison…</p>}>
          <CompareExplorer modes={modes} />
        </Suspense>
        <noscript>
          <p className="mt-8 text-muted">
            The comparison needs JavaScript. Every period also has its own page: see the{" "}
            <Link href="/decades" className="link-gold">
              decades
            </Link>
            , the{" "}
            <Link href="/time-machine" className="link-gold">
              years
            </Link>{" "}
            and the{" "}
            <Link href="/eras" className="link-gold">
              eras
            </Link>
            .
          </p>
        </noscript>

        <section aria-labelledby="compare-method" className="mt-24 grid gap-10 border-t border-line pt-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <h2 id="compare-method" className="eyebrow">
            How to read this
          </h2>
          <div className="prose-museum">
            <p>
              Nothing on this page is written for the comparison. Each line comes from an entry that already exists in
              the archive, with its sources on that entry’s own page. The tool only puts two of them next to each other.
            </p>
            <p>
              The numbers count what the archive holds, not what happened. A decade with more full accounts is one the
              archive has covered more closely. The year-by-year record runs from {site.firstYear} to {site.lastYear};
              centuries before that are assembled from the{" "}
              <Link href="/eras" className="link-gold">
                era surveys
              </Link>{" "}
              and the{" "}
              <Link href="/africa" className="link-gold">
                Africa gallery
              </Link>
              , and show less for that reason alone.
            </p>
            <p>
              Centuries are counted the way the archive’s eras and decades are: the 20th century is 1900 to 1999. Where
              a period in the surveys spans several centuries, such as the Classic Maya, it appears in each of them with
              its own dates.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
