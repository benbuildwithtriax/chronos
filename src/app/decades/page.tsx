import type { Metadata } from "next";
import { DecadeTile } from "@/components/decade-tile";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { decades } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Decade Explorer: 1900s to 2020s",
  description:
    "Step into any decade from the 1900s to the 2020s. World events, African and Nigerian history, technology, music, fashion, politics and everyday life, decade by decade.",
  alternates: { canonical: "/decades" },
};

export default function DecadesPage() {
  return (
    <>
      <PageHero
        eyebrow="The decade explorer"
        title="Thirteen rooms, thirteen worlds"
        lede="Each decade has its own gallery: what happened across the world, in Africa and in Nigeria; what people built, wore, watched and listened to; and what an ordinary day was like."
        trail={[{ label: "Decades", href: "/decades" }]}
      />
      <div className="container-page">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {decades.map((d, i) => (
            <Reveal as="li" key={d.slug} delay={(i % 3) * 0.06}>
              <DecadeTile decade={d} className="h-full min-h-[22rem]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </Reveal>
          ))}
        </ol>
      </div>
    </>
  );
}
