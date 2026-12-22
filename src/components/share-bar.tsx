"use client";

import { Check, Link2, Printer, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Share, copy-link and print controls for a snapshot page. */
export function ShareBar({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(
    subscribe,
    () => typeof navigator !== "undefined" && typeof navigator.share === "function",
    () => false,
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this link", window.location.href);
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title, text, url: window.location.href });
    } catch {
      // Visitor closed the share sheet; nothing to do.
    }
  };

  return (
    <div className="flex flex-wrap gap-3 print:hidden">
      {canShare && (
        <button type="button" onClick={share} className="btn btn-primary">
          <Share2 className="h-4 w-4" aria-hidden="true" /> Share
        </button>
      )}
      <button type="button" onClick={copy} className={canShare ? "btn btn-ghost" : "btn btn-primary"}>
        {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
        <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
      </button>
      <button type="button" onClick={() => window.print()} className="btn btn-ghost">
        <Printer className="h-4 w-4" aria-hidden="true" /> Print
      </button>
    </div>
  );
}
