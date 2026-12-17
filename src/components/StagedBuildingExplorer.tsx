"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { STAGED_BUILDING } from "@/data/elisand";

export function StagedBuildingExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STAGED_BUILDING[activeIndex];

  return (
    <div className="border-t border-slate-900/15">
      {/* Crisp Architectural Stage Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-900/15">
        {STAGED_BUILDING.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative text-left py-5 sm:py-6 px-4 sm:px-6 transition-colors cursor-pointer border-r last:border-r-0 border-slate-900/10 ${
                isActive ? "bg-white" : "hover:bg-white/60"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="stageTabUnderline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-crimson-600"
                />
              )}
              <span
                className={`block text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  isActive ? "text-crimson-600" : "text-slate-400"
                }`}
              >
                Stage {stage.step}
              </span>
              <span
                className={`block font-serif text-lg sm:text-xl font-medium mt-1 ${
                  isActive ? "text-navy-950" : "text-slate-600"
                }`}
              >
                {stage.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage Editorial Spread */}
      <div className="bg-white p-6 sm:p-10 lg:p-12 border-b border-slate-900/15">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                Protection Guarantee — {current.protection}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 leading-snug">
                {current.step}. {current.name}: {current.title}
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-10">
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-4">
                Sign-off deliverables before the next stage
              </p>
              <ul className="divide-y divide-slate-100">
                {current.whatYouGet.map((item) => (
                  <li
                    key={item}
                    className="py-3 flex items-start gap-3 text-sm text-slate-800"
                  >
                    <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
