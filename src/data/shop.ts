export type CurrencyCode = "GHS" | "USD" | "GBP";

export type ShopCategory =
  | "Land & Plots"
  | "Properties"
  | "Blocks & Materials"
  | "Equipment";

export interface ShopItem {
  id: string;
  title: string;
  category: ShopCategory;
  mode: "inspection" | "quote";
  listingType: "For Sale" | "For Hire" | "Sale or Hire" | "Off-Plan";
  status: "Available" | "Limited" | "Verified";
  location: string;
  priceGHS: number | null;
  unit: string;
  defaultQty?: number;
  stepQty?: number;
  image: string;
  badge: string;
  specs: string[];
  summary: string;
}

export const CURRENCIES: Record<
  CurrencyCode,
  { symbol: string; label: string; rateFromGHS: number }
> = {
  GHS: { symbol: "GH₵", label: "GH₵ (GHS)", rateFromGHS: 1 },
  USD: { symbol: "$", label: "$ (USD)", rateFromGHS: 1 / 15.5 },
  GBP: { symbol: "£", label: "£ (GBP)", rateFromGHS: 1 / 19.8 },
};

export function formatShopPrice(
  priceGHS: number | null,
  currency: CurrencyCode
): string {
  if (priceGHS === null) return "Price on Request";
  const cfg = CURRENCIES[currency];
  const converted = priceGHS * cfg.rateFromGHS;
  const formatted =
    converted >= 100
      ? Math.round(converted).toLocaleString("en-US")
      : converted.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
  return `${cfg.symbol} ${formatted}`;
}

export const SHOP_CATEGORIES: Array<"All" | ShopCategory> = [
  "All",
  "Land & Plots",
  "Properties",
  "Blocks & Materials",
  "Equipment",
];

