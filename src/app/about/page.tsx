import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { COMPANY, CREDENTIALS } from "@/data/elisand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About & Credentials",
  description:
    "Learn about Elisand Real Estate Co. Ltd., CEO Ing. Elisha Donkor, our Cape Coast roots since 2010, community involvement, and verifiable corporate credentials.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Editorial Split Header */}
      <section className="bg-surface border-b border-slate-900/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold">
              Who We Are · Since {COMPANY.since}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-navy-950 tracking-tight leading-[1.08]">
              A Ghanaian-owned construction and property firm rooted in Cape Coast.
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              We began in 2010 as a building construction business and registered as{" "}
              <strong className="text-navy-950">{COMPANY.name}</strong> in 2019. Along the
              way, we built dedicated teams for architectural design, block production,
              real estate, borehole drilling, landscaping, and mortgage facilitation so
              clients can work with one accountable firm from start to finish.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt border border-slate-900/10">
              <Image
                src="/images/site-supervision.jpg"
                alt="Elisand engineering supervision on site"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Letter */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold">
            A Word from Our CEO
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 leading-snug">
            “A well-built house or building should not depend on who you know.”
          </h2>
          <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed pt-2">
            <p>
              We started in 2010 with one idea: that a well-built house or building should
              not depend on who you know. Since then we have learned that building in
              Ghana is about more than bricks and cement. It is about budgets that move,
              plans that change, families who build in stages, and communities that depend
              on one finished structure.
            </p>
            <p>
              We built Elisand to be the firm you can call at the start, when you only
              have a plot and a dream, and still trust at the end, when you are handing
              over keys, a church door, or a water tap.
            </p>
            <p>Thank you for considering us.</p>
          </div>
          <div className="pt-6 border-t border-slate-200">
            <p className="font-serif text-xl font-medium text-navy-950">
              {COMPANY.ceo}
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500 mt-0.5">
              {COMPANY.ceoTitle}
            </p>
          </div>
        </div>
      </section>

      {/* People & Community */}
      <section className="py-16 lg:py-24 bg-surface border-y border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold">
              01 / People & Artisans
            </p>
            <h2 className="font-serif text-3xl font-medium text-navy-950">
              Our People & Trade Training
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Elisand is led by <strong className="text-navy-950">{COMPANY.ceo}</strong>,
              supported by teams across construction supervision, project management,
              architectural design, block and materials supply, sales, and
              administration.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We employ local staff and artisans and train architectural interns. A
              building site is also a place where young Ghanaians learn a real trade, and
              we take that responsibility seriously.
            </p>
          </div>

          <div className="space-y-4 md:border-l md:border-slate-900/15 md:pl-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold">
              02 / Central Region Roots
            </p>
            <h2 className="font-serif text-3xl font-medium text-navy-950">
              Our Community in Cape Coast
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We support the communities we live and build in. Our community involvement
              includes supporting the <strong>2026 Donkese Festival</strong>, contributing
              to a <strong>University of Cape Coast (UCC)</strong> programme, and
              mentoring students and interns through practical architectural design
              training.
            </p>
            <Link
              href="/services/architectural-training"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600 pt-2"
            >
              Learn about our design training
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Corporate Credentials Ledger */}
      <section id="credentials" className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-3">
            For Churches, Institutions & Formal Reviews
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
            Credentials Available on Request
          </h2>
          <p className="text-slate-600 text-base max-w-2xl mt-3 mb-10">
            Need corporate verification for a building committee, bank, or institutional
            tender? We provide the following documentation promptly on request:
          </p>

          <ul className="border-t border-slate-900/15 divide-y divide-slate-900/10">
            {CREDENTIALS.map((cred) => (
              <li
                key={cred}
                className="py-4 flex items-start gap-3.5 text-sm sm:text-base text-slate-800"
              >
                <Check className="w-4 h-4 text-navy-900 mt-1 shrink-0" />
                <span>{cred}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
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
