import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { COMPANY } from "@/data/elisand";
import { CareersApply } from "@/components/CareersApply";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work with Us — Careers & Internships in Cape Coast",
  description:
    "Join Elisand Real Estate Co. Ltd. in Cape Coast, Ghana. Explore engineering, site supervision, architectural design internships, skilled artisan, and property advisory opportunities.",
};

const VISUAL_PATHS = [
  {
    name: "Site Supervision",
    role: "Artisan to Project Lead",
    image: "/images/site-supervision.jpg",
  },
  {
    name: "Design Studio",
    role: "Intern to Draughtsperson",
    image: "/images/architecture-studio.jpg",
  },
  {
    name: "Client Advisory",
    role: "Sales to Property Advisor",
    image: "/images/Property%20mortgage.png",
  },
];

const SHORT_BENEFITS = [
  "Hands-on site & studio mentorship",
  "Clear growth from intern to lead",
  "Fair, timely compensation",
  "CCTU & UCC internship pathways",
  "Safe, equipped working sites",
  "Meaningful builds across Ghana",
];

export default function CareersPage() {
  return (
    <div className="bg-white">
      {/* 1. CINEMATIC PHOTOGRAPHIC HERO (Visual-First, Crisp Copy) */}
      <section className="relative bg-navy-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/site-supervision.jpg"
            alt="Elisand engineering team on site in Cape Coast"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Careers & Internships · Cape Coast
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]">
              Work with Us.
            </h1>
            <div className="w-12 h-[2px] bg-crimson-500" />
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              A building site is also a place where young Ghanaians master a craft. Join
              engineers, designers, artisans, and advisors who take pride in finishing
              well.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#openings"
                className="px-7 py-4 bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
              >
                See Open Roles
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-white/85 hover:text-white underline underline-offset-4"
              >
                Or send CV to {COMPANY.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GROWTH STORIES + CONCISE BENEFITS (Clean Reference Layout) */}
      <section className="py-16 lg:py-24 border-b border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* 3 Tall Portrait Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {VISUAL_PATHS.map((story) => (
              <div
                key={story.name}
                className="relative aspect-[3/4.2] overflow-hidden bg-navy-950 group"
              >
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-0 left-3 bg-white px-2 py-2 shadow-sm">
                  <Image
                    src="/images/7.png"
                    alt="Elisand"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-transparent" />
                <div className="absolute bottom-5 left-4 right-4 text-white">
                  <p className="font-serif text-xl font-medium">{story.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-teal-100 font-semibold mt-1">
                    {story.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Crisp Scannable Benefits */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-2">
                Why Elisand
              </p>
              <h2 className="font-serif text-3xl font-medium text-navy-950">
                Culture & Benefits
              </h2>
            </div>
            <ul className="border-t border-slate-900/15 divide-y divide-slate-900/10">
              {SHORT_BENEFITS.map((item) => (
                <li
                  key={item}
                  className="py-3.5 text-sm font-medium text-slate-800 flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 bg-crimson-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. OPEN ROLES (Clean Scannable Rows -> Click to View & Apply) */}
      <section id="openings" className="scroll-mt-24 py-16 lg:py-24 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-2">
              Open Roles & Internships
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
              Select a role to view details & apply
            </h2>
          </div>

          <CareersApply />
        </div>
      </section>
    </div>
  );
}
