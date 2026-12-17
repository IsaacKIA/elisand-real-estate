"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/elisand";

export function ServicesEditorialIndex() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICES[activeIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Sticky Editorial Photograph Panel (Desktop) */}
      <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={current.image}
                alt={current.title}
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 text-white">
                <p className="text-[10px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
                  {current.category}
                </p>
                <p className="font-serif text-2xl font-medium mt-1.5 leading-snug">
                  {current.title}
                </p>
                <p className="text-sm text-white/80 mt-2 leading-relaxed">
                  {current.summary}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Crisp Numbered 01–08 Editorial Index */}
      <div className="lg:col-span-7 border-t border-slate-900/15">
        {SERVICES.map((service, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          const isActive = idx === activeIdx;
          return (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              className="group block border-b border-slate-900/15 py-6 sm:py-7 transition-colors hover:bg-surface/70 px-2 sm:px-4 -mx-2 sm:-mx-4"
            >
              <div className="flex items-start sm:items-center justify-between gap-4">
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span
                    className={`text-xs font-semibold tracking-[0.18em] transition-colors ${
                      isActive ? "text-crimson-600" : "text-slate-400"
                    }`}
                  >
                    {num}
                  </span>
                  <div>
                    <h3
                      className={`font-serif text-xl sm:text-2xl font-medium transition-colors ${
                        isActive
                          ? "text-navy-950"
                          : "text-slate-800 group-hover:text-navy-950"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      If you want to <span className="text-slate-800 font-medium">{service.userGoal.toLowerCase()}</span>
                    </p>
                  </div>
                </div>

                <span
                  className={`w-9 h-9 border flex items-center justify-center shrink-0 transition-all ${
                    isActive
                      ? "border-navy-950 bg-navy-950 text-white"
                      : "border-slate-300 text-slate-500 group-hover:border-navy-950 group-hover:text-navy-950"
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
