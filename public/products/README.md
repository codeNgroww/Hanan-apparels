# Product photos

Each product has its own folder here, named after its slug (the `image` value in `lib/products.ts`).
Drop professional photos in and they replace the original photo on the site automatically. No code change needed;
rebuild or redeploy to publish.

| File in the folder | Used for |
| --- | --- |
| `main.jpg` | Main product photo, card and quick view. **Required** to switch a product over. |
| `hover.jpg` | Optional second photo, shown when hovering the card. |
| `detail-1.jpg`, `detail-2.jpg`, ... | Optional close-ups, shown as thumbnails in the quick view. |

`.jpg`, `.jpeg`, `.png`, `.webp` and `.avif` all work.

## Specs
- **Ratio:** 4:5 portrait (for example 1600 x 2000 px). Keep the model or fabric centred, with room around the edges.
- **Size:** at least 1200 px wide; 1600 px or more looks best on large and retina screens.
- **File size:** under about 600 KB each. The site optimises them again, but smaller uploads build faster.
- **Style:** same background and lighting across a collection looks most premium.

## Check what needs replacing
`npm run audit-images` lists every product photo with its size and flags low-resolution ones.

## Slugs
- `midnight-crimson`
- `maroon-starburst`
- `plum-blossom`
- `golden-meadow`
- `paisley-garden`
- `red-green-lehenga`
- `sea-green-lehenga`
- `black-gold-anarkali`
- `black-gold-anarkali-border`
- `olive-garden`
- `ruby-dot`
- `black-paisley`
- `teal-batik`
- `scarlet-bloom`
- `plum-vine`
- `navy-vine`
- `crimson-spark`
- `plum-stitch`
- `navy-stitch`
- `sky-chikankari`
- `navy-red-bloom`
- `moss-lotus`
- `navy-arrow-batik`
