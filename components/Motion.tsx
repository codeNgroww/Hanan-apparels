"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Fragment, useRef, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and lifts its children into view once, as they scroll in. */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Headline whose words rise one after another from behind a mask. */
export function SplitText({
  text,
  className,
  delay = 0,
  onMount = false,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  /** Animate on page load rather than on scroll into view. */
  onMount?: boolean;
  as?: "span" | "h1" | "h2" | "h3";
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const trigger = onMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
        <span className="word" aria-hidden="true">
          <motion.span
            initial={reduce ? "show" : "hide"}
            variants={{ hide: { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.09 }}
            {...trigger}
          >
            {w}
          </motion.span>
        </span>
        {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}

/** Lines that each rise from behind their own mask, one after another. */
export function RevealLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  step = 0.14,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  step?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // Watch the container: the lines themselves sit clipped inside their masks, so they would never read as visible.
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return (
    <div className={className} ref={ref}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <motion.span
            className={`line-in ${lineClassName ?? ""}`}
            initial={reduce ? false : { y: "115%" }}
            animate={reduce || inView ? { y: 0 } : { y: "115%" }}
            transition={{ duration: 1.2, ease, delay: delay + i * step }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </div>
  );
}
