import fs from "node:fs";
import path from "node:path";
import { products, type Product } from "@/lib/products";

export type ProductImages = {
  main: string;
  hover?: string;
  details: string[];
  /** True once a professional photo has been dropped into public/products/<slug>/. */
  custom: boolean;
};

const EXT = /\.(jpe?g|png|webp|avif)$/i;
export const slugOf = (p: Product) => p.image;

/**
 * Resolves each product's photos at build time.
 *
 * Drop files into public/products/<slug>/ (see the README there) and they win over the
 * original photos in public/img. Anything missing falls back to the original.
 */
export function resolveProductImages(): Record<string, ProductImages> {
  const out: Record<string, ProductImages> = {};
  for (const p of products) {
    const slug = slugOf(p);
    const dir = path.join(process.cwd(), "public", "products", slug);
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => EXT.test(f)).sort() : [];
    const url = (f: string) => `/products/${slug}/${f}`;
    const main = files.find((f) => /^main\./i.test(f));
    const hover = files.find((f) => /^hover\./i.test(f));
    const details = files.filter((f) => /^detail-/i.test(f)).map(url);
    out[slug] = {
      main: main ? url(main) : `/img/${slug}.jpg`,
      hover: hover ? url(hover) : !main && p.image2 ? `/img/${p.image2}.jpg` : undefined,
      details,
      custom: !!main,
    };
  }
  return out;
}
