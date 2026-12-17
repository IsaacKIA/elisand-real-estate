import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PROCESS_STEPS, COMMITMENTS } from "@/data/elisand";
import { StagedBuildingExplorer } from "@/components/StagedBuildingExplorer";
import { BuildPlanner } from "@/components/BuildPlanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "How Elisand plans around your budget, builds in protected stages, handles variation orders in writing, and stands behind every handover.",
};

export default function HowWeWorkPage() {
  return (
    <div className="bg-white">
      {/* Editorial Header */}
      <section className="bg-surface border-b border-slate-900/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-4">
              Our Discipline
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-navy-950 tracking-tight leading-[1.06]">
              Decide early, in writing. Build in stages. Finish cleanly.
            </h1>
            <p className="text-slate-600 mt-5 text-base sm:text-lg leading-relaxed max-w-2xl">
              Most delays and disputes on Ghanaian building sites start with unmade
              decisions, informal verbal promises, or plans that outgrow the budget. Here
              is the six-step process we follow with every client.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Numbered Steps (Clean Hairline Grid) */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-slate-900/15">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="py-8 lg:pr-8 border-b border-slate-900/10"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-crimson-600">
                  {step.number}
                </span>
                <h2 className="font-serif text-2xl font-medium text-navy-950 mt-3">
                  {step.title}
                </h2>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Build Planner */}
      <section className="py-12 lg:py-20 bg-surface border-y border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BuildPlanner />
        </div>
      </section>

      {/* Staged Building Blueprint */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-3">
              Protected Milestones
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
              How staged building protects your money
            </h2>
          </div>
          <StagedBuildingExplorer />
        </div>
      </section>

      {/* Written Commitments Ledger */}
      <section className="py-16 lg:py-24 bg-navy-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold mb-3">
            What You Can Hold Us To
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium">
            Our Written Commitments
          </h2>
          <p className="text-white/70 mt-3 max-w-2xl text-base leading-relaxed">
            We do not put empty slogans on paper. These are the plain commitments we
            stand behind on every project.
          </p>

          <ul className="mt-10 border-t border-white/15 divide-y divide-white/10">
            {COMMITMENTS.map((item) => (
              <li
                key={item}
                className="py-4 flex items-start gap-3.5 text-sm sm:text-base text-white/90"
              >
                <Check className="w-4 h-4 text-teal-100 mt-1 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] bg-crimson-600 hover:bg-crimson-700 text-white transition-colors"
            >
              Book Your Site Walk
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
