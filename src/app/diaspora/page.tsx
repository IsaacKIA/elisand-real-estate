import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/elisand";
import { DiasporaReportPreview } from "@/components/DiasporaReportPreview";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Building from Abroad (Diaspora Desk)",
  description:
    "Build your home or property in Ghana from the UK, US, Europe, or Canada with milestone-based payments, dated photo reports, and video site walks.",
};

const JOURNEY_CARDS = [
  {
    step: "01 · Verify & Plan",
    title: "Live video site walk",
    caption: "Inspect plots in Cape Coast on camera before you commit.",
    image: "/images/land.png",
  },
  {
    step: "02 · Fund by Stage",
    title: "Milestone payments",
    caption: "Every tranche is tied to a signed-off, photographed stage.",
    image: "/images/Property%20mortgage.png",
  },
  {
    step: "03 · Handover",
    title: "Keys with peace of mind",
    caption: "Snag-checked and ready for you or your family to move in.",
    image: "/images/Own%20a%20property%20now.png",
  },
];

const PROTECTIONS = [
  {
    num: "01",
    title: "Payments tied to completed stages",
    detail:
      "You never send lump sums into a black hole. Each payment is linked to a defined, inspectable milestone in your written schedule.",
  },
  {
    num: "02",
    title: "Dated photo & written updates",
    detail:
      "See foundation trenches, steel reinforcement, cured blocks, and roof trusses clearly, with honest notes on progress and next decisions.",
  },
  {
    num: "03",
    title: "Written variation orders only",
    detail:
      "If you adjust a room layout or soil conditions require extra work, we send the cause and cost in writing before spending an extra cedi.",
  },
  {
    num: "04",
    title: "Live video walks on your schedule",
    detail:
      "Walk the plot or inspect rooms live on WhatsApp Video or Zoom across UK, US, or European time zones, or send your local representative anytime.",
  },
];

export default function DiasporaPage() {
  return (
    <div className="bg-white">
      {/* 1. CINEMATIC PHOTOGRAPHIC HERO */}
      <section className="relative bg-navy-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-home.jpg"
            alt="Completed modern family home in Cape Coast, Ghana"
            fill
            priority
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/92 to-navy-950/65" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Diaspora Desk · UK, US, Europe & Canada
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight leading-[1.06]">
              Build in Ghana from abroad without losing sleep.
            </h1>
            <div className="w-12 h-[2px] bg-crimson-500" />
            <p className="text-white/80 text-base sm:text-lg leading-relaxed">
              Replace informal favours with written scopes, staged payments, dated site
              photographs, and live video walks across time zones.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-3">
              <Link
                href="/contact?location=abroad"
                className="inline-flex items-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] bg-crimson-600 hover:bg-crimson-700 text-white transition-colors"
              >
                Book a Video Call
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Elisand Diaspora Desk, I am building in Ghana from abroad and would like to speak with your team."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] border border-white/25 hover:border-white hover:bg-white/10 text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-teal-100" />
                WhatsApp Desk
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 text-slate-900">
            <DiasporaReportPreview />
          </div>
        </div>
      </section>

      {/* 2. VISUAL 3-STEP DIASPORA JOURNEY */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-2">
                How It Works From Abroad
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
                Three clear steps from overseas to keys in hand
              </h2>
            </div>
            <Link
              href="/publications/diaspora-buyers-checklist-before-paying-for-land-in-cape-coast"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600 inline-flex items-center gap-2 shrink-0"
            >
              Read our Diaspora Land Checklist
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNEY_CARDS.map((card) => (
              <div
                key={card.step}
                className="relative aspect-[4/4.3] overflow-hidden bg-navy-950 group"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                <div className="absolute bottom-6 left-5 right-5 text-white space-y-1.5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-teal-100 font-semibold">
                    {card.step}
                  </p>
                  <h3 className="font-serif text-2xl font-medium">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {card.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FOUR PROTECTIONS */}
      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-2">
              Your Safeguards
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
              Four rules that keep your build safe from afar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-slate-900/15">
            {PROTECTIONS.map((item) => (
              <div
                key={item.num}
                className="py-7 md:pr-10 border-b border-slate-900/10"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-crimson-600">
                  {item.num}
                </span>
                <h3 className="font-serif text-2xl font-medium text-navy-950 mt-2.5">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
