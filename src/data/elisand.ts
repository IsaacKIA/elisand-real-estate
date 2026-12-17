export type ServiceCategory =
  | "Plan & Build"
  | "Property & Finance"
  | "Site, Water & People";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  userGoal: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  icon:
    | "building"
    | "compass"
    | "blocks"
    | "home"
    | "landmark"
    | "droplets"
    | "trees"
    | "graduation";
  ctaLabel: string;
  deliverables: string[];
  process: { title: string; detail: string }[];
  whoItsFor: string[];
  faqs: { q: string; a: string }[];
}

export const COMPANY = {
  name: "Elisand Real Estate Co. Ltd.",
  brand: "Elisand Group of Companies",
  tagline: "Building with Integrity. Delivering with Excellence.",
  ceo: "Ing. Elisha Donkor",
  ceoTitle: "Chief Executive Officer",
  since: "2010",
  registered: "2019",
  location: "Cape Coast, Central Region, Ghana",
  address: "Off CCTU Road, adjacent GNAT Regional Office, Cape Coast, Central Region, Ghana",
  phones: ["+233 248 689 107", "+233 507 480 338"],
  whatsappNumber: "233248689107",
  email: "info@elisandgroup.com",
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Plan & Build",
  "Property & Finance",
  "Site, Water & People",
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "general-construction",
    title: "General Construction",
    shortTitle: "General Construction",
    category: "Plan & Build",
    userGoal: "Build or renovate",
    tagline: "Planned around your budget, built in protected stages, and finished properly.",
    summary:
      "Residential homes, churches, commercial buildings, renovations, and daily site supervision with clear milestone pricing.",
    description:
      "Too many buildings in Ghana stall halfway because plans outgrow budgets or contractors lose control on site. We build residential, commercial, and institutional structures in clear, protected stages. Every build is supervised daily, documented with photos, and priced honestly before work starts.",
    image: "/images/site-supervision.jpg",
    icon: "building",
    ctaLabel: "Book a Site Walk",
    deliverables: [
      "Residential family homes, apartments, and multi-unit builds",
      "Churches, schools, offices, and institutional buildings",
      "Foundations, reinforced concrete, and full structural works",
      "Renovations, extensions, and structural repairs",
      "Daily engineering supervision with photo-documented milestones",
      "Written variation orders before any extra work begins",
    ],
    process: [
      {
        title: "Walk the site together",
        detail: "We visit your plot, check soil and access, and listen to your real budget and timeline.",
      },
      {
        title: "Agree on scope and stages",
        detail: "You receive a clear bill of quantities and a staged payment schedule tied to completed work.",
      },
      {
        title: "Build with daily supervision",
        detail: "Our site team checks mix ratios, alignment, and quality every day, and sends regular photo updates.",
      },
      {
        title: "Inspect and hand over",
        detail: "We walk through every room with you, fix snags promptly, and stand behind our workmanship.",
      },
    ],
    whoItsFor: [
      "Families building their first home",
      "Ghanaians abroad who need honest eyes on the ground",
      "Churches and committees building with phased contributions",
      "Businesses and developers who need dependable schedules",
    ],
    faqs: [
      {
        q: "Can I build in stages as my funds come in?",
        a: "Yes. We plan your build in complete, protected stages (foundation, shell, roof, finishes) so a pause between stages never leaves your structure exposed or deteriorating.",
      },
      {
        q: "What happens if material prices move mid-project?",
        a: "We tell you early and in writing. Because we produce blocks and manage materials directly, we help lock in key quantities early and never add surprise costs without a written variation order.",
      },
    ],
  },
  {
    slug: "architectural-design",
    title: "Architectural Design & Planning",
    shortTitle: "Architectural Design",
    category: "Plan & Build",
    userGoal: "Plan your building",
    tagline: "Design to the budget, not just the dream. A plan you cannot finish is not a good plan.",
    summary:
      "Practical building plans, 3D visualisations, interior/exterior layouts, and structural drawing coordination.",
    description:
      "A great drawing looks impressive on paper, but a smart drawing fits your plot, respects Ghana's climate, and matches what you can actually afford to build. Our design team turns your ideas into clear, buildable plans and 3D views before a single block is laid.",
    image: "/images/architecture-studio.jpg",
    icon: "compass",
    ctaLabel: "Discuss Your Building Plan",
    deliverables: [
      "Full architectural working drawings ready for permit submission",
      "Realistic 3D exterior and interior visualisations",
      "Space planning tailored to Ghanaian family living and ventilation",
      "Structural, electrical, and plumbing drawing coordination",
      "Budget-aware design revisions before construction begins",
    ],
    process: [
      {
        title: "Understand your plot and budget",
        detail: "We look at plot dimensions, sun direction, access, and the budget ceiling you want to respect.",
      },
      {
        title: "Floor plan concepts",
        detail: "We refine room layouts with you until the flow, privacy, and room sizes feel right.",
      },
      {
        title: "3D views & final drawings",
        detail: "You see the finished building in 3D before we finalize full construction and structural drawings.",
      },
    ],
    whoItsFor: [
      "Plot owners preparing to build for the first time",
      "Diaspora clients who want to see their home clearly in 3D before committing",
      "Churches and institutions needing functional, code-compliant layouts",
    ],
    faqs: [
      {
        q: "Can you design a house I can expand later?",
        a: "Yes. Many families start with a ground floor and plan for an upper floor later. We engineer the foundation and staircase layout from day one so future expansion is straightforward.",
      },
      {
        q: "Do I have to use Elisand for construction if you design my plans?",
        a: "No. You own your drawings. Of course, when we design and build together, there is zero finger-pointing between the designer and the site team.",
      },
    ],
  },
  {
    slug: "building-materials",
    title: "Building Materials & Block Production",
    shortTitle: "Blocks & Materials",
    category: "Plan & Build",
    userGoal: "Buy quality materials",
    tagline: "Consistent, strong blocks and dependable material supply without market guesswork.",
    summary:
      "In-house concrete block production and reliable construction material supply for Elisand sites and external buyers.",
    description:
      "Weak blocks crack walls and waste cement; unreliable deliveries stall entire work crews. Producing our own blocks and managing material supply gives both our clients and external builders tighter control over strength, cost, and availability.",
    image: "/images/blocks-materials.jpg",
    icon: "blocks",
    ctaLabel: "Request a Materials Quote",
    deliverables: [
      "Uniform, properly cured solid and hollow sandcrete blocks",
      "Bulk supply for residential builds, estates, and institutional sites",
      "Consistent mix ratios and proper curing with no brittle shortcuts",
      "Coordinated site delivery in Cape Coast and the Central Region",
      "Core construction material sourcing to reduce site downtime",
    ],
    process: [
      {
        title: "Send your quantities or drawing",
        detail: "Tell us your block size and count, or share your plan and we will help estimate what you need.",
      },
      {
        title: "Clear quote and schedule",
        detail: "You get transparent pricing and a confirmed production and delivery timeline.",
      },
      {
        title: "Cured and delivered to site",
        detail: "Blocks are properly cured for strength and delivered neatly to your site when your masons need them.",
      },
    ],
    whoItsFor: [
      "Homebuilders who want strong, properly cured blocks",
      "Contractors and developers needing dependable bulk supply",
      "Elisand construction clients benefiting from integrated pricing",
    ],
    faqs: [
      {
        q: "Can I buy blocks even if Elisand is not my contractor?",
        a: "Yes. We supply blocks and construction materials directly to individual builders, institutions, and other developers.",
      },
      {
        q: "How do you make sure blocks are strong?",
        a: "Strength comes down to the right sand-to-cement ratio, proper compaction, and patient water curing. We never rush uncured blocks onto a truck.",
      },
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate Development & Sales",
    shortTitle: "Real Estate & Sales",
    category: "Property & Finance",
    userGoal: "Buy or develop property",
    tagline: "Honest land acquisition, brokerage, and well-planned property development.",
    summary:
      "Land and property sales, brokerage, acquisition support, and development guidance in Cape Coast and beyond.",
    description:
      "Buying land or property in Ghana should not feel like a gamble. We guide buyers, families, and investors through land acquisition, property brokerage, and development, focusing on verified ownership, practical locations, and long-term value.",
    image: "/images/Buy%20your%20house%20now.png",
    icon: "home",
    ctaLabel: "Explore Property Options",
    deliverables: [
      "Land sales and vetted acquisition support",
      "Residential and commercial property brokerage",
      "Site evaluation before you commit your money",
      "End-to-end development support from bare land to finished homes",
      "Guidance for diaspora buyers purchasing remotely",
    ],
    process: [
      {
        title: "Clarify your goal and budget",
        detail: "Whether you want a residential plot, a finished home, or an investment property, we narrow down realistic options.",
      },
      {
        title: "Inspect and verify",
        detail: "We walk the site with you (or via live video for diaspora clients) and support thorough due diligence.",
      },
      {
        title: "Close and plan next steps",
        detail: "Once secured, we can immediately help you design, fence, drill water, or build on the property.",
      },
    ],
    whoItsFor: [
      "Families searching for a safe plot to build on",
      "Diaspora Ghanaians looking for trustworthy acquisition support",
      "Investors and developers exploring Cape Coast and Central Region growth",
    ],
    faqs: [
      {
        q: "Can you inspect a plot I already found before I pay for it?",
        a: "Yes. We can visit the site to check access, drainage, topography, and buildability so you avoid hidden foundation costs later.",
      },
    ],
  },
  {
    slug: "mortgage-facilitation",
    title: "Mortgage Facilitation",
    shortTitle: "Mortgage Facilitation",
    category: "Property & Finance",
    userGoal: "Finance a purchase",
    tagline: "Practical help with housing finance and preparing bank-ready mortgage applications.",
    summary:
      "Guidance on mortgage readiness, documentation, and preparing applications with lending institutions.",
    description:
      "Housing finance in Ghana can be complicated and intimidating. Many salaried workers and diaspora buyers do not know what banks require or how to structure their paperwork. We walk alongside you to organize your documentation, align your property paperwork, and prepare clear applications for partner lenders.",
    image: "/images/Property%20mortgage.png",
    icon: "landmark",
    ctaLabel: "Start a Finance Conversation",
    deliverables: [
      "Plain-English walkthrough of how mortgage applications work in Ghana",
      "Document checklist and application preparation support",
      "Alignment of property drawings, bills of quantities, and valuation requirements",
      "Realistic budget planning so repayments stay comfortable",
    ],
    process: [
      {
        title: "Honest readiness check",
        detail: "We discuss your income profile, deposit readiness, and property goal without false promises.",
      },
      {
        title: "Organize the file",
        detail: "We help you pull together the property, cost, and supporting documents lenders expect to see.",
      },
      {
        title: "Submit and follow through",
        detail: "We coordinate the technical property side while you progress your application with the lender.",
      },
    ],
    whoItsFor: [
      "Salaried professionals exploring home ownership",
      "Diaspora earners looking at structured property financing",
      "Buyers who need their building plans and BoQs formatted for bank review",
    ],
    faqs: [
      {
        q: "Does Elisand lend money directly?",
        a: "No, we are not a bank. We facilitate the process by helping you prepare bank-ready technical documents and guiding your application with lending institutions.",
      },
    ],
  },
  {
    slug: "borehole-drilling",
    title: "Borehole Drilling & Water Solutions",
    shortTitle: "Borehole & Water",
    category: "Site, Water & People",
    userGoal: "Get safe water",
    tagline: "A finished building without clean water is not finished.",
    summary:
      "Hydrogeological site surveys, manual and mechanised borehole drilling, overhead tanks, and water treatment.",
    description:
      "Reliable water is essential both during construction and once a family or congregation moves in. We handle the full water process, from surveying your plot for the best water point to drilling, mechanising, elevated tank installation, and water treatment.",
    image: "/images/borehole-compound.jpg",
    icon: "droplets",
    ctaLabel: "Book a Water Survey",
    deliverables: [
      "Geophysical / hydrogeological site surveys before drilling",
      "Manual and mechanised borehole drilling",
      "Submersible pump installation and control panels",
      "Elevated poly-tank stands and household plumbing connection",
      "Water quality testing and filtration/treatment setups",
    ],
    process: [
      {
        title: "Site water survey",
        detail: "We survey the ground first to identify the strongest, cleanest water point on your plot.",
      },
      {
        title: "Drilling & casing",
        detail: "Our team drills, installs durable casing, and flushes the borehole until the water runs clear.",
      },
      {
        title: "Mechanisation & treatment",
        detail: "We fit the pump, tank stand, and any filtration needed so clean water flows right to your taps.",
      },
    ],
    whoItsFor: [
      "Homeowners tired of water shortages or expensive tankers",
      "Builders who want reliable water on site before mixing concrete",
      "Churches, schools, and rural or peri-urban communities",
    ],
    faqs: [
      {
        q: "Should I drill my borehole before or after building?",
        a: "Doing it early is often smartest. It gives your construction crew clean water for mixing concrete and curing blocks, saving money on water tankers.",
      },
    ],
  },
  {
    slug: "landscaping",
    title: "Landscaping & Outdoor Works",
    shortTitle: "Landscaping",
    category: "Site, Water & People",
    userGoal: "Improve your grounds",
    tagline: "Turning the dust and mud around a new building into a welcoming, lasting compound.",
    summary:
      "Compound layout design, interlocking pavers, drainage, gardens, lawns, and outdoor finishing.",
    description:
      "A good compound does more than look neat. It channels rainwater away from your foundation, keeps dust out of your rooms, and gives your family or congregation a welcoming outdoor space. We design and build practical, low-maintenance grounds suited to Ghana's coastal and tropical climate.",
    image: "/images/borehole-compound.jpg",
    icon: "trees",
    ctaLabel: "Plan Your Compound",
    deliverables: [
      "Compound grading and surface rainwater drainage",
      "Interlocking pavement blocks, driveways, and walkways",
      "Lawn establishment, tropical plants, and garden beds",
      "Boundary wall finishing, kerbs, and outdoor seating areas",
    ],
    process: [
      {
        title: "Check levels and drainage",
        detail: "We make sure rainwater flows safely away from your walls before any paving or planting starts.",
      },
      {
        title: "Hardscape & paving",
        detail: "Driveways, walkways, and kerbs are compacted properly so pavers stay level for years.",
      },
      {
        title: "Softscape & greenery",
        detail: "We finish with hardy local grass, palms, and plants that thrive without excessive upkeep.",
      },
    ],
    whoItsFor: [
      "New homeowners ready to finish their compound",
      "Churches and offices upgrading parking and entryways",
      "Property owners renovating older grounds",
    ],
    faqs: [
      {
        q: "Can you fix flooding or pooling water in my existing compound?",
        a: "Yes. Proper grading and discreet drainage channels are always the first step in our outdoor works.",
      },
    ],
  },
  {
    slug: "architectural-training",
    title: "Architectural Design Training",
    shortTitle: "Design Training",
    category: "Site, Water & People",
    userGoal: "Learn practical drafting",
    tagline: "Practical drawing experience for students and interns, built on real sites instead of classrooms alone.",
    summary:
      "Hands-on architectural drafting, 3D modelling, and site-aware design mentorship for young Ghanaians.",
    description:
      "A building site and a design studio are places where young Ghanaians learn a real craft. We take that responsibility seriously. Our architectural design training gives students and interns practical drawing experience connected to actual construction standards in Ghana.",
    image: "/images/architecture-studio.jpg",
    icon: "graduation",
    ctaLabel: "Inquire About Training",
    deliverables: [
      "Practical architectural drawing and floor plan drafting",
      "3D visualisation workflows for residential and community buildings",
      "Understanding how drawings translate to real site measurements",
      "Mentorship from practicing engineers and designers in Cape Coast",
    ],
    process: [
      {
        title: "Register your interest",
        detail: "Tell us your current level (student, graduate, or intern) and what skills you want to build.",
      },
      {
        title: "Hands-on studio practice",
        detail: "Work on realistic briefs rather than purely theoretical exercises.",
      },
      {
        title: "Site exposure",
        detail: "See how lines on paper become concrete, blocks, and roofs on active builds.",
      },
    ],
    whoItsFor: [
      "Technical university and polytechnic students (including CCTU & UCC)",
      "Architectural and engineering interns seeking practical exposure",
      "Young creatives entering Ghana's building design sector",
    ],
    faqs: [
      {
        q: "Where does the training take place?",
        a: "Training is hosted from our Cape Coast base off CCTU Road, making it easy for students and interns in the Central Region to attend.",
      },
    ],
  },
];

