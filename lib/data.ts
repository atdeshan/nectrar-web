export type Beat = {
  label: string;
  head: string;
  sub: string;
};

export type ProductSection = "light" | "dark" | "feature";

export type Product = {
  slug: string;
  name: string;
  type: string;
  color: string;
  tagline: string;
  stage: { bg: string };
  section: ProductSection;
  beats: Beat[];
};

export const products: Product[] = [
  {
    slug: "shadow-pulse",
    name: "Shadow Pulse",
    type: "Tee",
    color: "Black",
    tagline: "Hand-drawn blade. Heavy cotton. Built for the late hours.",
    stage: { bg: "linear-gradient(180deg, #1c1a17 0%, #0d0c0a 100%)" },
    section: "light",
    beats: [
      { label: "Fabric", head: "240 GSM cotton",    sub: "Premium weight. Garment dyed for depth." },
      { label: "Print",  head: "Hand-drawn blade",  sub: "A single chest mark. The only graphic." },
      { label: "Fit",    head: "Relaxed oversized", sub: "Drop shoulder. Pre-shrunk. Wide cut." },
    ],
  },
  {
    slug: "silent-riot",
    name: "Silent Riot",
    type: "Hoodie",
    color: "Washed Charcoal",
    tagline: "Heavy fleece. Tonal mark. Made to wear quietly.",
    stage: { bg: "linear-gradient(180deg, #d6d1c4 0%, #b8b3a4 100%)" },
    section: "light",
    beats: [
      { label: "Fabric", head: "Heavy fleece",      sub: "Cotton blend. Garment washed soft." },
      { label: "Detail", head: "Tonal chest mark",  sub: "Embroidered. No back graphic." },
      { label: "Fit",    head: "Boxy through body", sub: "Sturdy hood. Ribbed cuffs and hem." },
    ],
  },
  {
    slug: "nova-drift",
    name: "Nova Drift",
    type: "Cargo",
    color: "Olive",
    tagline: "Heavyweight ripstop. Side cargos. Crafted, not tactical.",
    stage: { bg: "linear-gradient(180deg, #1f1c17 0%, #0d0c0a 100%)" },
    section: "dark",
    beats: [
      { label: "Fabric",  head: "Cotton ripstop",    sub: "Heavyweight. Built for daily wear." },
      { label: "Pockets", head: "Two side cargos",   sub: "Snap-closed. Four standard pockets." },
      { label: "Detail",  head: "Embroidered panel", sub: "A small mark at the lower right leg." },
    ],
  },
  {
    slug: "midnight-bloom",
    name: "Midnight Bloom",
    type: "Varsity Jacket",
    color: "Navy & Cream",
    tagline:
      "Wool-blend melton. Cream rib trim. Two hundred made, each numbered.",
    stage: { bg: "linear-gradient(180deg, #efe7d4 0%, #ddd1b6 100%)" },
    section: "feature",
    beats: [
      { label: "Body",    head: "Navy melton wool", sub: "Wool blend. Substantial weight." },
      { label: "Trim",    head: "Cream rib knit",   sub: "Collar, cuffs, hem. Cream-piped pockets." },
      { label: "Closure", head: "Five-snap front",  sub: "Metal closures. No zip." },
      { label: "Edition", head: "200 numbered",     sub: "Hand-labelled. One drop only." },
    ],
  },
  {
    slug: "afterglow",
    name: "Afterglow",
    type: "Cap",
    color: "Black",
    tagline: "Brushed twill. Tonal mark. The everyday piece.",
    stage: { bg: "linear-gradient(180deg, #e6dac4 0%, #cebd9d 100%)" },
    section: "light",
    beats: [
      { label: "Fabric", head: "Brushed cotton twill", sub: "Six panels. Soft-crown construction." },
      { label: "Detail", head: "Tonal embroidery",     sub: "Black on black. Front panel only." },
      { label: "Brim",   head: "Pre-curved",           sub: "Adjustable buckle strap." },
    ],
  },
];

export const EASE = [0.16, 1, 0.3, 1] as const;
