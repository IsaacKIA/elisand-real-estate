import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { PUBLICATIONS, CORPORATE_DOSSIERS } from "@/data/publications";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Publications, Guides & Company Dossiers",
  description:
    "Plain-English building guides, diaspora land checklists, engineering notes, and official company profile dossiers published by Elisand Real Estate Co. Ltd.",
};

export default function PublicationsPage() {
  const [featured, ...rest] = PUBLICATIONS;

  return (
    <div className="bg-white">
      {/* Cinematic Photographic Hero */}
      <section className="relative bg-navy-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/City%20view.png"
            alt="West African coastal urban growth"
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Elisand Publications & Journal
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]">
              Plain-English guides for building wisely in Ghana.
            </h1>
            <div className="w-12 h-[2px] bg-crimson-500" />
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Practical lessons from over 15 years on building sites in Cape Coast,
              alongside our official corporate dossiers.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Lead Publication */}
      <section className="py-16 lg:py-24 border-b border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/publications/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-surface">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-crimson-600 font-semibold">
                Featured {featured.category} · {featured.readTime}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 leading-snug group-hover:text-crimson-600 transition-colors">
                {featured.title}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="pt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 group-hover:text-crimson-600">
                Read Full Guide
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-b border-slate-900/15 pb-4 mb-10 flex items-baseline justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
              Guides & Engineering Notes
            </h2>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
              {PUBLICATIONS.length} Articles
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {rest.map((pub) => (
              <Link
                key={pub.slug}
                href={`/publications/${pub.slug}`}
                className="group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface mb-4">
                    <Image
                      src={pub.image}
                      alt={pub.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                    {pub.category} · {pub.readTime}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-navy-950 mt-1.5 leading-snug group-hover:text-crimson-600 transition-colors">
                    {pub.title}
                  </h3>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-200 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 group-hover:text-crimson-600">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Dossiers */}
      <section className="py-16 lg:py-24 bg-surface border-t border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-2">
              Official Documents
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950">
              Corporate Profiles & Starter Packs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CORPORATE_DOSSIERS.map((doc) => (
              <div
                key={doc.id}
                className="bg-white p-8 border border-slate-900/15 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-crimson-600 font-semibold">
                    <FileText className="w-4 h-4" />
                    <span>{doc.format}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-navy-950">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {doc.summary}
                  </p>
                </div>
                <div>
                  <Link
                    href={doc.href}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600"
                  >
                    {doc.ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
