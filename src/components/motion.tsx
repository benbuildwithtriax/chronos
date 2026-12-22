"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 0.61, 0.21, 1] as const;

/** Honours the visitor's reduced-motion preference for every animation on the site. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in pixels. */
  y?: number;
  as?: "div" | "section" | "li" | "article";
  id?: string;
  /** aria-* and data-* attributes are passed through to the element. */
  [attribute: `aria-${string}` | `data-${string}`]: string | undefined;
}

/** Fades content up once as it enters the viewport. */
export function Reveal({ children, className, delay = 0, y = 22, as = "div", ...rest }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      {...rest}
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Tag>
  );
}

/** Entrance animation for above-the-fold content (runs on mount, not on scroll). */
export function Enter({ children, className, delay = 0, y = 20 }: RevealProps) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
