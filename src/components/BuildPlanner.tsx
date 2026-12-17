"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import { COMPANY } from "@/data/elisand";

type ProjectType = "Family Home" | "Church / Institutional" | "Commercial / Rental";
type StartingPoint = "Need a Plot" | "Have a Plot" | "Have Drawings";
type BuildPace = "Staged (As Funds Come)" | "Continuous (Full Build)";

export function BuildPlanner() {
  const [projectType, setProjectType] = useState<ProjectType>("Family Home");
  const [startingPoint, setStartingPoint] = useState<StartingPoint>("Have a Plot");
  const [pace, setPace] = useState<BuildPace>("Staged (As Funds Come)");
  const [abroad, setAbroad] = useState(false);

  const recommendedSteps = [
    startingPoint === "Need a Plot"
      ? {
          title: "01. Verified Plot Search & Site Check",
          detail:
            "We inspect plots in Cape Coast / Central Region for drainage, soil strength, and clean documentation before you pay.",
        }
      : {
          title: "01. On-Site Engineering Walk",
          detail:
            "We visit your existing plot to check soil, access, levels, and water point before setting any budget.",
        },
    startingPoint === "Have Drawings"
      ? {
          title: "02. Drawing & Budget Reality Check",
          detail:
            "We review your existing plans, prepare a clear Bill of Quantities, and flag any cost traps early.",
        }
      : {
          title: "02. Budget-First Design & 3D Views",
          detail: `We design a practical ${projectType.toLowerCase()} layout that fits your budget, with 3D visualisations before laying a block.`,
        },
    pace === "Staged (As Funds Come)"
      ? {
          title: "03. Four Protected Build Stages",
          detail:
            "Foundation → Shell → Roof → Finishes. Each stage is sealed and signed off so a funding pause never damages your structure.",
        }
      : {
          title: "03. Continuous Supervised Execution",
          detail:
            "Locked material schedules using our cured blocks, daily supervision, and milestone-tied disbursements.",
        },
    abroad
      ? {
          title: "04. Diaspora Photo Reports & Video Walks",
          detail:
            "Dated progress photos, written variation orders before any extra cost, and scheduled live video walkthroughs.",
        }
      : {
          title: "04. Water, Grounds & Clean Handover",
          detail:
            "Borehole water, compound drainage/paving, joint snag inspection, and handover backed by our defects period.",
        },
  ];

  const whatsappText = encodeURIComponent(
    `Hello Elisand, I used your Build Planner:\n• Project: ${projectType}\n• Starting point: ${startingPoint}\n• Pace: ${pace}\n• Location: ${
      abroad ? "Building from Abroad (Diaspora)" : "Based in Ghana"
    }\nI'd like to discuss my roadmap.`
  );

  return (
    <div className="bg-navy-950 text-white p-6 sm:p-10 lg:p-14 border border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Interactive Controls */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold mb-3">
              Interactive Build Planner
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight leading-snug">
              Tell us where you are. See the exact sequence we recommend.
            </h2>
          </div>

          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 font-semibold">
              01 / What are you planning?
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                ["Family Home", "Church / Institutional", "Commercial / Rental"] as ProjectType[]
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setProjectType(item)}
                  className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    projectType === item
                      ? "bg-white text-navy-950"
                      : "bg-white/[0.06] text-white/80 hover:bg-white/15 border border-white/15"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 font-semibold">
              02 / Where are you right now?
            </p>
            <div className="flex flex-wrap gap-2">
              {(["Need a Plot", "Have a Plot", "Have Drawings"] as StartingPoint[]).map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setStartingPoint(item)}
                    className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      startingPoint === item
                        ? "bg-white text-navy-950"
                        : "bg-white/[0.06] text-white/80 hover:bg-white/15 border border-white/15"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 font-semibold">
              03 / How do you plan to fund it?
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                ["Staged (As Funds Come)", "Continuous (Full Build)"] as BuildPace[]
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPace(item)}
                  className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    pace === item
                      ? "bg-white text-navy-950"
                      : "bg-white/[0.06] text-white/80 hover:bg-white/15 border border-white/15"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <label className="mt-4 inline-flex items-center gap-3 pt-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={abroad}
                onChange={(e) => setAbroad(e.target.checked)}
                className="w-4 h-4 accent-crimson-600 cursor-pointer"
              />
              <span className="text-sm text-white/80">
                I am living abroad (Diaspora photo reporting & live video walks)
              </span>
            </label>
          </div>
        </div>

        {/* Right Editorial Roadmap Sheet */}
        <div className="lg:col-span-6 bg-white text-slate-900 p-6 sm:p-8 lg:p-10">
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-crimson-600 font-semibold">
                Your Recommended Sequence
              </p>
              <p className="font-serif text-xl font-medium text-navy-950 mt-0.5">
                {projectType} · {pace.split(" ")[0]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setProjectType("Family Home");
                setStartingPoint("Have a Plot");
                setPace("Staged (As Funds Come)");
                setAbroad(false);
              }}
              title="Reset planner"
              className="p-2 text-slate-400 hover:text-navy-950 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${projectType}-${startingPoint}-${pace}-${abroad}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="divide-y divide-slate-200 mt-2"
            >
              {recommendedSteps.map((step) => (
                <div key={step.title} className="py-4 flex items-start gap-3">
                  <Check className="w-4 h-4 text-teal-700 mt-1 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-navy-950">{step.title}</p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white bg-crimson-600 hover:bg-crimson-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Send on WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 border border-slate-300 hover:border-navy-950 transition-colors"
            >
              Book Site Walk
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
