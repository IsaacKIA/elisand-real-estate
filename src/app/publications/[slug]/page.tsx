import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { PUBLICATIONS, getPublicationBySlug } from "@/data/publications";
import { COMPANY } from "@/data/elisand";
import { JsonLdScript } from "@/components/JsonLd";
import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://elisandgroup.com";

export function generateStaticParams() {
  return PUBLICATIONS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pub = getPublicationBySlug(slug);
  if (!pub) return { title: "Publication Not Found" };
  return {
    title: pub.title,
    description: pub.excerpt,
    alternates: { canonical: `/publications/${pub.slug}` },
    openGraph: {
      type: "article",
      title: pub.title,
      description: pub.excerpt,
      images: [{ url: pub.image, alt: pub.title }],
    },
  };
}

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pub = getPublicationBySlug(slug);
  if (!pub) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pub.title,
    description: pub.excerpt,
    image: `${BASE_URL}${pub.image}`,
    author: {
      "@type": "Organization",
      name: COMPANY.name,
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY.name,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/images/7.png`,
      },
    },
    mainEntityOfPage: `${BASE_URL}/publications/${pub.slug}`,
  };

  const related = PUBLICATIONS.filter((p) => p.slug !== pub.slug).slice(0, 2);

  return (
    <article className="bg-white">
      <JsonLdScript data={articleSchema} />

      {/* 1. CINEMATIC FULL-BLEED ARTICLE HERO */}
      <header className="relative bg-navy-950 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={pub.image}
            alt={pub.title}
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/55" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/publications"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/70 hover:text-white font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Publications
          </Link>

          <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
            {pub.category} · {pub.readTime} · {pub.date}
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-medium tracking-tight leading-[1.08] max-w-4xl">
            {pub.title}
          </h1>

          <div className="w-12 h-[2px] bg-crimson-500" />

          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
            {pub.subtitle}
          </p>

          <p className="text-xs uppercase tracking-[0.16em] text-white/60 pt-1">
            By <strong className="text-white">{pub.author}</strong>
          </p>
        </div>
      </header>

      {/* 2. EDITORIAL MAGAZINE READING SPREAD (Main Copy + Sticky Takeaways Sidebar) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Main Reading Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Lead Section */}
            <section className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
                {pub.sections[0].heading}
              </h2>
              {pub.sections[0].body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base sm:text-lg text-slate-700 leading-[1.8]"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            {/* Editorial Pull Quote */}
            <blockquote className="py-6 pl-6 sm:pl-8 border-l-2 border-crimson-600 bg-surface pr-6">
              <p className="font-serif text-xl sm:text-2xl font-medium text-navy-950 leading-snug">
                “{pub.pullQuote}”
              </p>
            </blockquote>

            {/* Second Section */}
            {pub.sections[1] && (
              <section className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
                  {pub.sections[1].heading}
                </h2>
                {pub.sections[1].body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base sm:text-lg text-slate-700 leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            )}

            {/* Documentary Secondary Visual */}
            <figure className="space-y-3">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface border border-slate-900/10">
                <Image
                  src={pub.secondaryImage}
                  alt={pub.secondaryCaption}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="text-xs text-slate-500">
                {pub.secondaryCaption}
              </figcaption>
            </figure>

            {/* Remaining Sections */}
            {pub.sections.slice(2).map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base sm:text-lg text-slate-700 leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Sticky Architectural Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Key Takeaways */}
            <div className="bg-surface p-7 border border-slate-900/15 space-y-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-crimson-600 font-semibold">
                Key Takeaways
              </p>
              <ul className="divide-y divide-slate-200">
                {pub.keyTakeaways.map((t) => (
                  <li
                    key={t}
                    className="py-3 first:pt-0 last:pb-0 flex items-start gap-2.5 text-sm text-slate-800 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Engineering Desk Card */}
            <div className="bg-navy-950 text-white p-7 space-y-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
                Speak with Our Team
              </p>
              <h3 className="font-serif text-2xl font-medium leading-snug">
                Planning a build or land check in Cape Coast?
              </h3>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                Get straight engineering answers with zero pressure.
              </p>
              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  href="/contact"
                  className="w-full py-3.5 px-4 bg-crimson-600 hover:bg-crimson-700 text-white text-center text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  Book a Site Walk
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Elisand, I just read "${pub.title}" and would like to ask a question.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 border border-white/25 hover:border-white text-white text-center text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-teal-100" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* 3. VISUAL CONTINUE READING STRIP */}
      <section className="bg-surface border-t border-slate-900/10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between mb-10 border-b border-slate-900/15 pb-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
              Continue Reading
            </h2>
            <Link
              href="/publications"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600"
            >
              All Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/publications/${item.slug}`}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-white p-4 border border-slate-900/10 hover:border-navy-950/30 transition-colors"
              >
                <div className="sm:col-span-5 relative aspect-[4/3] overflow-hidden bg-surface-alt">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2 pr-2">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-teal-700 font-semibold">
                    {item.category} · {item.readTime}
                  </p>
                  <h3 className="font-serif text-xl font-medium text-navy-950 leading-snug group-hover:text-crimson-600 transition-colors">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy-950 pt-1">
                    Read Guide
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
