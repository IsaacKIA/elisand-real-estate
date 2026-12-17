export interface PublicationArticle {
  slug: string;
  category: "Building Guide" | "Diaspora Guide" | "Materials & Engineering" | "Company Report";
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  secondaryImage: string;
  secondaryCaption: string;
  pullQuote: string;
  excerpt: string;
  sections: { heading: string; body: string[] }[];
  keyTakeaways: string[];
}

export const PUBLICATIONS: PublicationArticle[] = [
  {
    slug: "why-houses-in-ghana-stall-and-how-staged-building-fixes-it",
    category: "Building Guide",
    title: "Why 2.1 Million Houses in Ghana Stand Unfinished, and How Staged Building Fixes It",
    subtitle: "Planning around the money instead of hoping the money catches up.",
    date: "2026",
    readTime: "4 min read",
    author: "Elisand Engineering Desk",
    image: "/images/hero-home.jpg",
    secondaryImage: "/images/site-supervision.jpg",
    secondaryCaption: "Daily engineering supervision keeps each stage square, cured, and protected.",
    pullQuote: "A plan that cannot be finished is not a good plan.",
    excerpt:
      "Most unfinished buildings in Ghana are not caused by a lack of ambition. They stall because drawings outgrow budgets and open structures deteriorate during funding pauses.",
    sections: [
      {
        heading: "The real problem is rarely effort. It is sequence.",
        body: [
          "According to Ghana's 2021 census figures cited at the 2026 GREDA Housing Fair, roughly 2.1 million houses stand unfinished across the country. Many families build honestly as they earn, one paycheque or remittance at a time.",
          "The trouble starts when a building is designed for a dream budget instead of the real budget, and started all at once without clear stopping points. When funds pause mid-wall or before roofing, rain washes out mortar, rusts exposed starter bars, and forces the owner to pay twice.",
        ],
      },
      {
        heading: "How Elisand structures four protected stages",
        body: [
          "At Elisand, we plan builds in four self-contained, weather-protected stages: Stage 01 (Foundation and Sealed Slab), Stage 02 (Shell, Columns and Capped Ring Beam), Stage 03 (Complete Weathertight Roof), and Stage 04 (Finishes, Water and Grounds).",
          "Each stage has its own clear Bill of Quantities, sign-off inspection, and protective detailing. If a family or church committee needs six months before starting the next phase, the structure waits safely without losing value.",
        ],
      },
      {
        heading: "Start with what you can finish cleanly",
        body: [
          "Before laying a single block, sit with an engineer who will tell you the honest cost of each stage at current market prices. Knowing where you can safely pause turns a stressful five-year struggle into a calm, predictable build.",
        ],
      },
    ],
    keyTakeaways: [
      "Always design to the realistic budget before laying the first block.",
      "Protect exposed concrete and walls before any pause in construction.",
      "Tie every payment strictly to a completed, inspected stage.",
    ],
  },
  {
    slug: "diaspora-buyers-checklist-before-paying-for-land-in-cape-coast",
    category: "Diaspora Guide",
    title: "A Diaspora Buyer’s Practical Checklist Before Paying for Land in Cape Coast",
    subtitle: "Five ground-level checks that save overseas Ghanaians from costly mistakes.",
    date: "2026",
    readTime: "5 min read",
    author: "Elisand Diaspora Desk",
    image: "/images/land.png",
    secondaryImage: "/images/Property%20mortgage.png",
    secondaryCaption: "Proper technical verification and documentation save you from costly surprises later.",
    pullQuote: "A 30-minute engineering check before buying land often saves tens of thousands of cedis in foundation costs.",
    excerpt:
      "Buying a plot in Ghana from the UK, US, Europe, or Canada does not have to be a gamble, as long as you verify the ground, the access, and the paperwork before transferring money.",
    sections: [
      {
        heading: "1. Walk the plot on live video and check the water flow",
        body: [
          "A plot can look flat in a still photograph while sitting in a natural seasonal waterway. Before paying, insist on a live video walk showing the surrounding terrain, neighbouring foundations, and the graded road access.",
          "Low-lying or waterlogged plots can quietly double your foundation budget. Checking drainage and soil buildability before purchase protects your entire build.",
        ],
      },
      {
        heading: "2. Confirm pillars, site plan, and indenture trail",
        body: [
          "Ensure concrete boundary pillars match the coordinates on the certified site plan, and run an official land search before signing off on final payment.",
          "Through Elisand's Real Estate and Diaspora Desk, we inspect plots for buildability, coordinate live video site walks across time zones, and guide buyers cleanly into fencing, borehole drilling, and staged construction.",
        ],
      },
      {
        heading: "3. Secure the plot early once verified",
        body: [
          "Once documentation clears, simple early steps like corner walling, clearing, or drilling a site borehole protect your boundaries and prepare your plot for smooth construction whenever you are ready.",
        ],
      },
    ],
    keyTakeaways: [
      "Inspect drainage and soil buildability before paying for any plot.",
      "Verify physical boundary pillars against the official site plan.",
      "Never transfer lump sums without a written scope and verifiable milestones.",
    ],
  },
  {
    slug: "how-written-variation-orders-protect-your-budget",
    category: "Building Guide",
    title: "Change Is Allowed; Surprises Are Not: How Written Variation Orders Work",
    subtitle: "Why verbal site agreements cause most contractor disputes, and the simple paper rule that ends them.",
    date: "2026",
    readTime: "3 min read",
    author: "Ing. Elisha Donkor · CEO Desk",
    image: "/images/site-supervision.jpg",
    secondaryImage: "/images/architecture-studio.jpg",
    secondaryCaption: "Agreeing on drawings, mix ratios, and variations in writing keeps everyone aligned.",
    pullQuote: "No extra work begins until the cause, the cost, and the timeline effect are agreed in writing.",
    excerpt:
      "Soil conditions, coastal rain, and room layout changes happen on real sites. Here is how written variation orders keep every cedi transparent before extra work begins.",
    sections: [
      {
        heading: "Why verbal 'small changes' blow up budgets",
        body: [
          "Almost every building project evolves once the walls start rising. An owner decides to widen a veranda, move a bathroom door, or add an extra bedroom window. On informal sites, artisans simply say 'no problem' and send a shocking bill weeks later.",
        ],
      },
      {
        heading: "The Elisand Variation Order rule",
        body: [
          "Our rule is simple: no extra work begins until we issue a short written Variation Order stating four things: what changed, why it changed, the exact material and labour cost, and any effect on the completion date.",
          "Only when you approve it in writing does the site team proceed. That single habit protects both the client's budget and our reputation.",
        ],
      },
      {
        heading: "Honest notice on delays too",
        body: [
          "The same transparency applies to schedules. If heavy rain, permit approvals, or material supply affect your timeline, we notify you promptly in writing with the exact reason and revised date.",
        ],
      },
    ],
    keyTakeaways: [
      "Every scope change should state cause, cost, and timeline impact in writing.",
      "Approve variations before work starts, never after the invoice arrives.",
      "Ask for written delay notices whenever weather or supply shifts a schedule.",
    ],
  },
  {
    slug: "why-properly-cured-sandcrete-blocks-save-you-money",
    category: "Materials & Engineering",
    title: "Why Properly Cured Sandcrete Blocks Save You Money on Plaster, Cracks, and Repairs",
    subtitle: "Cheap, rushed blocks are one of the most expensive mistakes on a Ghanaian building site.",
    date: "2026",
    readTime: "4 min read",
    author: "Elisand Materials & Block Yard",
    image: "/images/blocks-materials.jpg",
    secondaryImage: "/images/borehole-compound.jpg",
    secondaryCaption: "Proper water curing and clean site preparation protect your walls for decades.",
    pullQuote: "Saving 1 cedi on a weak block often costs ten times more in broken edges, thick plaster, and wall cracks.",
    excerpt:
      "Saving 1 cedi per block on poorly compacted, uncured blocks often costs ten times more in broken edges, thick plastering mortar, and wall cracks.",
    sections: [
      {
        heading: "What makes a sandcrete block genuinely strong",
        body: [
          "A strong block comes down to three disciplined habits: clean sharp sand free of excess clay, an honest cement-to-sand ratio, firm compaction, and patient water curing for at least 7 to 14 days.",
          "When blocks are rushed onto a truck uncured, their corners crumble during offloading, masons waste extra cement levelling uneven courses, and hairline cracks appear months after painting.",
        ],
      },
      {
        heading: "Why Elisand produces its own blocks in Cape Coast",
        body: [
          "Producing our own 5-inch and 6-inch blocks gives both our construction clients and external builders reliable strength, square edges, and predictable scheduling across Cape Coast and the Central Region.",
        ],
      },
      {
        heading: "Choosing the right block for each wall",
        body: [
          "We recommend heavy-duty 6-inch solid blocks for foundations, retaining walls, and load-bearing external walls, and well-cured 5-inch blocks for internal partitions and upper-floor walls.",
        ],
      },
    ],
    keyTakeaways: [
      "Always ask how long blocks have been water-cured before delivery.",
      "Uniform, square blocks reduce mortar and plastering waste on site.",
      "Use heavy-duty 6-inch solid blocks for foundations and load-bearing walls.",
    ],
  },
];

