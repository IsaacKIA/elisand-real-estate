"use client";

import { useState } from "react";
import { Check, MessageCircle, Send } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/elisand";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [locationMode, setLocationMode] = useState<"Ghana" | "Abroad">("Ghana");
  const [service, setService] = useState(SERVICES[0].title);
  const [plotLocation, setPlotLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummary = encodeURIComponent(
    `Hello Elisand,\nName: ${name || "Prospective Client"}\nBased in: ${locationMode}\nService: ${service}\nPlot/Site Location: ${plotLocation || "To be discussed"}\nDetails: ${message || "I would like to book a site walk / consultation."}`
  );

  if (submitted) {
    return (
      <div className="bg-white p-8 sm:p-10 border border-slate-900/15 space-y-5">
        <div className="w-10 h-10 bg-teal-700 text-white flex items-center justify-center">
          <Check className="w-5 h-5" />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
          Thank you{name ? `, ${name}` : ""}. We have your details.
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          For the fastest response from our Cape Coast team or Diaspora Desk, send this
          exact summary directly to our WhatsApp in one tap:
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={`https://wa.me/${COMPANY.whatsappNumber}?text=${whatsappSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white bg-teal-700 hover:bg-teal-600 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send Summary on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 hover:text-navy-950 border border-slate-300 cursor-pointer"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-7 sm:p-10 border border-slate-900/15 space-y-6"
    >
      <div className="border-b border-slate-200 pb-4">
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
          Tell us about your project
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          No jargon required. Just tell us where you are and what you want to build.
        </p>
      </div>

      <div>
        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-2">
          Where are you based right now?
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(["Ghana", "Abroad"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setLocationMode(mode)}
              className={`py-3 px-4 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                locationMode === mode
                  ? "bg-navy-950 text-white border-navy-950"
                  : "bg-surface text-slate-700 border-slate-200 hover:border-navy-950/40"
              }`}
            >
              {mode === "Ghana" ? "In Ghana" : "Abroad (Diaspora)"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="name"
            className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-1.5"
          >
            Your Name
          </label>
          <input
            id="name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Kwame Mensah"
            className="w-full px-4 py-3 border border-slate-300 bg-surface focus:bg-white focus:outline-none focus:border-navy-950 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-1.5"
          >
            Phone or WhatsApp Number
          </label>
          <input
            id="phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. +233 24... or +44..."
            className="w-full px-4 py-3 border border-slate-300 bg-surface focus:bg-white focus:outline-none focus:border-navy-950 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="service"
            className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-1.5"
          >
            What do you need help with?
          </label>
          <select
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-4 py-3 border border-slate-300 bg-surface focus:bg-white focus:outline-none focus:border-navy-950 text-sm"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Full Plot-to-Keys Package">
              Full Plot-to-Keys Package (Multiple Services)
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="plot"
            className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-1.5"
          >
            Site / Plot Location
          </label>
          <input
            id="plot"
            type="text"
            value={plotLocation}
            onChange={(e) => setPlotLocation(e.target.value)}
            placeholder="e.g. Abura, Cape Coast / Elmina"
            className="w-full px-4 py-3 border border-slate-300 bg-surface focus:bg-white focus:outline-none focus:border-navy-950 text-sm"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-1.5"
        >
          Short note (budget stage, timeline, or questions)
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us if you already have drawings, want to build in stages, need a materials quote, or want to book a site walk..."
          className="w-full px-4 py-3 border border-slate-300 bg-surface focus:bg-white focus:outline-none focus:border-navy-950 text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white bg-crimson-600 hover:bg-crimson-700 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          Request a Site Walk
        </button>
        <a
          href={`https://wa.me/${COMPANY.whatsappNumber}?text=${whatsappSummary}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 border border-slate-300 hover:border-navy-950 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-teal-700" />
          Send via WhatsApp
        </a>
      </div>
    </form>
  );
}
