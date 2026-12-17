import Image from "next/image";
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

      {/* Cinematic Full-Bleed Photographic Header */}
      <section className="relative bg-navy-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/land.png"
            alt="Surveyed Cape Coast land parcels"
            fill
            priority
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Elisand Sales & Supply Desk
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.06]">
              Verified land, modern homes, cured blocks & site equipment.
            </h1>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl">
              Book an in-person or live video inspection for land and properties. For
              blocks, borehole kits, and equipment sales or daily hire, build an instant
              quote in your basket.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            <div className="flex items-center gap-3 p-4 bg-white/[0.07] backdrop-blur-xs border border-white/15">
              <ShieldCheck className="w-5 h-5 text-teal-100 shrink-0" />
              <span className="text-xs sm:text-sm text-white/90">
                Vetted plots with clear site inspection
              </span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white/[0.07] backdrop-blur-xs border border-white/15">
              <Globe className="w-5 h-5 text-teal-100 shrink-0" />
              <span className="text-xs sm:text-sm text-white/90">
                Live GH₵ / USD / GBP price switcher
              </span>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white/[0.07] backdrop-blur-xs border border-white/15">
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ShopMarketplace />
        </div>
      </section>
    </div>
  );
}
