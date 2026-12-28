import Image from "next/image";
import { Reveal } from "@/components/Motion";
import { generalLink } from "@/lib/whatsapp";

const shots = [
  { src: "red-green-lehenga", alt: "Red lehenga with emerald net dupatta" },
  { src: "hero-2", alt: "Blue and rust printed kaftan on a garden path" },
  { src: "black-gold-anarkali-border", alt: "Black and gold embroidered anarkali" },
  { src: "sea-green-lehenga", alt: "Sea green lehenga with red dupatta" },
  { src: "plum-blossom", alt: "Plum kaftan with cream blossom panel" },
  { src: "midnight-crimson", alt: "Midnight kaftan with crimson floral stripes" },
];

export function Gallery() {
  return (
    <section className="gallery" aria-labelledby="gal-title">
      <div className="wrap">
        <Reveal className="gal-head">
          <div>
            <p className="eyebrow dark">The look book</p>
            <h2 id="gal-title" className="display md dark">
              #WearYourStory
            </h2>
          </div>
          <a href={generalLink} target="_blank" rel="noopener" className="text-link">
            Share yours with us →
          </a>
        </Reveal>
      </div>
      <div className="gal-track">
        {shots.map((s, i) => (
          <figure key={s.src} className={i % 2 ? "low" : ""}>
            <Image src={`/img/${s.src}.jpg`} alt={s.alt} fill sizes="(max-width: 700px) 60vw, 22vw" />
          </figure>
        ))}
      </div>
    </section>
  );
}
