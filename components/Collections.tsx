"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { products } from "@/lib/products";

const count = (c: string) => products.filter((p) => p.category === c).length;

const items = [
  {
    filter: "kaftan",
    name: "Kaftans",
    note: "Flowing silhouettes in rich florals, made to move with you.",
    image: "/img/hero-2.jpg",
    alt: "Model in a printed kaftan walking along a garden path",
    pos: "50% 8%",
    cls: "c-a",
  },
  {
    filter: "festive",
    name: "Matching Sets",
    note: "Coordinated lehengas and anarkalis, finished with a dupatta.",
    image: "/img/red-green-lehenga.jpg",
    alt: "Model in a red embroidered lehenga with an emerald net dupatta",
    pos: "50% 20%",
    cls: "c-b",
  },
  {
    filter: "fabric",
    name: "Fabrics",
    note: "Printed cottons and scarves, ready to stitch your way.",
    image: "/img/navy-red-bloom.jpg",
    alt: "Close-up of navy cotton fabrics with red floral and block prints",
    pos: "50% 50%",
    cls: "c-c",
  },
];

export function Collections() {
  const root = useRef<HTMLElement>(null);
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".c-head > *", {
          yPercent: 40, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: ".c-head", start: "top 85%" },
        });
        gsap.utils.toArray<HTMLElement>(".c-card").forEach((card, i) => {
          const img = card.querySelector(".c-img")!;
          const pic = card.querySelector("img")!;
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 82%" } });
          // Curtain-style reveal, with the photo settling back from a zoom.
          tl.fromTo(img, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power4.inOut" })
            .fromTo(pic, { scale: 1.35 }, { scale: 1, duration: 2, ease: "power3.out" }, 0)
            .from(card.querySelectorAll(".c-slide"), { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.1 }, 0.7)
            .from(card.querySelectorAll(".c-fade"), { opacity: 0, y: 16, duration: 0.9, ease: "power2.out", stagger: 0.1 }, 1);
          // Gentle parallax inside the frame.
          gsap.to(pic, {
            yPercent: i === 1 ? -6 : 6, ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      }, root);
      return () => ctx.revert();
    });

    // Cursor follower, fine pointers only.
    mm.add("(hover: hover) and (pointer: fine)", () => {
      const el = cursor.current;
      if (!el) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
      const cards = root.current!.querySelectorAll<HTMLElement>(".c-card");
      const move = (e: PointerEvent) => { xTo(e.clientX); yTo(e.clientY); };
      const enter = () => el.classList.add("on");
      const leave = () => el.classList.remove("on");
      cards.forEach((c) => {
        c.addEventListener("pointermove", move);
        c.addEventListener("pointerenter", enter);
        c.addEventListener("pointerleave", leave);
      });
      return () => cards.forEach((c) => {
        c.removeEventListener("pointermove", move);
        c.removeEventListener("pointerenter", enter);
        c.removeEventListener("pointerleave", leave);
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="collections" ref={root} className="collections" aria-labelledby="col-title">
      <div className="wrap">
        <div className="c-head">
          <p className="eyebrow dark">The Collections</p>
          <h2 id="col-title" className="display md dark">
            Three ways to <em>wear</em> a print.
          </h2>
        </div>
        <div className="c-grid">
          {items.map((c, i) => (
            <article key={c.name} className={`c-card ${c.cls}`}>
              <a href="#shop" data-filter={c.filter} aria-label={`Explore ${c.name}`}>
                <div className="c-img">
                  <Image src={c.image} alt={c.alt} fill sizes="(max-width: 900px) 100vw, 58vw" style={{ objectPosition: c.pos }} />
                  <div className="c-shade" aria-hidden="true" />
                </div>
                <div className="c-over">
                  <span className="c-num c-fade">0{i + 1} / {count(c.filter)} pieces</span>
                  <h3 className="c-title"><span className="c-clip"><span className="c-slide">{c.name}</span></span></h3>
                  <p className="c-fade">{c.note}</p>
                  <span className="c-link c-fade">
                    Explore Collection <b aria-hidden="true">→</b>
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
      <div ref={cursor} className="c-cursor" aria-hidden="true"><span>Explore</span></div>
    </section>
  );
}
