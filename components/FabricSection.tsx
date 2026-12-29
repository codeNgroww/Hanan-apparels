"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const FabricScene = dynamic(() => import("@/components/FabricScene"), { ssr: false });

const steps = [
  { k: "Weave", t: "Soft hand, easy drape", d: "Cottons and silks chosen to move with you, season after season." },
  { k: "Print", t: "Florals, paisleys & batik", d: "Rich artisan motifs, in colours that sit beautifully together." },
  { k: "Drape", t: "Made to flow", d: "Feel the fall of the cloth, then stitch it just the way you like." },
];

/** A normal, un-pinned section: the page scrolls freely while the cloth opens out as the section passes. */
export function FabricSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false); // load three.js only when the section is near
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    const near = new IntersectionObserver(([e]) => e.isIntersecting && (setReady(true), near.disconnect()), { rootMargin: "120% 0px" });
    io.observe(el);
    near.observe(el);
    return () => {
      io.disconnect();
      near.disconnect();
    };
  }, []);

  return (
    <section id="fabric" ref={ref} className="fabric" aria-labelledby="fabric-title">
      <div className="fabric-canvas">
        {ready && <FabricScene progress={scrollYProgress} active={active} reduceMotion={reduce} />}
      </div>
      <div className="fabric-copy">
        <p className="eyebrow">The Fabric</p>
        <h2 id="fabric-title" className="display md">
          Feel it <em>move.</em>
        </h2>
        <div className="fabric-steps">
          {steps.map((s, i) => (
            <motion.div
              key={s.k}
              className="step"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
            >
              <span>0{i + 1} · {s.k}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </motion.div>
          ))}
        </div>
        <p className="hint">Move your cursor across the cloth</p>
      </div>
    </section>
  );
}
