// Lists every product photo with its pixel size and flags the ones too small for large layouts.
// Run: npm run audit-images
import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public");
const MIN_W = 1000; // wide enough for a full-width product image on retina screens

function jpegSize(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
}

const src = fs.readFileSync(path.join(process.cwd(), "lib/products.ts"), "utf8");
const slugs = [...src.matchAll(/image: "([^"]+)"/g)].map((m) => m[1]);
console.log("slug".padEnd(28), "source".padEnd(10), "size".padEnd(11), "status");
for (const slug of slugs) {
  const custom = fs.existsSync(path.join(root, "products", slug)) &&
    fs.readdirSync(path.join(root, "products", slug)).find((f) => /^main\./i.test(f));
  const file = custom ? path.join(root, "products", slug, custom) : path.join(root, "img", `${slug}.jpg`);
  let size = "?", status = "";
  try {
    const d = /\.jpe?g$/i.test(file) ? jpegSize(fs.readFileSync(file)) : null;
    if (d) { size = `${d.w}x${d.h}`; status = d.w < MIN_W ? "REPLACE (low resolution)" : "ok"; }
  } catch { status = "missing"; }
  console.log(slug.padEnd(28), (custom ? "custom" : "original").padEnd(10), size.padEnd(11), status);
}