export const STAGED_BUILDING = [
  {
    step: "01",
    name: "Foundation",
    title: "Solid ground, properly cured",
    budgetShare: "Stage 1",
    protection: "Damp-proofed, backfilled, and sealed against erosion",
    summary:
      "We verify soil conditions, set out accurately, cast reinforced footings, and bring the substructure cleanly to floor slab level.",
    whatYouGet: [
      "Verified site setting-out & soil check",
      "Reinforced concrete footings & blockwork",
      "Oversite concrete slab sealed and level",
      "Full photo & measurement sign-off before Stage 2",
    ],
  },
  {
    step: "02",
    name: "Shell",
    title: "Straight walls, strong columns",
    budgetShare: "Stage 2",
    protection: "Capped lintels and beams protected from rain damage",
    summary:
      "Using properly cured sandcrete blocks, we raise the superstructure, cast columns and ring beams, and prepare clean openings.",
    whatYouGet: [
      "High-strength, uniformly cured blocks",
      "Plumb walls with reinforced columns & lintels",
      "Protected concrete ring beam ready for roofing",
      "Stage inspection report for local or diaspora owners",
    ],
  },
  {
    step: "03",
    name: "Roof",
    title: "Weathertight and secure",
    budgetShare: "Stage 3",
    protection: "Fully covered structure, safe to pause if needed",
    summary:
      "Once the roof is on, your investment is sheltered from sun and coastal rain. You can pause safely here while planning finishes.",
    whatYouGet: [
      "Treated timber or steel roof trusses",
      "Quality roofing sheets & leak-free flashing",
      "Fascia, rainwater channels, and secured openings",
      "A dry, protected building ready for interior works",
    ],
  },
  {
    step: "04",
    name: "Finishes & Grounds",
    title: "Water, power, and keys in hand",
    budgetShare: "Stage 4",
    protection: "Snag-checked and backed by our defects period",
    summary:
      "Plumbing, electrical, plastering, tiling, painting, borehole water, and compound landscaping, finished cleanly to handover.",
    whatYouGet: [
      "First & second fix electrical and plumbing",
      "Plastering, ceilings, tiling, doors & painting",
      "Borehole water system & landscaped compound",
      "Joint walkthrough inspection and key handover",
    ],
  },
];

