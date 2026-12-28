"use client";

import { useEffect, useState } from "react";
import { WhatsAppLink } from "@/components/WhatsApp";

/** The chat button tucks away while reading downwards, so it never sits on top of product buttons. */
export function FloatingChat() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - last;
      if (Math.abs(d) > 8) {
        setHidden(d > 0 && y > 400);
        last = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <WhatsAppLink className={`fab wa-general${hidden ? " away" : ""}`} label="Chat on WhatsApp" />;
}