export const SHOP_ITEMS: ShopItem[] = [
  // LAND & PLOTS
  {
    id: "land-cctu-corridor",
    title: "Serviced Residential Plot, CCTU Corridor",
    category: "Land & Plots",
    mode: "inspection",
    listingType: "For Sale",
    status: "Verified",
    location: "Off CCTU Road, Cape Coast",
    priceGHS: 85000,
    unit: "per 70 × 100 ft plot",
    image: "/images/land.png",
    badge: "Site Plan & Indenture Ready",
    specs: ["70 × 100 ft demarcated", "Graded access road", "Electricity & water nearby", "Litigation-free check"],
    summary:
      "Flat, dry, cleanly pillar-demarcated residential plot in a fast-growing Cape Coast neighbourhood. Ideal for a family home or staged build.",
  },
  {
    id: "land-elmina-ridge",
    title: "Coastal Breeze Double Plot, Elmina Road",
    category: "Land & Plots",
    mode: "inspection",
    listingType: "For Sale",
    status: "Available",
    location: "Elmina Corridor, Central Region",
    priceGHS: 160000,
    unit: "for 2 adjoining plots",
    image: "/images/land%201.png",
    badge: "Diaspora Favourite",
    specs: ["140 × 100 ft combined", "Good drainage elevation", "15 mins to Cape Coast", "Video site walk available"],
    summary:
      "Generous two-plot green parcel suited for a spacious compound home, guest house, or small apartment block with easy highway access.",
  },
  {
    id: "land-abura-commercial",
    title: "Institutional / Commercial Corner Parcel",
    category: "Land & Plots",
    mode: "inspection",
    listingType: "For Sale",
    status: "Limited",
    location: "Abura Environs, Cape Coast",
    priceGHS: null,
    unit: "0.5 Acre roadside parcel",
    image: "/images/land%203.png",
    badge: "Commercial & Church Suitable",
    specs: ["0.5 Acre highway frontage", "High-visibility access", "Suitable for church, school, or offices"],
    summary:
      "Well-positioned half-acre roadside parcel with clear demarcation, inspected by our engineering team for straightforward foundation work.",
  },
  {
    id: "land-central-acreage",
    title: "Estate & Development Acreage, Central Region",
    category: "Land & Plots",
    mode: "inspection",
    listingType: "For Sale",
    status: "Available",
    location: "Cape Coast / Winneba Corridor",
    priceGHS: 420000,
    unit: "per 2-acre development block",
    image: "/images/land%204.png",
    badge: "Developer & Estate Ready",
    specs: ["2-Acre contiguous block", "Clear dry terrain", "Survey & site plan ready", "Ideal for gated homes or farm"],
    summary:
      "Open, dry development acreage suited for real estate developers, institutional campuses, or long-term land banking in the Central Region.",
  },

  // PROPERTIES
  {
    id: "prop-3bed-bungalow",
    title: "3-Bedroom Modern Coastal Bungalow",
    category: "Properties",
    mode: "inspection",
    listingType: "For Sale",
    status: "Available",
    location: "Cape Coast, Central Region",
    priceGHS: 1150000,
    unit: "outright or staged",
    image: "/images/property-bungalow.jpg",
    badge: "Mortgage Eligible",
    specs: ["3 En-suite Bedrooms", "Mechanised borehole included", "Paved & landscaped compound", "Built by Elisand"],
    summary:
      "Move-in-ready family bungalow with clean coastal ventilation, reliable borehole water, and neat interlocking stone compound.",
  },
  {
    id: "prop-4bed-executive",
    title: "4-Bedroom Executive Two-Storey Residence",
    category: "Properties",
    mode: "inspection",
    listingType: "Off-Plan",
    status: "Available",
    location: "UCC / CCTU Environs, Cape Coast",
    priceGHS: 1850000,
    unit: "staged milestone plan",
    image: "/images/hero-home.jpg",
    badge: "Built in 4 Protected Stages",
    specs: ["4 Bedrooms + Study", "2 Living areas & balcony", "Flexible stage payments", "Full photo reporting"],
    summary:
      "Built on your plot or an Elisand-sourced plot using our four-stage protected delivery with a transparent BoQ and milestone payments.",
  },

  // BLOCKS & MATERIALS
  {
    id: "mat-6inch-solid",
    title: '6" Heavy-Duty Solid Sandcrete Blocks',
    category: "Blocks & Materials",
    mode: "quote",
    listingType: "For Sale",
    status: "Available",
    location: "Elisand Yard, Cape Coast",
    priceGHS: 13.5,
    unit: "per block",
    defaultQty: 500,
    stepQty: 100,
    image: "/images/blocks-materials.jpg",
    badge: "Properly Cured",
    specs: ["Uniform compaction", "Water-cured for strength", "Ideal for foundations & load walls", "Site delivery arranged"],
    summary:
      "Dense, properly cured 6-inch solid blocks manufactured under engineering supervision, with square edges that save mortar and plaster.",
  },
  {
    id: "mat-5inch-hollow",
    title: '5" Partition & Superstructure Blocks',
    category: "Blocks & Materials",
    mode: "quote",
    listingType: "For Sale",
    status: "Available",
    location: "Elisand Yard, Cape Coast",
    priceGHS: 10.5,
    unit: "per block",
    defaultQty: 500,
    stepQty: 100,
    image: "/images/blocks-materials.jpg",
    badge: "Bulk Discounts Available",
    specs: ["Clean sharp edges", "Reduced breakage in transit", "Great for interior & upper walls"],
    summary:
      "Reliable 5-inch sandcrete blocks cured patiently at our Cape Coast yard so your masons never lose time to brittle blocks.",
  },
  {
    id: "mat-borehole-kit",
    title: "Complete Borehole Mechanisation & Poly-Tank Kit",
    category: "Blocks & Materials",
    mode: "quote",
    listingType: "For Sale",
    status: "Available",
    location: "Cape Coast & Central Region",
    priceGHS: 18500,
    unit: "complete installed kit",
    defaultQty: 1,
    stepQty: 1,
    image: "/images/borehole-compound.jpg",
    badge: "Supply + Installation",
    specs: ["Submersible pump & control box", "Elevated galvanized steel tower", "2,500L – 5,000L poly-tank", "Plumbing tie-in"],
    summary:
      "Everything needed to turn a drilled borehole into pressurized, clean running water across your home or site.",
  },

  // EQUIPMENT (SALES & HIRE)
  {
    id: "equip-concrete-mixer",
    title: "1-Bag Tilting Concrete Mixer (Diesel)",
    category: "Equipment",
    mode: "quote",
    listingType: "Sale or Hire",
    status: "Available",
    location: "Cape Coast Equipment Yard",
    priceGHS: 650,
    unit: "per day (hire) · sale quote available",
    defaultQty: 3,
    stepQty: 1,
    image: "/images/equipment-yard.jpg",
    badge: "Hire or Buy",
    specs: ["Consistent concrete mix quality", "Well-serviced diesel engine", "Operator available on request", "Fast Central Region dispatch"],
    summary:
      "Speed up slabs, footings, and columns while keeping your concrete ratio uniform. Available for daily/weekly hire or outright purchase.",
  },
  {
    id: "equip-scaffolding-set",
    title: "Galvanized Steel Scaffolding Frame Set",
    category: "Equipment",
    mode: "quote",
    listingType: "For Hire",
    status: "Available",
    location: "Cape Coast Equipment Yard",
    priceGHS: 45,
    unit: "per frame / day",
    defaultQty: 10,
    stepQty: 5,
    image: "/images/equipment-yard.jpg",
    badge: "Safe & Rigid",
    specs: ["Heavy-duty steel frames & cross-braces", "Safer than makeshift timber", "Ideal for plastering, painting & churches"],
    summary:
      "Clean, sturdy steel scaffolding for multi-storey homes and high church walls. Keeps your artisans safe and speeds up finishing.",
  },
  {
    id: "equip-plate-compactor",
    title: "Heavy-Duty Plate Compactor (Wacker)",
    category: "Equipment",
    mode: "quote",
    listingType: "Sale or Hire",
    status: "Available",
    location: "Cape Coast Equipment Yard",
    priceGHS: 480,
    unit: "per day (hire) · sale quote available",
    defaultQty: 2,
    stepQty: 1,
    image: "/images/equipment-yard.jpg",
    badge: "Hire or Buy",
    specs: ["Essential for hardcore & driveways", "Prevents sinking floors & pavers", "Delivered fuelled & checked"],
    summary:
      "Compact foundation filling and interlocking driveway bases properly so floors never crack or settle over time.",
  },
];