export const CLIENT_PROFILES = [
  {
    id: "families",
    label: "Families & First-Time Builders",
    image: "/images/New%20House%20for%20family.png",
    headline: "You have a plot, a budget, and a lot of questions.",
    body: "You don’t need to speak construction jargon to build a solid home. We sit with you, design to what you can realistically afford, and break the build into clear, protected stages you can fund comfortably.",
    highlights: [
      "Budget-first architectural design",
      "Staged building so your home never stalls exposed",
      "Plain-English explanations at every step",
    ],
    cta: "Plan Your Family Home",
    href: "/how-we-work",
  },
  {
    id: "diaspora",
    label: "Diaspora Owners",
    image: "/images/Family%20Housing%20need.png",
    headline: "Building from abroad shouldn’t require blind faith.",
    body: "Whether you are in the UK, US, Europe, or Canada, you need an accountable firm, not a relative juggling artisans on your behalf. We send regular photo and written progress reports and tie every payment strictly to completed stages.",
    highlights: [
      "Scheduled written & photo progress reports",
      "Milestone-based payments tied to verified work",
      "Live video site walks across time zones",
    ],
    cta: "Visit Our Diaspora Desk",
    href: "/diaspora",
  },
  {
    id: "churches",
    label: "Churches & Communities",
    image: "/images/church-project.jpg",
    headline: "Built for congregations, documented for committees.",
    body: "We understand how church and community projects are funded through phased contributions and careful stewardship. We plan around committee approvals and keep clean financial and site records every elder or member can follow.",
    highlights: [
      "Phased schedules aligned to contribution cycles",
      "Clear bills of quantities for committee review",
      "Written variation orders with zero hidden costs",
    ],
    cta: "Discuss a Church or Community Build",
    href: "/contact?type=church",
  },
  {
    id: "institutions",
    label: "Institutions & Businesses",
    image: "/images/City%20view.png",
    headline: "Structured programmes, formal reporting, dependable delivery.",
    body: "Schools, offices, and commercial clients need predictability. We provide formal bills of quantities, structured work programmes, written delay notices, and verifiable corporate credentials.",
    highlights: [
      "Structured project schedules & BoQs",
      "Full corporate documentation available on request",
      "Dedicated engineering supervision",
    ],
    cta: "Request Credentials & Proposal",
    href: "/about#credentials",
  },
  {
    id: "developers",
    label: "Developers & Investors",
    image: "/images/Buy%20your%20house%20now.png",
    headline: "One partner for design, blocks, construction, and grounds.",
    body: "Coordinate less and protect your margins. Because Elisand handles architectural design, in-house block production, construction, water systems, and landscaping, you get tighter cost control and smoother handovers.",
    highlights: [
      "In-house block & material supply advantage",
      "Integrated design-to-handover execution",
      "Consistent quality across multi-unit builds",
    ],
    cta: "Partner with Elisand",
    href: "/contact?type=developer",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Listen and visit",
    detail:
      "We meet you, walk the site together, and understand your needs, your real budget, and your timeline.",
  },
  {
    number: "02",
    title: "Plan and design",
    detail:
      "Drawings, specifications, and a clear list of key decisions are agreed in writing before work begins.",
  },
  {
    number: "03",
    title: "Price clearly",
    detail:
      "You receive a straightforward bill of quantities and a payment schedule linked directly to completed milestones.",
  },
  {
    number: "04",
    title: "Build and supervise",
    detail:
      "Work is supervised daily, inspected at every stage, and documented clearly with photographs.",
  },
  {
    number: "05",
    title: "Communicate honestly",
    detail:
      "You get regular progress updates. If weather, approvals, or supply cause a delay, we tell you promptly and in writing.",
  },
  {
    number: "06",
    title: "Hand over and stand behind it",
    detail:
      "We inspect the finished building with you, fix snags promptly, and remain responsible for defects during our agreed period.",
  },
];

