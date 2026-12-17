"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CLIENT_PROFILES } from "@/data/elisand";

export function ClientProfileSwitcher() {
  const [selectedId, setSelectedId] = useState(CLIENT_PROFILES[0].id);
  const current =
    CLIENT_PROFILES.find((p) => p.id === selectedId) ?? CLIENT_PROFILES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Left Clean Vertical Index */}
      <div className="lg:col-span-4 border-t border-slate-900/15">
        {CLIENT_PROFILES.map((profile, idx) => {
          const active = profile.id === selectedId;
          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => setSelectedId(profile.id)}
              className={`w-full text-left py-4 px-2 border-b border-slate-900/15 flex items-center justify-between transition-colors cursor-pointer ${
                active
                  ? "text-navy-950 font-semibold bg-white"
                  : "text-slate-500 hover:text-navy-950"
              }`}
            >
              <span className="flex items-baseline gap-3">
                <span
                  className={`text-[10px] tracking-[0.2em] ${
                    active ? "text-crimson-600 font-bold" : "text-slate-400"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="text-sm sm:text-base">{profile.label}</span>
              </span>
              {active && <span className="w-5 h-[1px] bg-crimson-600" />}
            </button>
          );
        })}
      </div>

      {/* Right Editorial Narrative */}
      <div className="lg:col-span-8 bg-white p-7 sm:p-10 lg:p-12 border border-slate-200/90">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="space-y-6"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-crimson-600 font-semibold">
              {current.label}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 leading-snug">
              {current.headline}
            </h3>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
              {current.body}
            </p>

            <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {current.highlights.map((item) => (
                <p
                  key={item}
                  className="text-xs sm:text-sm font-medium text-navy-950 leading-snug"
                >
                  — {item}
                </p>
              ))}
            </div>

            <div className="pt-3">
              <Link
                href={current.href}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600 transition-colors"
              >
                {current.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
