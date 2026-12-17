"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export function FaqAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="border-t border-slate-900/15">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.q} className="border-b border-slate-900/15">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-6 text-left flex items-start justify-between gap-6 cursor-pointer group"
            >
              <span className="font-serif text-lg sm:text-xl font-medium text-navy-950 group-hover:text-crimson-600 transition-colors leading-snug">
                {faq.q}
              </span>
              <span className="mt-1 text-slate-400 group-hover:text-navy-950 shrink-0">
                {isOpen ? (
                  <Minus className="w-4 h-4 text-crimson-600" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
