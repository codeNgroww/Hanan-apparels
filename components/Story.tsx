"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { RevealLines } from "@/components/Motion";
import { useScrollTo } from "@/components/SmoothScroll";

const ease = [0.77, 0, 0.175, 1] as const;

export function Story() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const scrollTo = useScrollTo();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", reduce ? "-7%" : "7%"]);
  const yInset = useTransform(scrollYProgress, [0, 1], ["14%", reduce ? "14%" : "-14%"]);

  return (
    <section id="story" ref={ref} className="story" aria-labelledby="story-title">
      <div className="story-img">
        <motion.div
          className="story-clip"
          initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.7, ease }}
        >
          <motion.div style={{ y }} className="story-parallax">
            <Image src="/img/hero-3.jpg" alt="Model in a wine floral kaftan against a terracotta wall" fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectPosition: "50% 45%" }} />
          </motion.div>
          <div className="story-vig" aria-hidden="true" />
          <span className="story-cap">Wear Your Story.</span>
        </motion.div>
        <motion.div
          className="story-inset"
          style={{ y: yInset }}
          initial={reduce ? false : { clipPath: "inset(100% 0 0 0)", opacity: 0 }}
          whileInView={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.5, ease, delay: 0.5 }}
        >
          <Image src="/img/hero-2.jpg" alt="Model in a printed kaftan on a garden path" fill sizes="22vw" />
        </motion.div>
      </div>

      <div className="story-copy">
        <p className="eyebrow dark">Our story</p>
        <h2 id="story-title" className="display story-h" aria-label="More Than Fabric. It's an Expression.">
          <RevealLines
            lines={["More Than Fabric.", <em key="e">It&apos;s an Expression.</em>]}
            step={0.18}
          />
        </h2>
        <RevealLines
          className="story-p"
          delay={0.5}
          step={0.12}
          lines={[
            "At Hanan Apparels, we believe every print carries a personality.",
            "From timeless florals to expressive patterns,",
            "every piece is selected to bring comfort and elegance into everyday life.",
          ]}
        />
        <a
          href="#shop"
          className="story-cta"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#shop");
          }}
        >
          <span>Discover the pieces</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
