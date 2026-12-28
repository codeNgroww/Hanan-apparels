"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SplitText } from "@/components/Motion";
import { useScrollTo } from "@/components/SmoothScroll";

const HeroFabric = dynamic(() => import("@/components/HeroFabric"), { ssr: false });

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const scrollTo = useScrollTo();
  const pointer = useRef({ x: 0, y: 0 });
  const [fabric, setFabric] = useState(false); // mount the 3D layer after first paint
  const [visible, setVisible] = useState(true);
  const [small, setSmall] = useState(false);

  // Mouse depth: each layer moves a different amount.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const imgX = useTransform(sx, (v) => v * -14);
  const imgY2 = useTransform(sy, (v) => v * -8);
  const silkX = useTransform(sx, (v) => v * 30);
  const silkY = useTransform(sy, (v) => v * 18);
  const textX = useTransform(sx, (v) => v * 6);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgScroll = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const textScroll = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  useEffect(() => {
    setSmall(window.innerWidth < 760);
    const idle = (window as unknown as { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback;
    const big = window.innerWidth >= 760; // phones skip the silk: cleaner edge-to-edge photo and no three.js download
    const mount = () => big && setFabric(true);
    const id = idle ? idle(mount) : window.setTimeout(mount, 600);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      if (!idle) clearTimeout(id);
    };
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch") return;
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    mx.set(x);
    my.set(y);
    pointer.current = { x, y: -y };
  };

  return (
    <section id="top" ref={ref} className="hero" aria-labelledby="hero-title" onPointerMove={onMove}>
      <motion.div className="hero-model" style={{ y: imgScroll }}>
        <motion.div className="hero-depth" style={reduce ? undefined : { x: imgX, y: imgY2 }}>
          <motion.div
            className="hero-zoom"
            initial={reduce ? false : { scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ scale: { duration: 9, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 1.6 } }}
          >
            <Image
              src="/img/hero-1.jpg"
              alt="Model in a crimson floral printed kaftan with shell tassels, standing in a bright studio"
              fill
              priority
              sizes="(max-width: 860px) 100vw, 52vw"
            />
          </motion.div>
        </motion.div>
      </motion.div>
      <div className="hero-grade" aria-hidden="true" />

      {fabric && (
        <motion.div className="hero-silk" aria-hidden="true" style={reduce ? undefined : { x: silkX, y: silkY }}>
          <HeroFabric pointer={pointer} active={visible} reduceMotion={reduce} small={small} />
        </motion.div>
      )}

      <motion.div className="hero-copy" style={{ y: textScroll, opacity: fade }}>
        <motion.div style={reduce ? undefined : { x: textX }}>
          <motion.p className="eyebrow dark" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}>
            The Print Collection
          </motion.p>
          <h1 id="hero-title" className="display">
            <SplitText text="Wear Your" onMount delay={0.6} />
            <br />
            <SplitText text="Story." onMount delay={0.85} className="italic" />
          </h1>
          <motion.p className="hero-sub" initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 1 }}>
            Elegance in Every Print.
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 1 }}>
            <a
              href="#collections"
              className="cta-pill solid"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#collections");
              }}
            >
              Explore Collection <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="scroll-ind" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}
