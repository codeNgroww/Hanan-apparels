export type Product = {
  category: "kaftan" | "festive" | "fabric";
  name: string;
  image: string;
  color: string;
  description: string;
  /** Optional second photo, shown on hover. */
  image2?: string;
};

export const products: Product[] = [
  { category: "kaftan", name: "Midnight Crimson", image: "midnight-crimson", color: "#1b1620", description: "A deep midnight panel with cream flowers climbing its length, framed by crimson floral stripes." },
  { category: "kaftan", name: "Maroon Starburst", image: "maroon-starburst", color: "#5a1f2e", description: "Rich maroon, covered from shoulder to hem in an artisan starburst motif with touches of red." },
  { category: "kaftan", name: "Plum Blossom", image: "plum-blossom", color: "#5a2038", description: "Large cream blossoms run down a plum centre, between navy panels of trailing flowers." },
  { category: "kaftan", name: "Golden Meadow", image: "golden-meadow", color: "#e4cf9f", description: "Wildflowers and slender stems in warm sand, scattered across a black ground." },
  { category: "kaftan", name: "Paisley Garden", image: "paisley-garden", color: "#ecb85f", description: "A garden of small flowers and golden paisleys on dotted aubergine, with sleeves in warm amber." },
  { category: "festive", name: "Ruby & Emerald Lehenga", image: "red-green-lehenga", color: "#b5122a", description: "Red lace lehenga with gold motifs and a wide embroidered hem, a gold blouse and an emerald net dupatta." },
  { category: "festive", name: "Sea Green Lehenga", image: "sea-green-lehenga", color: "#6fb89a", description: "Sea green silk lehenga with gold leaf appliqué and a rich border, paired with a red gold-edged dupatta." },
  { category: "festive", name: "Noir Gold Anarkali", image: "black-gold-anarkali", image2: "black-gold-anarkali-border", color: "#14110f", description: "Black front-slit anarkali with gold neckline embroidery, sheer sleeves and a gold underlayer, with net dupatta." },
  { category: "festive", name: "Noir Gold Border Anarkali", image: "black-gold-anarkali-border", image2: "black-gold-anarkali", color: "#c9a45c", description: "The same black and gold anarkali, with embroidered florals along the hem as well as the neckline." },
  { category: "fabric", name: "Olive Garden", image: "olive-garden", color: "#2e4120", description: "Outlined flowers on deep olive, with lotus, vine and border prints in fresh green." },
  { category: "fabric", name: "Ruby Dot", image: "ruby-dot", color: "#72182c", description: "Bold strokes on ruby, fine dashes on cream, and a scarf of floating circles." },
  { category: "fabric", name: "Black Paisley", image: "black-paisley", color: "#1a181b", description: "Red blooms and scrolling leaves on black, with tiny paisleys and a zigzag-striped scarf." },
  { category: "fabric", name: "Teal Batik", image: "teal-batik", color: "#1d5c6c", description: "Cream flowers on teal, brushed navy lines, and bold batik-look stripes." },
  { category: "fabric", name: "Scarlet Bloom", image: "scarlet-bloom", color: "#a3182a", description: "Scarlet flowers wind across black, with a cream vine print and a scarf of fine stripes." },
  { category: "fabric", name: "Plum Vine", image: "plum-vine", color: "#481a3e", description: "Cream leaves trail over plum, with golden outlines behind." },
  { category: "fabric", name: "Navy Vine", image: "navy-vine", color: "#1c2250", description: "Flowing leaves in cream and gold, on deep navy." },
  { category: "fabric", name: "Crimson Spark", image: "crimson-spark", color: "#a81428", description: "Sharp black and cream rays meet a crimson border with fine golden lines." },
  { category: "fabric", name: "Plum Stitch", image: "plum-stitch", color: "#4a1a40", description: "Lace-like medallions framed by running-stitch lines and golden dots." },
  { category: "fabric", name: "Navy Stitch", image: "navy-stitch", color: "#212c5f", description: "Cream leaf shapes in stitch-look outlines, on a dashed navy ground." },
  { category: "fabric", name: "Sky Chikankari", image: "sky-chikankari", color: "#8fbccb", description: "Pintucked sky blue with white and silver flowers, gold gota border and a white embroidered scarf." },
  { category: "fabric", name: "Navy Red Bloom", image: "navy-red-bloom", color: "#1a1a3a", description: "Red blossoms and cream scrolling leaves on navy, with a block-print border and a bordered scarf." },
  { category: "fabric", name: "Moss Lotus", image: "moss-lotus", color: "#4a6a22", description: "Lotus buds on moss green with mirror-work yoke, striped sleeves and a pom-pom scarf." },
  { category: "fabric", name: "Navy Arrow Batik", image: "navy-arrow-batik", color: "#141f3a", description: "Cream batik-look arrows on navy, a fine dotted cream piece and a circles-and-stripes scarf." },
];
