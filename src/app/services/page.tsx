import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES } from "@/data/elisand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What We Do — All Services",
  description:
    "Explore all 8 Elisand services in Cape Coast, Ghana: General Construction, Architectural Design, Block Production, Real Estate, Mortgage Facilitation, Boreholes, Landscaping, and Design Training.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="bg-white">
      {/* Cinematic Photographic Hero */}
      <section className="relative bg-navy-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/architecture-studio.jpg"
            alt="Elisand architectural planning and construction services"
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/50" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Elisand Group of Companies · 8 Integrated Services
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]">
              One firm from bare plot to finished property.
            </h1>
            <div className="w-12 h-[2px] bg-crimson-500" />
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Plans, blocks, construction, land, boreholes, landscaping, and financing
              guidance under one accountable roof in Cape Coast.
            </p>
          </div>
        </div>
      </section>

      {/* Categorized Visual Catalogue */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {SERVICE_CATEGORIES.map((category, catIdx) => {
            const items = SERVICES.filter((s) => s.category === category);
            return (
              <div key={category} className="space-y-8">
                <div className="border-b border-slate-900/15 pb-4 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-semibold tracking-[0.2em] text-crimson-600">
                      0{catIdx + 1}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
                      {category}
                    </h2>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                    {items.length} Services
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface mb-4">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                          {service.userGoal}
                        </p>
                        <h3 className="font-serif text-2xl font-medium text-navy-950 mt-1 group-hover:text-crimson-600 transition-colors">
                          {service.shortTitle}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed line-clamp-2">
                          {service.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-slate-200 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 group-hover:text-crimson-600 transition-colors">
                        <span>{service.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
