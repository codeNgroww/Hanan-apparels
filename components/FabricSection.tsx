"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const FabricScene = dynamic(() => import("@/components/FabricScene"), { ssr: false });

const steps = [
  { k: "Weave", t: "Soft hand, easy drape", d: "Cottons and silks chosen to move with you, season after season." },
  { k: "Print", t: "Florals, paisleys & batik", d: "Rich artisan motifs, in colours that sit beautifully together." },
  { k: "Drape", t: "Made to flow", d: "Feel the fall of the cloth, then stitch it just the way you like." },
];

export function FabricSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false); // load three.js only when the section is near
  const { scrollYProgress: local } = useScroll({ target: ref, offset: ["start start", "end end"] });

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
      <div className="fabric-stick">
        <div className="fabric-canvas">
          {ready && <FabricScene progress={local} active={active} reduceMotion={reduce} />}
        </div>
        <div className="fabric-copy">
          <p className="eyebrow">The Fabric</p>
          <h2 id="fabric-title" className="display md">
            Feel it <em>move.</em>
          </h2>
          <div className="fabric-steps">
            {steps.map((s, i) => (
              <Step key={s.k} i={i} progress={local} reduce={reduce} {...s} />
            ))}
          </div>
          <p className="hint">Move your cursor across the cloth</p>
        </div>
      </div>
    </section>
  );
}

function Step({
  i,
  progress,
  reduce,
  k,
  t,
  d,
}: {
  i: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reduce: boolean;
  k: string;
  t: string;
  d: string;
}) {
  const a = i / 3;
  const b = (i + 1) / 3;
  const c = (n: number) => Math.min(1, Math.max(0, n));
  // First step starts visible and the last stays, so the edges are pinned to 0 and 1.
  const input = i === 0 ? [0, b - 0.08, b + 0.02, 1] : i === 2 ? [0, a - 0.05, a + 0.08, 1] : [0, a - 0.05, a + 0.08, b - 0.08, b + 0.02, 1].map(c);
  const output = i === 0 ? [1, 1, 0, 0] : i === 2 ? [0, 0, 1, 1] : [0, 0, 1, 1, 0, 0];
  const opacity = useTransform(progress, input, output);
  return (
    <motion.div className="step" style={reduce ? undefined : { opacity }}>
      <span>0{i + 1} · {k}</span>
      <h3>{t}</h3>
      <p>{d}</p>
    </motion.div>
  );
}
