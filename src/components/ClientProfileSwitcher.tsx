"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CLIENT_PROFILES } from "@/data/elisand";

export function ClientProfileSwitcher() {
  const [selectedId, setSelectedId] = useState(CLIENT_PROFILES[0].id);
  const current =
    CLIENT_PROFILES.find((p) => p.id === selectedId) ?? CLIENT_PROFILES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Left Clean Vertical Index */}
      <div className="lg:col-span-4 border-t border-slate-900/15">
        {CLIENT_PROFILES.map((profile, idx) => {
          const active = profile.id === selectedId;
          return (
            <button
              key={profile.id}
              type="button"
              onClick={() => setSelectedId(profile.id)}
              className={`w-full text-left py-4 px-2.5 border-b border-slate-900/15 flex items-center justify-between transition-colors cursor-pointer ${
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

      {/* Right Human Editorial Spread (Portrait + Narrative) */}
      <div className="lg:col-span-8 bg-white border border-slate-900/15 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 md:grid-cols-12"
          >
            {/* Warm Human Visual */}
            <div className="md:col-span-5 relative min-h-[280px] md:min-h-[380px] bg-surface-alt overflow-hidden">
              <Image
                src={current.image}
                alt={current.label}
                fill
                className="object-cover object-top"
              />
            </div>

            {/* Narrative */}
            <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-crimson-600 font-semibold">
                  {current.label}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 leading-snug">
                  {current.headline}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {current.body}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200">
                <ul className="space-y-2">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm font-medium text-navy-950 flex items-center gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 bg-crimson-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href={current.href}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-crimson-600 hover:text-navy-950 transition-colors"
                  >
                    {current.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
