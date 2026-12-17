import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { COMPANY, CREDENTIALS } from "@/data/elisand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Overview, Vision, Leadership & Credentials",
  description:
    "Learn about Elisand Real Estate Co. Ltd., CEO Ing. Elisha Donkor, our vision and mission, Cape Coast roots since 2010, community impact, and verifiable credentials.",
};

const GOALS = [
  "Take on larger residential, church, and institutional projects while keeping our quality standards.",
  "Grow our cured block and materials production to help keep building costs predictable.",
  "Develop affordable, well-planned housing as Ghana's needs and mortgage options grow.",
  "Strengthen our partnerships with banks, suppliers, and professional engineering firms.",
  "Train and employ more young Ghanaians in the building trades and architectural design.",
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. CINEMATIC PHOTOGRAPHIC HERO */}
      <section
        id="overview"
        className="scroll-mt-24 relative bg-navy-950 text-white py-20 lg:py-28 overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/City%20view.png"
            alt="Cape Coast and West African urban growth"
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              About Elisand · Operating Since {COMPANY.since}
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]">
              Ghanaian-owned. Rooted in Cape Coast.
            </h1>
            <div className="w-12 h-[2px] bg-crimson-500" />
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Started in 2010 as a building firm and registered as{" "}
              <strong className="text-white">{COMPANY.name}</strong> in 2019. One
              accountable partner from plot to finished property.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                href="/careers"
                className="px-7 py-4 bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
              >
                Work with Us
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/publications"
                className="px-6 py-4 border border-white/25 hover:border-white hover:bg-white/10 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                Read Publications
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISION, MISSION & WHERE WE ARE GOING */}
      <section
        id="vision"
        className="scroll-mt-24 py-16 lg:py-24 bg-white border-b border-slate-900/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold">
              Vision & Mission
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 leading-snug">
              To be the firm Ghanaians call when they want to build something, and finish it.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Plan around the money, protect the budget, supervise daily with integrity,
              and deliver complete properties with water, access, and clean documentation.
            </p>
          </div>
          <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-12">
            <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400 font-semibold mb-4">
              Where We Are Going
            </p>
            <ul className="border-t border-slate-900/15 divide-y divide-slate-900/10">
              {GOALS.map((goal, idx) => (
                <li
                  key={goal}
                  className="py-3.5 flex items-baseline gap-4 text-sm sm:text-base text-slate-800"
                >
                  <span className="text-xs font-semibold text-crimson-600 tracking-wider">
                    0{idx + 1}
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. LEADERSHIP & CEO WORD */}
      <section
        id="leadership"
        className="scroll-mt-24 py-16 lg:py-24 bg-surface border-b border-slate-900/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt border border-slate-900/10 mb-5">
              <Image
                src="/images/site-supervision.jpg"
                alt="Engineering leadership reviewing plans on site"
                fill
                className="object-cover"
              />
            </div>
            <p className="font-serif text-2xl font-medium text-navy-950">
              {COMPANY.ceo}
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-teal-700 font-semibold mt-1">
              {COMPANY.ceoTitle} · Registered Engineer
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold">
              A Word from Our CEO
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 leading-snug">
              “A well-built house or building should not depend on who you know.”
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Since 2010 we have learned that building in Ghana is about budgets that
              move, families who build in stages, and communities that depend on one
              finished structure. We built Elisand to be the firm you can call at the
              start, when you only have a plot and a dream, and still trust when you are
              handing over keys, a church door, or a water tap.
            </p>
          </div>
        </div>
      </section>

      {/* 4. VALUES BANNER */}
      <section className="py-14 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Our Standard
            </p>
            <h2 className="font-serif text-3xl font-medium">{COMPANY.tagline}</h2>
          </div>
          <Link
            href="/how-we-work"
            className="px-7 py-4 bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            Read Our 7 Written Commitments
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. COMMUNITY & CORPORATE CREDENTIALS */}
      <section
        id="community"
        className="scroll-mt-24 py-16 lg:py-24 bg-surface border-b border-slate-900/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold">
              Community Impact
            </p>
            <h2 className="font-serif text-3xl font-medium text-navy-950">
              Rooted in Cape Coast & the Central Region
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We support the <strong>2026 Donkese Festival</strong>, contribute to a{" "}
              <strong>University of Cape Coast (UCC)</strong> programme, and train
              architectural students and local artisans on live builds.
            </p>
          </div>

          <div className="space-y-4 md:border-l md:border-slate-900/15 md:pl-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold">
              Trade & Intern Pathways
            </p>
            <h2 className="font-serif text-3xl font-medium text-navy-950">
              A building site is also a school for craft.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We welcome technical students and National Service personnel from CCTU and
              UCC into real studio and site supervision work.
            </p>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600 pt-1"
            >
              Explore Careers & Internships
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CORPORATE CREDENTIALS */}
      <section id="credentials" className="scroll-mt-24 py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-2">
            For Churches, Institutions & Formal Reviews
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 mb-8">
            Credentials Available on Request
          </h2>

          <ul className="border-t border-slate-900/15 divide-y divide-slate-900/10">
            {CREDENTIALS.map((cred) => (
              <li
                key={cred}
                className="py-3.5 flex items-start gap-3.5 text-sm sm:text-base text-slate-800"
              >
                <Check className="w-4 h-4 text-navy-900 mt-1 shrink-0" />
                <span>{cred}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/contact?type=credentials"
              className="inline-flex items-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white bg-navy-950 hover:bg-navy-900 transition-colors"
            >
              Request Credentials Pack
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
