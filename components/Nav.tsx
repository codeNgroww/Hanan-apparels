"use client";

import { useEffect, useState } from "react";
import { WhatsAppLink } from "@/components/WhatsApp";
import { useScrollTo } from "@/components/SmoothScroll";

const links = [
  { href: "#collections", label: "Collections" },
  { href: "#fabric", label: "Fabric" },
  { href: "#shop", label: "Shop" },
  { href: "#story", label: "Story" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (hash: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(hash);
  };

  return (
    <header className={`nav${solid || open ? " solid" : ""}${open ? " open" : ""}`}>
      <div className="nav-bar">
        <a href="#top" className="wordmark" onClick={go("#top")} aria-label="Hanan Apparels, back to top">
          <b>Hanan<span>Apparels</span></b>
        </a>
        <nav id="primary-nav" aria-label="Primary" className="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={go(l.href)}>
              {l.label}
            </a>
          ))}
        </nav>
        <WhatsAppLink className="nav-cta wa-general">Chat</WhatsAppLink>
        <button
          className="burger"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" className="mobile-menu" hidden={!open}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={go(l.href)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