export const COMMITMENTS = [
  "A written scope and clear price before any work starts.",
  "Payments tied strictly to completed, verified stages.",
  "No extra cost without a written variation order explaining cause and price.",
  "Prompt written notice of any delay and its exact cause.",
  "Regular progress reports with dated site photographs.",
  "Prompt correction of defects within the agreed defects period.",
  "Respectful, fair dealing with our workers, suppliers, and neighbours.",
];

export interface ProjectItem {
  id: string;
  title: string;
  type: "Church & Institutional" | "Residential" | "Water & Grounds" | "Materials Supply";
  location: string;
  client: string;
  year: string;
  status: "Ongoing" | "Completed";
  image: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "cop-great-faith",
    title: "C.O.P Great Faith Assembly",
    type: "Church & Institutional",
    location: "Abura, Cape Coast",
    client: "Church of Pentecost, Great Faith Assembly",
    year: "2025",
    status: "Ongoing",
    image: "/images/church-project.jpg",
    summary:
      "A major church auditorium build in Abura, Cape Coast, planned around committee approvals, phased congregation funding, and transparent milestone reporting.",
    highlights: [
      "Phased structural execution aligned to committee milestones",
      "Full engineering supervision and clear site records",
      "Quality blockwork and reinforced concrete framing",
    ],
    featured: true,
  },
  {
    id: "cape-coast-family-residence",
    title: "4-Bedroom Staged Family Home",
    type: "Residential",
    location: "Cape Coast, Central Region",
    client: "Private Family Client",
    year: "2024",
    status: "Completed",
    image: "/images/hero-home.jpg",
    summary:
      "Designed to budget and delivered across four protected stages, from foundation and blockwork through roofing, interior finishes, and paved compound.",
    highlights: [
      "Complete architectural design + full construction delivery",
      "Built using Elisand-supplied cured sandcrete blocks",
      "Delivered with mechanised borehole and landscaped grounds",
    ],
    featured: true,
  },
  {
    id: "diaspora-supervised-build",
    title: "Diaspora Residence & Supervision",
    type: "Residential",
    location: "Elmina Corridor, Central Region",
    client: "Diaspora Homeowner (UK)",
    year: "2024",
    status: "Completed",
    image: "/images/site-supervision.jpg",
    summary:
      "Managed end-to-end for an overseas owner with bi-weekly photo reports, video walkthroughs, and milestone-linked disbursements.",
    highlights: [
      "Zero unapproved cost overruns via written variation orders",
      "Regular dated photo & video progress reports",
      "Clean handover with snag checklist completed",
    ],
    featured: true,
  },
  {
    id: "borehole-grounds-package",
    title: "Mechanised Borehole & Compound Works",
    type: "Water & Grounds",
    location: "UCC / CCTU Environs, Cape Coast",
    client: "Residential Property Owner",
    year: "2025",
    status: "Completed",
    image: "/images/borehole-compound.jpg",
    summary:
      "Hydrogeological survey, mechanised borehole with elevated poly-tank tower, surface drainage, interlocking driveway pavers, and lawn establishment.",
    highlights: [
      "Surveyed, drilled, and mechanised to household taps",
      "Engineered compound drainage to prevent rainwater pooling",
      "Durable interlocking stone pavers & tropical greenery",
    ],
  },
];