export const CORPORATE_DOSSIERS = [
  {
    id: "company-profile-2026",
    title: "Elisand Group Company Profile (2026 Edition)",
    format: "Corporate Dossier · 8 Pages",
    summary:
      "Complete overview of Elisand Real Estate Co. Ltd., our Cape Coast roots since 2010, integrated services, staged-building philosophy, track record, and credentials.",
    ctaLabel: "Request PDF Copy",
    href: "/contact?type=company-profile",
  },
  {
    id: "diaspora-pack",
    title: "Building in Ghana from Abroad: Client Starter Pack",
    format: "Diaspora Guide · Sample Progress Report",
    summary:
      "Includes our milestone payment structure, sample dated site progress sheet, and how to schedule a live video walk of a Cape Coast plot.",
    ctaLabel: "Request Diaspora Pack",
    href: "/diaspora",
  },
];

export interface CareerOpening {
  id: string;
  title: string;
  department: "Engineering & Site" | "Design & Internships" | "Sales & Operations";
  location: string;
  type: "Full-Time" | "Internship / NSS" | "Contract / Project";
  summary: string;
  requirements: string[];
}

export const CAREER_BENEFITS = [
  "Practical hands-on engineering, site supervision, and architectural studio mentorship",
  "Clear growth pathways where artisans and interns grow into supervisors and project leads",
  "Respectful, fair dealing and timely compensation for every worker on site",
  "Structured Internship & National Service tracks for CCTU, UCC, and technical graduates",
  "Safe, disciplined site standards with proper equipment and protective gear",
  "Opportunity to build lasting homes, churches, and water systems across the Central Region",
];

