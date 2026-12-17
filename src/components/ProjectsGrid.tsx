"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, MapPin, X, MessageCircle } from "lucide-react";
import { COMPANY, PROJECTS, type ProjectItem } from "@/data/elisand";

const CATEGORIES: Array<"All" | ProjectItem["type"]> = [
  "All",
  "Church & Institutional",
  "Residential",
  "Water & Grounds",
];

export function ProjectsGrid() {
  const [filter, setFilter] = useState<"All" | ProjectItem["type"]>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <div className="space-y-12">
      {/* Crisp Architectural Filter Bar */}
      <div className="flex flex-wrap gap-2 border-b border-slate-900/15 pb-5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
              filter === cat
                ? "bg-navy-950 text-white"
                : "bg-surface text-slate-700 hover:bg-surface-alt"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Magazine Editorial Project Spread */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {visible.map((project) => (
          <article
            key={project.id}
            onClick={() => setSelected(project)}
            className="group cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface mb-5">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span
                  className={`absolute top-4 left-4 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    project.status === "Ongoing"
                      ? "bg-crimson-600 text-white"
                      : "bg-navy-950 text-white"
                  }`}
                >
                  {project.status} · {project.year}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[10px] font-semibold text-teal-700 uppercase tracking-[0.2em]">
                <span>{project.type}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {project.location}
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 mt-2 group-hover:text-crimson-600 transition-colors">
                {project.title}
              </h2>
              <p className="text-xs text-slate-500 mt-1">Client: {project.client}</p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 group-hover:text-crimson-600 transition-colors">
              <span>Inspect Project Brief</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Project Dossier Slide-Over Drawer */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs z-50"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl flex flex-col overflow-y-auto"
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.22em] text-teal-700 font-semibold">
                  Project Dossier · {selected.year}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project dossier"
                  className="p-2 text-slate-500 hover:text-navy-950 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative h-64 w-full shrink-0 bg-surface">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-7 space-y-6 flex-1">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-crimson-600 font-semibold">
                    {selected.status} · {selected.location}
                  </p>
                  <h3 className="font-serif text-3xl font-medium text-navy-950 mt-1.5">
                    {selected.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Client: {selected.client}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {selected.summary}
                </p>

                <div className="border-t border-slate-200 pt-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold mb-3">
                    Key Delivery Highlights
                  </p>
                  <ul className="space-y-2.5">
                    {selected.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-slate-800"
                      >
                        <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-col gap-3">
                  <Link
                    href="/contact"
                    className="w-full py-3.5 px-5 bg-crimson-600 hover:bg-crimson-700 text-white text-center text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    Plan a Similar Project
                  </Link>
                  <a
                    href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                      `Hello Elisand, I saw your project "${selected.title}" (${selected.location}) and would like to discuss a similar build.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 border border-slate-300 hover:border-navy-950 text-navy-950 text-center text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-teal-700" />
                    Ask About This Project on WhatsApp
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
