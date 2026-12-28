"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { RevealLines } from "@/components/Motion";
import { useScrollTo } from "@/components/SmoothScroll";
import { WhatsAppIcon } from "@/components/WhatsApp";
import { PHONE, generalLink } from "@/lib/whatsapp";

const HeroFabric = dynamic(() => import("@/components/HeroFabric"), { ssr: false });
const noPointer = { current: { x: 0, y: 0 } };

export function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const scrollTo = useScrollTo();
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [small, setSmall] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "4%"]);

  useEffect(() => {
    setSmall(window.innerWidth < 760);
    const el = ref.current;
    if (!el) return;
    const a = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(window.innerWidth >= 760), a.disconnect()), { rootMargin: "100% 0px" });
    const b = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    a.observe(el);
    b.observe(el);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);

  return (
    <section id="contact" ref={ref} className="final" aria-labelledby="final-title">
      <motion.div className="final-media" style={reduce ? undefined : { y }}>
        <div className="final-breathe">
          <Image src="/img/hero-3.jpg" alt="" fill sizes="(max-width: 860px) 100vw, 60vw" style={{ objectPosition: "50% 38%" }} />
        </div>
      </motion.div>
      <div className="final-shade" aria-hidden="true" />
      {near && (
        <div className="final-silk" aria-hidden="true">
          <HeroFabric pointer={noPointer} active={visible} reduceMotion={reduce} small={small} />
        </div>
      )}

      <div className="final-inner">
        <p className="eyebrow">Let&apos;s talk</p>
        <h2 id="final-title" className="display final-h" aria-label="Find Your Favourite Print.">
          <RevealLines lines={["Find Your", <em key="e">Favourite Print.</em>]} step={0.16} />
        </h2>
        <p className="final-sub">Discover something that feels like you.</p>
        <div className="final-actions">
          <a
            href="#collections"
            className="fbtn fill"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#collections");
            }}
          >
            <span>Explore Collection</span>
            <b aria-hidden="true">→</b>
          </a>
          <a href={generalLink} target="_blank" rel="noopener" className="fbtn line wa-general">
            <WhatsAppIcon />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
        <p className="final-phone">
          Prices, sizes and availability, answered personally ·{" "}
          <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener">+971 50 897 1058</a>
        </p>
      </div>
    </section>
  );
}
