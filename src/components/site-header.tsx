"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { primaryNav, secondaryNav } from "@/lib/site";
import { LogoMark, Wordmark } from "./logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the open menu and let Escape close it.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header data-behind-splash
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        open
          ? // No backdrop-filter while the menu is open: it would make this header the
            // containing block for the fixed full-screen menu and collapse it.
            "border-b border-line bg-ink-950"
          : scrolled
            ? "border-b border-line bg-ink-950/90 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-ink-950/80 to-transparent"
      }`}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-gold-bright transition-colors hover:text-parchment"
          aria-label="CHRONOS — home"
          onClick={() => setOpen(false)}
        >
          <LogoMark />
          <Wordmark className="text-parchment" />
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative py-2 text-[0.74rem] font-medium uppercase tracking-[0.18em] transition-colors hover:text-gold-bright ${
                    isActive(item.href) ? "text-gold-bright" : "text-parchment/80"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                      transition={{ duration: 0.4, ease: [0.22, 0.61, 0.21, 1] }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/search"
            aria-label="Search the archive"
            className="flex h-11 w-11 items-center justify-center text-parchment/80 transition-colors hover:text-gold-bright"
            onClick={() => setOpen(false)}
          >
            <Search className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center text-parchment/80 transition-colors hover:text-gold-bright xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-ink-950 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container-page py-8">
              <button ref={closeRef} type="button" className="sr-only" onClick={() => setOpen(false)}>
                Close menu
              </button>
              <ul>
                {primaryNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.04 * i }}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <span
                        className={`font-serif text-3xl ${isActive(item.href) ? "text-gold-bright" : "text-parchment"}`}
                      >
                        {item.label}
                      </span>
                      <span className="text-right text-xs text-dim">{item.description}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {secondaryNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="text-xs uppercase tracking-[0.18em] text-muted hover:text-gold-bright"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
