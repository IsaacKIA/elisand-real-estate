import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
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

      {/* Header */}
      <header className="bg-surface border-b border-slate-900/10 py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/publications"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-slate-500 hover:text-navy-950 font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Publications
          </Link>

          <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold">
            {pub.category} · {pub.readTime} · {pub.date}
          </p>

          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-navy-950 tracking-tight leading-[1.1]">
            {pub.title}
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed">{pub.subtitle}</p>

          <p className="text-xs uppercase tracking-[0.16em] text-slate-500 pt-2">
            Published by <strong className="text-navy-950">{pub.author}</strong>
          </p>
        </div>
      </header>

      {/* Feature Photo */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 pt-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface border border-slate-900/10">
          <Image src={pub.image} alt={pub.title} fill className="object-cover" priority />
        </div>
      </div>

      {/* Article Body */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        {pub.sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950">
              {section.heading}
            </h2>
            {section.body.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base sm:text-lg text-slate-700 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        {/* Key Takeaways Box */}
        <div className="bg-surface p-8 border-l-2 border-crimson-600 space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-navy-950 font-semibold">
            Key Takeaways
          </p>
          <ul className="space-y-2.5">
            {pub.keyTakeaways.map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                <Check className="w-4 h-4 text-teal-700 mt-1 shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom CTA */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-serif text-xl font-medium text-navy-950">
              Planning a project in Cape Coast or Ghana?
            </p>
            <p className="text-sm text-slate-500 mt-0.5">
              Speak directly with our engineering team—zero jargon, honest numbers.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3.5 bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 shrink-0"
          >
            Book a Site Walk
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Related Guides */}
      <section className="bg-surface border-t border-slate-900/10 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-6">
            Continue Reading
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/publications/${item.slug}`}
                className="group bg-white p-6 border border-slate-900/15 block"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-crimson-600 font-semibold">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="font-serif text-xl font-medium text-navy-950 mt-2 group-hover:text-crimson-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
