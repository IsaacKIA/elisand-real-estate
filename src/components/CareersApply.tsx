"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, MapPin, MessageCircle, X } from "lucide-react";
import { CAREER_OPENINGS, type CareerOpening } from "@/data/publications";
import { COMPANY } from "@/data/elisand";

const DEPARTMENTS = [
  "All",
  "Engineering & Site",
  "Design & Internships",
  "Sales & Operations",
] as const;

export function CareersApply() {
  const [dept, setDept] = useState<(typeof DEPARTMENTS)[number]>("All");
  const [selectedRole, setSelectedRole] = useState<CareerOpening | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applicantNote, setApplicantNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const visible =
    dept === "All"
      ? CAREER_OPENINGS
      : CAREER_OPENINGS.filter((o) => o.department === dept);

  const whatsappApplication = selectedRole
    ? encodeURIComponent(
        `Hello Elisand Careers,\nRole: ${selectedRole.title} (${selectedRole.type})\nName: ${
          applicantName || "Applicant"
        }\nPhone: ${applicantPhone || "Provided"}\nSummary: ${
          applicantNote || "I would like to share my CV / experience for this role."
        }`
      )
    : "";

  return (
    <div className="space-y-10">
      {/* Department Filter */}
      <div className="flex flex-wrap gap-2 border-b border-slate-900/15 pb-5">
        {DEPARTMENTS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDept(d)}
            className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
              dept === d
                ? "bg-navy-950 text-white"
                : "bg-surface text-slate-700 hover:bg-surface-alt"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Crisp Hairline Openings List */}
      <div className="border-t border-slate-900/15 divide-y divide-slate-900/15">
        {visible.map((role) => (
          <div
            key={role.id}
            className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-semibold">
                <span className="text-crimson-600">{role.department}</span>
                <span className="text-slate-300">·</span>
                <span className="text-teal-700">{role.type}</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-500 inline-flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {role.location}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
                {role.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {role.summary}
              </p>

              <ul className="pt-2 space-y-1.5">
                {role.requirements.map((req) => (
                  <li
                    key={req}
                    className="text-xs sm:text-sm text-slate-700 flex items-start gap-2"
                  >
                    <Check className="w-3.5 h-3.5 text-teal-700 mt-0.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 lg:text-right pt-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedRole(role);
                  setSubmitted(false);
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-navy-950 hover:bg-crimson-600 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                Apply for Role
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Slide-Over Application Drawer */}
      <AnimatePresence>
        {selectedRole && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRole(null)}
              className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs z-50"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col overflow-y-auto"
            >
              <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-crimson-600 font-semibold">
                    Elisand Careers
                  </p>
                  <h3 className="font-serif text-xl font-medium text-navy-950 mt-0.5">
                    Apply Now
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRole(null)}
                  aria-label="Close application drawer"
                  className="p-2 text-slate-500 hover:text-navy-950 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 flex-1">
                <div className="p-4 bg-surface border border-slate-200">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-teal-700 font-semibold">
                    {selectedRole.department} · {selectedRole.type}
                  </p>
                  <p className="font-serif text-lg font-medium text-navy-950 mt-1">
                    {selectedRole.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {selectedRole.location}
                  </p>
                </div>

                {submitted ? (
                  <div className="p-6 bg-surface border border-teal-700/30 space-y-4">
                    <div className="w-9 h-9 bg-teal-700 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                    <h4 className="font-serif text-xl font-medium text-navy-950">
                      Application ready to send
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Send your application summary and attach your CV directly to our
                      Cape Coast HR / Admin desk on WhatsApp:
                    </p>
                    <a
                      href={`https://wa.me/${COMPANY.whatsappNumber}?text=${whatsappApplication}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-5 bg-teal-700 hover:bg-teal-600 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Application & CV on WhatsApp
                    </a>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold mb-1.5">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="e.g. Samuel Osei"
                        className="w-full px-4 py-3 border border-slate-300 bg-surface focus:bg-white focus:outline-none focus:border-navy-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="+233..."
                        className="w-full px-4 py-3 border border-slate-300 bg-surface focus:bg-white focus:outline-none focus:border-navy-950 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-slate-500 font-semibold mb-1.5">
                        Brief Experience / Qualification
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={applicantNote}
                        onChange={(e) => setApplicantNote(e.target.value)}
                        placeholder="Tell us your qualification, years of experience, or institution (e.g. CCTU / UCC)..."
                        className="w-full px-4 py-3 border border-slate-300 bg-surface focus:bg-white focus:outline-none focus:border-navy-950 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
                    >
                      Continue to Submit CV
                    </button>
                  </form>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