export const GROWTH_STORIES = [
  {
    name: "Site Craft to Supervision",
    role: "Artisan → Site Supervisor Track",
    image: "/images/site-supervision.jpg",
    quote:
      "Young tradespeople who show discipline on mix ratios, alignment, and honesty grow into leading full site crews.",
  },
  {
    name: "Studio & CAD Mentorship",
    role: "Student Intern → Design Assistant",
    image: "/images/architecture-studio.jpg",
    quote:
      "Students from CCTU and UCC learn how architectural drawings connect directly to real budgets and site measurements.",
  },
  {
    name: "Property & Client Advisory",
    role: "Sales Associate → Client Advisor",
    image: "/images/Property%20mortgage.png",
    quote:
      "Helping local families and diaspora buyers verify plots, plan mortgages, and walk away with peace of mind.",
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: "site-supervisor",
    title: "Site Engineer / Construction Supervisor",
    department: "Engineering & Site",
    location: "Cape Coast, Central Region",
    type: "Full-Time",
    summary:
      "Supervise daily residential and institutional builds, enforce concrete and blockwork quality, and prepare weekly photo progress reports.",
    requirements: [
      "HND or BSc in Civil Engineering, Building Technology, or Construction Management",
      "Hands-on experience supervising foundations, reinforcement, and finishes in Ghana",
      "Strong integrity, clear written reporting, and ability to read architectural/structural drawings",
    ],
  },
  {
    id: "architectural-intern",
    title: "Architectural Design Intern / National Service",
    department: "Design & Internships",
    location: "Cape Coast Studio (Off CCTU Road)",
    type: "Internship / NSS",
    summary:
      "Work alongside our design and engineering team on residential floor plans, 3D visualisations, and active site visits.",
    requirements: [
      "Current student or recent graduate (CCTU, UCC, KNUST, or related technical institution)",
      "Basic familiarity with AutoCAD, ArchiCAD, Revit, or SketchUp",
      "Eagerness to learn practical, budget-aware design on real sites",
    ],
  },
  {
    id: "property-advisor",
    title: "Real Estate & Client Sales Advisor",
    department: "Sales & Operations",
    location: "Cape Coast / Hybrid Diaspora Desk",
    type: "Full-Time",
    summary:
      "Guide local and diaspora buyers through verified land inspections, completed home viewings, and block/equipment quotes.",
    requirements: [
      "Honest, patient communicator comfortable speaking with local and overseas clients",
      "Experience in Ghanaian real estate, property sales, or client advisory",
      "Well-organized with WhatsApp, video site walks, and written follow-ups",
    ],
  },
  {
    id: "skilled-artisans",
    title: "Skilled Masons, Carpenters, Steel Benders & Plumbers",
    department: "Engineering & Site",
    location: "Cape Coast & Central Region",
    type: "Contract / Project",
    summary:
      "Join Elisand's vetted artisan register for residential homes, church builds, borehole installations, and compound paving.",
    requirements: [
      "Proven craftsmanship and pride in neat, plumb, durable work",
      "Respect for site safety, schedules, and fellow workers",
      "Willingness to mentor younger apprentices on site",
    ],
  },
];

export function getPublicationBySlug(slug: string): PublicationArticle | undefined {
  return PUBLICATIONS.find((p) => p.slug === slug);
}
