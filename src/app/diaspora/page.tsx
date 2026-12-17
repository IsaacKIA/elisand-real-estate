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

const PROTECTIONS = [
  {
    num: "01",
    title: "Payments tied to completed stages",
    detail:
      "You never send lump sums into a black hole. Each tranche is linked to a defined, inspectable milestone in your written schedule.",
  },
  {
    num: "02",
    title: "Regular dated photo & written updates",
    detail:
      "See foundation trenches, reinforcement bars, cured blocks, and roof trusses clearly—with honest notes on progress and next decisions.",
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
      "Walk the plot or inspect rooms live on WhatsApp Video or Zoom across UK, US, or European time zones—or welcome your local representative anytime.",
  },
];

export default function DiasporaPage() {
  return (
    <div className="bg-white">
      {/* Editorial Dark Hero */}
      <section className="bg-navy-950 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Diaspora Desk · UK, US, Europe & Canada
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight leading-[1.06]">
              Build in Ghana from abroad without losing sleep or trusting rumours.
            </h1>
            <p className="text-white/75 text-base sm:text-lg leading-relaxed">
              Every Ghanaian abroad has heard a painful story about money sent home with
              nothing to show on the plot. Elisand replaces informal favours with written
              scopes, staged payments, and honest photo reporting.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-3">
              <Link
                href="/contact?location=abroad"
                className="inline-flex items-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] bg-crimson-600 hover:bg-crimson-700 text-white transition-colors"
              >
                Schedule a Video Consultation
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
                WhatsApp Diaspora Desk
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 text-slate-900">
            <DiasporaReportPreview />
          </div>
        </div>
      </section>

      {/* 4 Editorial Protections */}
      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-3">
              How We Protect Diaspora Clients
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
              Four rules that keep your build safe from afar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-slate-900/15">
            {PROTECTIONS.map((item) => (
              <div
                key={item.num}
                className="py-8 md:pr-10 border-b border-slate-900/10"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-crimson-600">
                  {item.num}
                </span>
                <h3 className="font-serif text-2xl font-medium text-navy-950 mt-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Warm Human Handover Strip */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
              <Image
                src="/images/Family%20Housing%20need.png"
                alt="Diaspora couple planning their family home in Ghana"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
              <Image
                src="/images/Property%20mortgage.png"
                alt="Elisand mortgage and finance facilitation advisor"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
              <Image
                src="/images/Own%20a%20property%20now.png"
                alt="Homeowners celebrating on handover day"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
