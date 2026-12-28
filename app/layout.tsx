import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PHONE, SITE_URL } from "@/lib/whatsapp";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});
const manrope = Manrope({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-body" });

const title = "Hanan Apparels — Elegance in Every Print | Kaftans, Lehengas & Fabrics";
const description =
  "Hanan Apparels: printed kaftans, festive lehengas and anarkalis, matching sets and fabrics for women. Wear Your Story — order instantly on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL || "https://hanan-apparels.vercel.app"),
  title,
  description,
  keywords: ["Hanan Apparels", "kaftans", "printed kaftan", "lehenga", "anarkali", "fabrics", "matching sets", "women's fashion", "UAE"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Hanan Apparels",
    title,
    description,
    images: [{ url: "/img/hero-3.jpg", width: 1200, height: 1800, alt: "Model in a wine floral Hanan kaftan" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/img/hero-3.jpg"] },
};

export const viewport: Viewport = { themeColor: "#542E3A" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Hanan Apparels",
  description,
  slogan: "Elegance in Every Print.",
  telephone: `+${PHONE}`,
  image: "/img/hero-3.jpg",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
