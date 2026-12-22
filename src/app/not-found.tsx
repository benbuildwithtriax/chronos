import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[80vh] flex-col items-start justify-center pt-32">
      <p className="eyebrow">Error 404</p>
      <h1 className="display mt-4 text-6xl text-parchment md:text-8xl">Lost in time</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
        This page is not in the archive. It may have moved, or the date or year in the address may be outside what
        CHRONOS covers.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/" className="btn btn-primary">
          Return to the portal
        </Link>
        <Link href="/timeline" className="btn btn-ghost">
          Open the timeline
        </Link>
        <Link href="/search" className="btn btn-ghost">
          Search
        </Link>
      </div>
    </div>
  );
}
