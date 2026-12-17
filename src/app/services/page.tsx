import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, SERVICE_CATEGORIES } from "@/data/elisand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore all 8 Elisand services in Cape Coast, Ghana: General Construction, Architectural Design, Block Production, Real Estate, Mortgage Facilitation, Boreholes, Landscaping, and Design Training.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="bg-white">
      {/* Editorial Header */}
      <section className="bg-surface border-b border-slate-900/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-4">
              Elisand Group of Companies · All Services
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-navy-950 tracking-tight leading-[1.06]">
              One accountable firm from bare plot to finished property.
            </h1>
            <p className="text-slate-600 mt-5 text-base sm:text-lg leading-relaxed max-w-2xl">
              We added each service one by one because clients kept asking for the things
              that surround a building—the plans, the blocks, the water, the land, and the
              financing conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Categorized Editorial Catalogue */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {SERVICE_CATEGORIES.map((category, catIdx) => {
            const items = SERVICES.filter((s) => s.category === category);
            return (
              <div key={category} className="space-y-10">
                <div className="border-b border-slate-900/15 pb-4 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-semibold tracking-[0.2em] text-crimson-600">
                      0{catIdx + 1}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
                      {category}
                    </h2>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400 font-semibold">
                    {items.length} Services
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {items.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface mb-5">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                          If you want to: {service.userGoal}
                        </p>
                        <h3 className="font-serif text-2xl font-medium text-navy-950 mt-1.5 group-hover:text-crimson-600 transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                          {service.summary}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 group-hover:text-crimson-600 transition-colors">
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
