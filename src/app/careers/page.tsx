import Image from "next/image";
import { COMPANY } from "@/data/elisand";
import { CAREER_BENEFITS, GROWTH_STORIES } from "@/data/publications";
import { CareersApply } from "@/components/CareersApply";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work with Us — Careers & Internships in Cape Coast",
  description:
    "Join Elisand Real Estate Co. Ltd. in Cape Coast, Ghana. Explore engineering, site supervision, architectural design internships, skilled artisan, and property advisory opportunities.",
};

export default function CareersPage() {
  return (
    <div className="bg-white">
      {/* 1. CLEAN CORPORATE "WORK WITH US" INTRO (Inspired by Reference) */}
      <section className="py-16 lg:py-24 border-b border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-navy-950 tracking-tight">
              Work with Us
            </h1>
            <div className="w-12 h-[3px] bg-crimson-600" />
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
              Elisand provides honest, hands-on career pathways for engineers,
              architectural interns, skilled artisans, and property advisors who share our
              commitment to integrity and craftsmanship. Explore our open roles below or
              reach our Cape Coast office directly at{" "}
              <a
                href={`tel:${COMPANY.phones[0].replace(/\s+/g, "")}`}
                className="text-crimson-600 font-semibold hover:underline"
              >
                {COMPANY.phones[0]}
              </a>{" "}
              /{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="text-crimson-600 font-semibold hover:underline"
              >
                {COMPANY.email}
              </a>
              .
            </p>
          </div>

          {/* 3 Vertical Growth Story Cards + Benefits & Culture Right Column */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {GROWTH_STORIES.map((story) => (
                <div
                  key={story.name}
                  className="relative aspect-[3/4.6] overflow-hidden bg-navy-950 group border border-slate-900/10"
                >
                  <Image
                    src={story.image}
                    alt={story.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle Brand Tag Top-Left */}
                  <div className="absolute top-0 left-3 bg-white px-2 py-2 shadow-sm">
                    <Image
                      src="/images/7.png"
                      alt="Elisand"
                      width={26}
                      height={26}
                      className="object-contain"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/35 to-transparent" />
                  <div className="absolute bottom-5 left-4 right-4 text-white space-y-1.5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-teal-100 font-semibold">
                      Growth Path
                    </p>
                    <p className="font-serif text-lg font-medium leading-snug">
                      {story.name}
                    </p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-crimson-100 font-semibold">
                      {story.role}
                    </p>
                    <p className="text-xs text-white/75 leading-relaxed pt-1">
                      {story.quote}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-6 lg:pt-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
                Benefits and Culture
              </h2>
              <ul className="space-y-4">
                {CAREER_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3.5 text-sm sm:text-base text-slate-700 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-crimson-600 mt-2.5 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CURRENT OPENINGS & INTERNSHIPS */}
      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-3">
              Current Opportunities
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
              Open Roles, Artisans & Student Internships
            </h2>
          </div>

          <CareersApply />
        </div>
      </section>
    </div>
  );
}
