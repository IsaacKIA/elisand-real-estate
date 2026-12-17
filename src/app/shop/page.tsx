import { ShieldCheck, Globe, Truck } from "lucide-react";
import { ShopMarketplace } from "@/components/ShopMarketplace";
import { ShopCatalogJsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sales Shop — Land, Properties, Blocks & Equipment",
  description:
    "Browse verified Cape Coast land plots, modern homes, cured sandcrete blocks, and construction equipment for sale or hire from Elisand Group of Companies.",
};

export default function ShopPage() {
  return (
    <div className="bg-surface min-h-screen">
      <ShopCatalogJsonLd />
      {/* Editorial Header */}
      <section className="bg-navy-950 text-white bg-arch-grid-dark py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-teal-100 font-semibold">
              Elisand Sales & Supply Desk
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
              Verified land, modern homes, cured blocks & site equipment.
            </h1>
            <p className="text-white/75 text-base sm:text-lg leading-relaxed">
              Book an in-person or live video inspection for land and properties—or add
              blocks, borehole kits, and equipment (for sale or daily hire) straight to
              your Quote Basket.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.06] border border-white/10">
              <ShieldCheck className="w-5 h-5 text-teal-100 shrink-0" />
              <span className="text-xs sm:text-sm text-white/90">
                Vetted plots with clear site inspection
              </span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.06] border border-white/10">
              <Globe className="w-5 h-5 text-teal-100 shrink-0" />
              <span className="text-xs sm:text-sm text-white/90">
                Live GH₵ / USD / GBP price switcher
              </span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.06] border border-white/10">
              <Truck className="w-5 h-5 text-teal-100 shrink-0" />
              <span className="text-xs sm:text-sm text-white/90">
                Central Region delivery & equipment hire
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Marketplace */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ShopMarketplace />
        </div>
      </section>
    </div>
  );
}
