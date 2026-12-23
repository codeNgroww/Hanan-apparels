export const PHONE = "971508971058"; // +971 50 897 1058

export const waLink = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export const generalLink = waLink(
  "Hello Hanan Apparels! I'd like to know more about your collection.",
);