export const CREDENTIALS = [
  "Certificate of Incorporation & Business Registration (Registered 2019)",
  "Tax Identification Number (TIN) & Tax Clearance Certificate",
  "SSNIT Employer Registration",
  "Contractor Classification & Relevant Operating Licences",
  "Professional Engineering Registration of the CEO (Ing. Elisha Donkor)",
  "Insurance Cover Documentation",
  "Bank Reference",
  "Verifiable Client References",
];

export const HOME_FAQS = [
  {
    q: "How can Ghanaians in the diaspora build a house in Cape Coast or Ghana safely?",
    a: "With Elisand, diaspora clients in the UK, US, Europe, and Canada never have to send money blindly. We start with a written scope and Bill of Quantities, divide construction into four protected stages, tie every payment strictly to verified milestones, send dated photo and written progress reports, and offer live WhatsApp or Zoom video site walks.",
  },
  {
    q: "Can I build my house in stages as my funds come in?",
    a: "Yes. Most Ghanaian families build over time, and Elisand plans specifically for that reality. We structure projects into four complete, protected stages (Foundation, Shell, Roof, and Finishes) so pausing between stages never leaves your walls or concrete exposed to rain and deterioration.",
  },
  {
    q: "Does Elisand sell verified land, concrete blocks, and construction equipment in Cape Coast?",
    a: "Yes. Through the Elisand Sales Shop, you can book an in-person or live video inspection for vetted residential and commercial plots or completed homes in Cape Coast and the Central Region. You can also order properly cured 5-inch and 6-inch sandcrete blocks, borehole mechanisation kits, and hire or buy construction equipment like concrete mixers, steel scaffolding, and plate compactors.",
  },
  {
    q: "How do you prevent surprise extra costs when building material prices change?",
    a: "First, producing our own sandcrete blocks and managing materials directly gives us tighter control over price and availability. Second, we operate a strict written variation order rule: no extra work begins and no extra cedi is charged until we explain the exact cause and cost in writing and you approve it.",
  },
  {
    q: "Who leads Elisand Real Estate Co. Ltd. and where is your office located?",
    a: "Elisand Real Estate Co. Ltd. (Elisand Group of Companies) has operated since 2010 and was registered in 2019. It is led by CEO Ing. Elisha Donkor from our Cape Coast office off CCTU Road, adjacent to the GNAT Regional Office in the Central Region of Ghana.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
