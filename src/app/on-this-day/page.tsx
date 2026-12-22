import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { DayPicker, TodayInHistory } from "@/components/on-this-day";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { compactCalendar } from "@/lib/calendar-compact";
import { calendar } from "@/lib/content";
import { DAYS_IN_MONTH, MONTHS, daySlug } from "@/lib/dates";

export const metadata: Metadata = {
  title: "A Day in History: On This Day",
  description:
    "Choose any date and see what happened on that day in history: world events, African and Nigerian milestones, scientific discoveries, births and deaths. Only securely dated entries.",
  alternates: { canonical: "/on-this-day" },
};

export default function OnThisDayPage() {
  const total = [...calendar.values()].reduce((n, list) => n + list.length, 0);
  return (
    <>
      <PageHero
        eyebrow="A day in history"
        title="Every date has a past"
        lede={`${total} securely dated moments across ${calendar.size} days of the year. Pick a date, or start with today.`}
        trail={[{ label: "On This Day", href: "/on-this-day" }]}
      >
        <div className="mt-8">
          <DayPicker />
        </div>
      </PageHero>

      <div className="container-page">
        <TodayInHistory calendar={compactCalendar(8)} variant="page" />
      </div>

      <section aria-labelledby="calendar-h" className="container-page mt-24">
        <SectionHeading
          id="calendar-h"
          eyebrow="The full calendar"
          title="Browse the year"
          lede="Brighter days hold more entries. Days shown faintly have no securely dated entry yet; we do not fill gaps with guesses."
        />
        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MONTHS.map((month, m) => (
            <Reveal as="section" key={month} delay={(m % 4) * 0.04}>
              <h3 className="font-serif text-2xl text-gold">{month}</h3>
              <ol className="mt-4 grid grid-cols-7 gap-1.5">
                {Array.from({ length: DAYS_IN_MONTH[m] }, (_, i) => {
                  const key = `${String(m + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
                  const count = calendar.get(key)?.length ?? 0;
                  const tone =
                    count >= 3
                      ? "border-gold bg-gold/25 text-parchment"
                      : count === 2
                        ? "border-gold/60 bg-gold/15 text-parchment"
                        : count === 1
                          ? "border-line-strong bg-gold/5 text-parchment/90"
                          : "border-line text-dim";
                  return (
                    <li key={key}>
                      <Link
                        href={`/on-this-day/${daySlug(key)}`}
                        aria-label={`${i + 1} ${month}: ${count} ${count === 1 ? "entry" : "entries"}`}
                        className={`flex aspect-square items-center justify-center border text-xs tabular-nums transition-colors hover:border-gold-bright hover:text-gold-bright ${tone}`}
                      >
                        {i + 1}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
