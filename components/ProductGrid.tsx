import Image from "next/image";
import { WhatsAppIcon } from "@/components/WhatsApp";
import { products, type Product } from "@/lib/products";
import { waLink } from "@/lib/whatsapp";

function ProductCard({ product }: { product: Product }) {
  const label = product.category === "kaftan" ? "Kaftan" : "Fabric";
  const href = waLink(
    `Hello Hanan Apparels! I'd like to buy "${product.name}" (${label}). Please share the price and availability.`,
  );

  return (
    <a className="card" href={href} target="_blank" rel="noopener" aria-label={`Buy ${product.name} on WhatsApp`}>
      <div className="ph">
        <Image
          src={`/img/${product.image}.jpg`}
          alt={product.name}
          fill
          sizes="(max-width: 420px) 100vw, (max-width: 900px) 50vw, 300px"
        />
        <span className="badge">{label}</span>
        <span className="swatch" style={{ background: product.color }} />
      </div>
      <div className="info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="row">
          <span className="price">Price on WhatsApp</span>
          <span className="buy">
            <WhatsAppIcon />
            Buy Now
          </span>
        </div>
      </div>
    </a>
  );
}

export function ProductGrid({ category }: { category: Product["category"] }) {
  return (
    <div className="grid">
      {products
        .filter((p) => p.category === category)
        .map((p) => (
          <ProductCard key={p.image} product={p} />
        ))}
    </div>
  );
}
