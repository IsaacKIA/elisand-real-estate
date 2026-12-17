import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { COMPANY, SERVICES, getServiceBySlug } from "@/data/elisand";
import { ServicePageJsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";
import type { Metadata } from "next";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} in Cape Coast, Ghana`,
    description: service.summary,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | ${COMPANY.brand}`,
      description: service.summary,
      images: [{ url: service.image, alt: service.title }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-white">
      <ServicePageJsonLd service={service} />

      {/* Architectural Editorial Hero */}
      <section className="bg-surface border-b border-slate-900/10 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Minimal Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-slate-500 mb-10"
          >
            <Link href="/" className="hover:text-navy-950">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-navy-950">
              Services
            </Link>
            <span>/</span>
            <span className="text-navy-950 font-semibold">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold">
                {service.category} · {service.userGoal}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-navy-950 tracking-tight leading-[1.08]">
                {service.title}
              </h1>

              <p className="font-serif text-lg sm:text-xl text-navy-900 leading-relaxed">
                {service.tagline}
              </p>

              <p className="text-base text-slate-600 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-3">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="inline-flex items-center gap-2 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white bg-crimson-600 hover:bg-crimson-700 transition-colors"
                >
                  {service.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                    `Hello Elisand, I would like to ask about ${service.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 border border-slate-300 hover:border-navy-950 bg-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-teal-700" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt border border-slate-900/10">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope Ledger + Audience */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-3">
              Scope of Work
            </p>
            <h2 className="font-serif text-3xl font-medium text-navy-950 mb-8">
              What we handle for you
            </h2>
            <ul className="border-t border-slate-900/15 divide-y divide-slate-900/10">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-4 flex items-start gap-3.5 text-base text-slate-800"
                >
                  <Check className="w-4 h-4 text-teal-700 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-navy-950 text-white p-8 sm:p-10 space-y-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
                Who This Serves
              </p>
              <h3 className="font-serif text-2xl font-medium leading-snug">
                Built for real clients in Cape Coast, across Ghana, and abroad.
              </h3>
              <ul className="space-y-3.5 pt-2 border-t border-white/15">
                {service.whoItsFor.map((audience) => (
                  <li key={audience} className="text-sm text-white/85 leading-relaxed">
                    — {audience}
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-100 hover:text-white transition-colors"
                >
                  Start a conversation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Process Strip */}
      <section className="py-16 lg:py-24 bg-surface border-y border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-3">
            Step by Step
          </p>
          <h2 className="font-serif text-3xl font-medium text-navy-950 mb-12">
            How {service.shortTitle.toLowerCase()} works with Elisand
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-slate-900/15">
            {service.process.map((step, i) => (
              <div
                key={step.title}
                className="pt-7 pb-6 lg:pr-8 border-b lg:border-b-0 lg:border-r last:border-r-0 border-slate-900/10 lg:pl-6 first:lg:pl-0"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-crimson-600">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-xl font-medium text-navy-950 mt-3">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Straight Answers (Hairline FAQs) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-3">
            Straight Answers
          </p>
          <h2 className="font-serif text-3xl font-medium text-navy-950 mb-8">
            Common questions
          </h2>
          <FaqAccordion faqs={service.faqs} />
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 lg:py-20 bg-surface border-t border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-baseline justify-between mb-10 border-b border-slate-900/15 pb-4">
            <h2 className="font-serif text-2xl font-medium text-navy-950">
              Other services in the Elisand Group
            </h2>
            <Link
              href="/services"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600"
            >
              All 8 services →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group block"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                  {item.userGoal}
                </p>
                <h3 className="font-serif text-xl font-medium text-navy-950 mt-1.5 group-hover:text-crimson-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
