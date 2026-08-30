export const salon = {
  name: "Hair It Is Salon",
  phoneDisplay: "(509) 588-6416",
  phoneHref: "tel:+15095886416",
  email: {
    display: "contact@hairitisbentoncity.com",
    href: "mailto:contact@hairitisbentoncity.com",
    provisional: true,
  },
  addressLines: ["610 9th St", "Benton City, WA 99320"] as const,
  addressLocality: "Benton City, Washington",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=610+9th+St%2C+Benton+City%2C+WA+99320",
  hours: [
    { days: "Monday–Friday", time: "10:00 AM–6:00 PM" },
    { days: "Saturday", time: "9:00 AM–2:00 PM" },
  ] as const,
};

export const navigation = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;

export const showcaseImages = [
  {
    src: "/images/riverside.png",
    alt: "A stylist cutting a client’s hair on a rocky riverside at golden hour",
    label: "Riverside",
    objectPosition: "28% 42%",
    width: 1402,
    height: 1122,
  },
  {
    src: "/images/wheatfield.png",
    alt: "A stylist finishing a client’s waves in a sunlit wheat field",
    label: "Wheatfield",
    objectPosition: "50% 46%",
    width: 1537,
    height: 1023,
  },
  {
    src: "/images/vineyard.png",
    alt: "A stylist curling a client’s hair among vineyard rows at sunset",
    label: "Vineyard",
    objectPosition: "38% 44%",
    width: 1402,
    height: 1122,
  },
] as const;

/**
 * Display tuning for brand cells.
 * maxWidth / maxHeight are fractions of the inner cell (not the image file).
 * scale compensates for embedded whitespace in the source file.
 */
export type BrandDisplay = {
  maxWidth: number;
  maxHeight: number;
  scale: number;
};

export const productBrands = [
  {
    file: "biolage.png",
    name: "Biolage",
    width: 577,
    height: 577,
    display: { maxWidth: 0.84, maxHeight: 0.9, scale: 1.28 },
  },
  {
    file: "hempz.png",
    name: "Hempz",
    width: 1024,
    height: 769,
    display: { maxWidth: 0.82, maxHeight: 0.78, scale: 1.08 },
  },
  {
    file: "johnnyb.jpg",
    name: "Johnny B.",
    width: 300,
    height: 248,
    display: { maxWidth: 0.8, maxHeight: 0.78, scale: 1.12 },
  },
  {
    file: "k18.jpg",
    name: "K18",
    width: 2503,
    height: 1554,
    display: { maxWidth: 0.78, maxHeight: 0.72, scale: 1.04 },
  },
  {
    file: "kenra.jpg",
    name: "Kenra Professional",
    width: 1000,
    height: 1000,
    display: { maxWidth: 0.86, maxHeight: 0.94, scale: 1.42 },
  },
  {
    file: "keratincomplex.png",
    name: "Keratin Complex",
    width: 246,
    height: 128,
    display: { maxWidth: 0.82, maxHeight: 0.62, scale: 1.06 },
  },
  {
    file: "matrix.gif",
    name: "Matrix",
    width: 577,
    height: 577,
    display: { maxWidth: 0.84, maxHeight: 0.94, scale: 1.32 },
  },
  {
    file: "nioxin.gif",
    name: "Nioxin",
    width: 577,
    height: 577,
    display: { maxWidth: 0.84, maxHeight: 0.94, scale: 1.32 },
  },
  {
    file: "pureology.jpg",
    name: "Pureology",
    width: 577,
    height: 577,
    display: { maxWidth: 0.84, maxHeight: 0.94, scale: 1.3 },
  },
  {
    file: "redken.png",
    name: "Redken",
    width: 577,
    height: 577,
    display: { maxWidth: 0.84, maxHeight: 0.94, scale: 1.22 },
  },
  {
    file: "schwarzkopf.gif",
    name: "Schwarzkopf Professional",
    width: 577,
    height: 577,
    display: { maxWidth: 0.78, maxHeight: 0.86, scale: 1.34 },
  },
  {
    file: "soho.jpg",
    name: "SOHO",
    width: 1080,
    height: 1350,
    display: { maxWidth: 0.56, maxHeight: 0.72, scale: 1 },
  },
  {
    file: "teatree.jpg",
    name: "Tea Tree",
    width: 150,
    height: 150,
    display: { maxWidth: 0.68, maxHeight: 0.68, scale: 1.18 },
  },
] as const satisfies ReadonlyArray<{
  file: string;
  name: string;
  width: number;
  height: number;
  display: BrandDisplay;
}>;

export const serviceCategories = [
  {
    id: "haircuts",
    name: "Haircuts",
    summary:
      "Precision cuts shaped to your hair, face, and everyday routine. Final menu to be confirmed by the salon.",
  },
  {
    id: "color",
    name: "Color",
    summary:
      "Custom color services, from a refined all-over shade to a subtle refresh. Preliminary category for review.",
  },
  {
    id: "highlights",
    name: "Highlights",
    summary:
      "Dimensional highlighting to add warmth, brightness, or contrast. Details will be refined with the team.",
  },
  {
    id: "styling",
    name: "Styling",
    summary:
      "Blowouts and occasion styling for a polished finish. Service list is a starting point for salon review.",
  },
  {
    id: "treatments",
    name: "Treatments",
    summary:
      "Repair and care treatments using professional products. Specific offerings to be confirmed.",
  },
] as const;

export type ServiceCategoryId = (typeof serviceCategories)[number]["id"];

export type Stylist = {
  id: string;
  name: string;
};

export type ServiceMatrixEntry = {
  stylistId: string;
  serviceId: ServiceCategoryId;
  basePrice: string;
};

/** Populated after the salon supplies stylists and base prices. */
export const stylists: readonly Stylist[] = [];

/** Populated after the salon supplies stylist-by-service pricing. */
export const serviceMatrix: readonly ServiceMatrixEntry[] = [];

export type Review = {
  id: string;
  quote: string;
  attribution: string;
};

/** Populated after the salon supplies real guest reviews. */
export const reviews: readonly Review[] = [];
