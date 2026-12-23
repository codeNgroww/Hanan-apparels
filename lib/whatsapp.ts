export const PHONE = "971508971058"; // +971 50 897 1058

// Public address of the live site, needed so WhatsApp can load product photos.
// Set NEXT_PUBLIC_SITE_URL, or leave it unset on Vercel to use the production domain.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "")
).replace(/\/$/, "");

export const waLink = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export const generalLink = waLink(
  "Hello Hanan Apparels! I'd like to know more about your collection.",
);
