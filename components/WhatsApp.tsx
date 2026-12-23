import type { ReactNode } from "react";
import { generalLink } from "@/lib/whatsapp";

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <use href="#wa" />
    </svg>
  );
}

/** Rendered once per page; the icons above reference it. */
export function WhatsAppSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <symbol id="wa" viewBox="0 0 24 24">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.12c-.25.69-1.43 1.32-1.97 1.37-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36l.56.01c.18.01.42-.07.66.5.25.6.84 2.06.91 2.21.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2.01.96.29.15.49.22.56.34.07.12.07.7-.18 1.39z" />
      </symbol>
    </svg>
  );
}

export function WhatsAppLink({
  className,
  label,
  children,
}: {
  className: string;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <a className={className} href={generalLink} target="_blank" rel="noopener" aria-label={label}>
      <WhatsAppIcon />
      {children}
    </a>
  );
}
