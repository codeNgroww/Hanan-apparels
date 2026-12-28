"use client";

import Image from "next/image";
import { useScrollTo } from "@/components/SmoothScroll";
import { INSTAGRAM_URL } from "@/lib/site";
import { generalLink } from "@/lib/whatsapp";

const anchors = [
  { href: "#collections", label: "Collections" },
  { href: "#story", label: "About Us" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const scrollTo = useScrollTo();
  const go = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollTo(hash);
  };

  return (
    <footer className="footer">
      <div className="wrap foot">
        <a href="#top" onClick={go("#top")} aria-label="Hanan Apparels, back to top" className="foot-logo">
          <Image src="/img/logo.png" alt="Hanan Apparels" width={391} height={633} style={{ width: "auto" }} />
        </a>
        <div className="foot-mid">
          <p className="foot-tag">Elegance in Every Print.</p>
          <p className="foot-sub">Kaftans, matching sets and fabrics for women.</p>
        </div>
        <nav aria-label="Footer" className="foot-nav">
          {anchors.map((a) => (
            <a key={a.href} href={a.href} onClick={go(a.href)}>{a.label}</a>
          ))}
          {INSTAGRAM_URL && (
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram</a>
          )}
          <a href={generalLink} target="_blank" rel="noopener">WhatsApp</a>
        </nav>
        <p className="copy">
          <span>© {new Date().getFullYear()} Hanan Apparels. All rights reserved.</span>
          <span>+971 50 897 1058</span>
        </p>
      </div>
    </footer>
  );
}
