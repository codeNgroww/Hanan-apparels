"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Motion";
import { useScrollTo } from "@/components/SmoothScroll";
import { WhatsAppIcon } from "@/components/WhatsApp";
import type { ProductImages } from "@/lib/productImages";
import { products, type Product } from "@/lib/products";
import { SITE_URL, waLink } from "@/lib/whatsapp";

type Filter = "all" | Product["category"];
type Images = Record<string, ProductImages>;

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "kaftan", label: "Kaftans" },
  { id: "festive", label: "Lehengas & Anarkalis" },
  { id: "fabric", label: "Fabrics & Sets" },
];
const labels = { kaftan: "Kaftan", festive: "Festive", fabric: "Fabric" } as const;

function orderLink(p: Product, image: string) {
  const message = `Hello Hanan Apparels! I'd like to buy "${p.name}" (${labels[p.category]}). Please share the price and availability.`;
  // Without a public address the photo link would be unreachable, so leave it out.
  return waLink(SITE_URL ? `${message}\n\n${SITE_URL}${image}` : message);
}

function Card({ product, images, index, onView }: { product: Product; images: ProductImages; index: number; onView: () => void }) {
  const reduce = useReducedMotion();
  const sizes = "(max-width: 480px) 100vw, (max-width: 800px) 50vw, (max-width: 1100px) 33vw, 25vw";
  const pos = product.category === "fabric" ? "center" : "top";

  return (
    <motion.article
      className="p-card"
      initial={reduce ? false : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.08 }}
    >
      <button className="p-img" onClick={onView} aria-label={`View ${product.name}`}>
        <Image src={images.main} alt={product.name} fill sizes={sizes} priority={index < 4} className="p1" style={{ objectPosition: pos }} />
        {images.hover && <Image src={images.hover} alt="" fill sizes={sizes} className="p2" style={{ objectPosition: pos }} />}
        <span className="p-tag">{labels[product.category]}</span>
      </button>
      <div className="p-info">
        <div className="p-top">
          <h3>{product.name}</h3>
          <span className="p-sw" style={{ background: product.color }} title="Dominant colour" />
        </div>
        <p>{product.description}</p>
        <span className="p-price">Price on WhatsApp</span>
        <div className="p-actions">
          <button className="btn-line" onClick={onView}>
            <span>View Product</span>
          </button>
          <a className="btn-fill" href={orderLink(product, images.main)} target="_blank" rel="noopener" aria-label={`Order ${product.name} on WhatsApp`}>
            <WhatsAppIcon />
            <span>WhatsApp Order</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function QuickView({ product, images, onClose }: { product: Product | null; images: ProductImages | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (product && !d.open) {
      setActive(0);
      d.showModal();
      document.body.style.overflow = "hidden";
    }
    if (!product && d.open) d.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  const gallery = images ? [images.main, ...(images.hover ? [images.hover] : []), ...images.details] : [];

  return (
    <dialog
      ref={ref}
      className="qv"
      aria-labelledby="qv-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
    >
      {product && images && (
        <div className="qv-body" data-lenis-prevent>
          <div className="qv-media">
            <div className="qv-main">
              <Image key={gallery[active]} src={gallery[active]} alt={product.name} fill sizes="(max-width: 800px) 100vw, 50vw" style={{ objectPosition: product.category === "fabric" ? "center" : "top" }} />
            </div>
            {gallery.length > 1 && (
              <div className="qv-thumbs">
                {gallery.map((g, i) => (
                  <button key={g} aria-label={`Show photo ${i + 1}`} aria-current={i === active} onClick={() => setActive(i)}>
                    <Image src={g} alt="" fill sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="qv-info">
            <p className="eyebrow dark">{labels[product.category]}</p>
            <h3 id="qv-title" className="display md dark">{product.name}</h3>
            <p className="qv-desc">{product.description}</p>
            <dl className="qv-meta">
              <div><dt>Category</dt><dd>{labels[product.category]}</dd></div>
              <div><dt>Colour</dt><dd><i style={{ background: product.color }} /> {product.color.toUpperCase()}</dd></div>
              <div><dt>Price</dt><dd>On WhatsApp</dd></div>
            </dl>
            <a className="btn-fill big" href={orderLink(product, images.main)} target="_blank" rel="noopener">
              <WhatsAppIcon />
              <span>WhatsApp Order</span>
            </a>
            <p className="qv-note">Ask us about price, size and availability. We reply personally.</p>
          </div>
          <button className="qv-close" onClick={() => ref.current?.close()} aria-label="Close">×</button>
        </div>
      )}
    </dialog>
  );
}

export function Shop({ images }: { images: Images }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [viewing, setViewing] = useState<Product | null>(null);
  const scrollTo = useScrollTo();

  // Collection cards jump here with the matching filter applied.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-filter]");
      if (!a) return;
      e.preventDefault();
      setFilter(a.dataset.filter as Filter);
      requestAnimationFrame(() => scrollTo("#shop"));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollTo]);

  const shown = products.filter((p) => filter === "all" || p.category === filter);

  return (
    <section id="shop" className="shop" aria-labelledby="shop-title">
      <div className="wrap">
        <Reveal className="shop-head">
          <div>
            <p className="eyebrow dark">Featured pieces</p>
            <h2 id="shop-title" className="display md dark">
              The <em>edit.</em>
            </h2>
          </div>
          <div className="tabs" role="group" aria-label="Filter products">
            {tabs.map((t) => (
              <button key={t.id} aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="p-grid" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <Card key={p.image} product={p} images={images[p.image]} index={i} onView={() => setViewing(p)} />
            ))}
          </AnimatePresence>
        </div>
      </div>
      <QuickView product={viewing} images={viewing ? images[viewing.image] : null} onClose={() => setViewing(null)} />
    </section>
  );
}
