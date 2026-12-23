import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid } from "@/components/ProductGrid";
import { WhatsAppLink, WhatsAppSprite } from "@/components/WhatsApp";

// Hero photos, used with the brands' permission. The middle one stands tallest.
const heroLooks = [
  { image: "hero-1", alt: "Model in a crimson embroidered floral kaftan" },
  { image: "hero-3", alt: "Model in a wine floral kaftan against a terracotta wall" },
  { image: "hero-2", alt: "Model in a blue and rust printed kaftan on a garden path" },
];

export default function Home() {
  return (
    <>
      <Header />

      <main id="top">
        <div className="wrap">
          <div className="hero">
            <div className="hero-text">
              <span className="tag">The Print Collection</span>
              <h1 className="serif">
                Bold prints.
                <br />
                <em>Gentle</em> comfort.
              </h1>
              <p>Kaftans, matching sets and fabrics for women — rich florals, artisan motifs and batik-look stripes, picked for everyday elegance.</p>
              <div className="hero-cta">
                <a href="#kaftans" className="btn">Shop the collection</a>
                <WhatsAppLink className="btn light wa-general">Order on WhatsApp</WhatsAppLink>
              </div>
            </div>
            <div className="hero-looks">
              {heroLooks.map((look) => (
                <div key={look.image} className="look">
                  <Image
                    src={`/img/${look.image}.jpg`}
                    alt={look.alt}
                    fill
                    priority
                    sizes="(max-width: 900px) 33vw, 260px"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>


        <div className="wrap">
          <section id="kaftans">
            <div className="head">
              <h2 className="serif">Kaftans</h2>
              <p>Flowing, tasselled and made to move. Tap any piece to order it on WhatsApp.</p>
            </div>
            <ProductGrid category="kaftan" />
          </section>

          <section id="fabrics">
            <div className="head">
              <h2 className="serif">Fabrics &amp; Sets</h2>
              <p>Printed cotton pieces with matching scarves, ready to stitch your way.</p>
            </div>
            <ProductGrid category="fabric" />
          </section>

          <section id="about">
            <div className="head">
              <h2 className="serif">Why Hanan</h2>
            </div>
            <div className="why">
              <div>
                <h4>Loud looks, quiet comfort</h4>
                <p>Statement prints on soft, easy-wearing fabric you will reach for again and again.</p>
              </div>
              <div>
                <h4>Chat, don&apos;t checkout</h4>
                <p>No carts, no forms. Tap Buy Now and talk to us directly on WhatsApp about size, colour and delivery.</p>
              </div>
              <div>
                <h4>Curated prints</h4>
                <p>Florals, paisleys, batik and stitch-look motifs, chosen by us, in colours that work together.</p>
              </div>
            </div>
          </section>

          <section id="contact">
            <div className="cta">
              <h2 className="serif">
                Found something you <em>love?</em>
              </h2>
              <p>Message us on WhatsApp for prices, sizes and availability. We reply personally.</p>
              <WhatsAppLink className="btn wa-general">+971 50 897 1058</WhatsAppLink>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <WhatsAppLink className="fab wa-general" label="Chat on WhatsApp" />
      <WhatsAppSprite />
    </>
  );
}
