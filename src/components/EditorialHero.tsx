"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CHAPTERS = [
  {
    id: "01",
    label: "Homes Built in Stages",
    eyebrow: "Cape Coast, Central Region · Since 2010",
    headline: "Plan around the money. Finish the building.",
    subtitle:
      "Building in Ghana is about more than bricks and cement. It is about budgets that move, families who build in stages, and one firm you can trust from bare plot to finished keys.",
    image: "/images/hero-home.jpg",
    primaryCta: { label: "Book a Site Walk", href: "/contact" },
    secondaryCta: { label: "See How We Work", href: "/how-we-work" },
  },
  {
    id: "02",
    label: "Verified Land & Properties",
    eyebrow: "Elisand Sales & Supply Desk",
    headline: "Honest land, cured blocks, and site equipment.",
    subtitle:
      "Walk a surveyed plot in Cape Coast in person or via live video from abroad—or order properly cured blocks and hire well-serviced mixers and scaffolding straight from our yard.",
    image: "/images/land-plot.jpg",
    primaryCta: { label: "Explore Sales Shop", href: "/shop" },
    secondaryCta: { label: "Diaspora Desk", href: "/diaspora" },
  },
  {
    id: "03",
    label: "Churches & Institutions",
    eyebrow: "Engineering-Led Delivery",
    headline: "Built for communities. Accounted to committees.",
    subtitle:
      "From C.O.P Great Faith Assembly in Abura to private residences across the Central Region—clear bills of quantities, written variation orders, and daily site supervision.",
    image: "/images/church-project.jpg",
    primaryCta: { label: "View Our Track Record", href: "/projects" },
    secondaryCta: { label: "Request Credentials", href: "/about#credentials" },
  },
];

export function EditorialHero() {
  const [active, setActive] = useState(0);
  const current = CHAPTERS[active];

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % CHAPTERS.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[88vh] lg:min-h-[94vh] w-full bg-navy-950 text-white flex flex-col justify-between overflow-hidden">
      {/* Full-Bleed Crossfading Photography */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={current.image}
            alt={current.label}
            fill
            priority
            className="object-cover object-center"
          />
          {/* Deep architectural gradient for crisp readability without looking muddy */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/60 to-navy-950/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/40" />
        </motion.div>
      </AnimatePresence>

      {/* Main Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-12 lg:pt-40 lg:pb-16 flex-1 flex flex-col justify-end">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-crimson-500" />
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/85 font-semibold">
                {current.eyebrow}
              </p>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium tracking-[-0.02em] leading-[1.03] text-white">
              {current.headline}
            </h1>

            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl font-normal">
              {current.subtitle}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                href={current.primaryCta.href}
                className="px-7 py-4 bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2.5 transition-colors"
              >
                {current.primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={current.secondaryCta.href}
                className="px-7 py-4 border border-white/35 hover:border-white hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                {current.secondaryCta.label}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom 3-Chapter Interactive Bar */}
      <div className="relative z-10 border-t border-white/15 bg-navy-950/55 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-3 divide-x divide-white/15">
          {CHAPTERS.map((chap, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => setActive(idx)}
                className="relative py-4 sm:py-5 px-3 sm:px-6 text-left transition-colors hover:bg-white/5 cursor-pointer group"
              >
                {isActive && (
                  <motion.div
                    layoutId="heroChapterIndicator"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-crimson-500"
                    transition={{ duration: 0.35 }}
                  />
                )}
                <span
                  className={`block text-[10px] font-semibold tracking-[0.2em] ${
                    isActive ? "text-teal-100" : "text-white/45"
                  }`}
                >
                  {chap.id}
                </span>
                <span
                  className={`block text-xs sm:text-sm font-medium mt-1 truncate ${
                    isActive
                      ? "text-white"
                      : "text-white/65 group-hover:text-white/90"
                  }`}
                >
                  {chap.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
