import { Reveal } from "@/components/Motion";

const reasons = [
  { t: "Loud looks, quiet comfort", d: "Statement prints on soft, easy-wearing fabric you will reach for again and again." },
  { t: "Chat, don't checkout", d: "No carts, no forms. Tap Buy Now and talk to us directly on WhatsApp about size, colour and delivery." },
  { t: "Curated prints", d: "Florals, paisleys, batik and stitch-look motifs, chosen by us, in colours that work together." },
];

export function Why() {
  return (
    <section id="about" className="why" aria-labelledby="why-title">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow dark">Why Hanan</p>
          <h2 id="why-title" className="display md dark">
            Made to be <em>chosen.</em>
          </h2>
        </Reveal>
        <ol className="why-list">
          {reasons.map((r, i) => (
            <li key={r.t}>
              <Reveal delay={i * 0.1}>
                <span className="num">0{i + 1}</span>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
