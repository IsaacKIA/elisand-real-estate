import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COMPANY, PROJECTS, COMMITMENTS, HOME_FAQS } from "@/data/elisand";
import { SHOP_ITEMS, formatShopPrice } from "@/data/shop";
import { EditorialHero } from "@/components/EditorialHero";
import { ServicesEditorialIndex } from "@/components/ServicesEditorialIndex";
import { StagedBuildingExplorer } from "@/components/StagedBuildingExplorer";
import { ClientProfileSwitcher } from "@/components/ClientProfileSwitcher";
import { DiasporaReportPreview } from "@/components/DiasporaReportPreview";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ArchitecturalReveal } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqJsonLd } from "@/components/JsonLd";

export default function HomePage() {
  const shopShowcase = [
    SHOP_ITEMS[0], // Serviced Land Plot (land.png)
    SHOP_ITEMS[4], // 3-Bed Bungalow
    SHOP_ITEMS[6], // 6" Solid Blocks
    SHOP_ITEMS[9], // Concrete Mixer Hire/Sale
  ];

  const [leadProject, ...otherProjects] = PROJECTS.filter((p) => p.featured);

  return (
    <div className="flex flex-col">
      {/* 1. FULL-BLEED INTERACTIVE ARCHITECTURAL HERO */}
      <EditorialHero />

      {/* 2. THE REALITY WE BUILD IN (Warm Stone Editorial Statement — Zero Boxes) */}
      <section className="bg-surface py-20 lg:py-28 border-b border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-4">
                  01 — The Ghana We Build In
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-navy-950 leading-[1.12] tracking-tight">
                  Most builders open with promises. We start with the truth.
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                  Across Ghana, more than <strong>2.1 million houses stand unfinished</strong>
                  —not because families lack vision, but because material costs move fast,
                  plans outgrow budgets, and contractors disappear when funding pauses.
                  A good firm must do more than build fast. It must{" "}
                  <strong className="text-navy-950">
                    plan around the money, protect the budget, and finish.
                  </strong>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-900/15">
                  <div>
                    <p className="font-serif text-3xl font-medium text-navy-950">
                      Since 2010
                    </p>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Operating in Cape Coast; registered as Elisand Real Estate Co. Ltd.
                      in 2019.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-medium text-navy-950">
                      In-House Blocks
                    </p>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Direct block production & materials supply for tighter strength and
                      cost control.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-medium text-crimson-600">
                      In Writing
                    </p>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Every scope, milestone, delay notice, and variation order is agreed
                      on paper.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Human & Urban Visual Triptych */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-6 relative aspect-[16/10] overflow-hidden bg-surface-alt group">
                <Image
                  src="/images/City%20view.png"
                  alt="Growing coastal urban development in West Africa"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 text-white text-xs sm:text-sm font-medium">
                  Cities are growing fast — urbanisation is projected to pass 72% by 2050.
                </p>
              </div>
              <div className="md:col-span-3 relative aspect-[4/4] md:aspect-auto overflow-hidden bg-surface-alt group">
                <Image
                  src="/images/New%20House%20for%20family.png"
                  alt="Happy Ghanaian couple holding new house keys"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 text-white text-xs font-medium">
                  Keys in hand — built to finish.
                </p>
              </div>
              <div className="md:col-span-3 relative aspect-[4/4] md:aspect-auto overflow-hidden bg-surface-alt group">
                <Image
                  src="/images/Own%20a%20property%20now.png"
                  alt="Couple celebrating moving into their finished home"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 text-white text-xs font-medium">
                  Peace of mind on moving day.
                </p>
              </div>
            </div>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 3. INTERACTIVE 01–08 SERVICES INDEX (Hover/Tap Photo Reveal) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-3">
                  02 — What We Do
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-navy-950 tracking-tight leading-[1.1]">
                  One accountable firm from bare plot to finished property.
                </h2>
              </div>
              <Link
                href="/services"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600 inline-flex items-center gap-2 shrink-0"
              >
                Overview of all 8 services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <ServicesEditorialIndex />
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 4. CURATED SALES SHOP CATALOGUE (Magazine Layout, Swipeable on Mobile) */}
      <section className="bg-surface py-20 lg:py-28 border-y border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-3">
                  03 — Elisand Sales & Supply Shop
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 tracking-tight">
                  Verified land, modern homes, cured blocks & site equipment.
                </h2>
              </div>
              <Link
                href="/shop"
                className="px-6 py-3.5 bg-navy-950 hover:bg-navy-900 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 shrink-0 transition-colors"
              >
                Open Full Shop (GH₵ / $ / £)
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Horizontal swipe on mobile, crisp 4-column editorial catalogue on desktop */}
            <div className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-visible no-scrollbar pb-2 lg:pb-0 snap-x snap-mandatory">
              {shopShowcase.map((item) => (
                <Link
                  key={item.id}
                  href="/shop"
                  className="group min-w-[270px] sm:min-w-[300px] lg:min-w-0 snap-start flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt mb-4">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 text-navy-950 text-[10px] font-semibold uppercase tracking-[0.14em]">
                      {item.listingType}
                    </span>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-teal-700 font-semibold">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-lg font-medium text-navy-950 mt-1 group-hover:text-crimson-600 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold text-navy-900 mt-2">
                    {formatShopPrice(item.priceGHS, "GHS")}{" "}
                    <span className="text-xs font-normal text-slate-500">
                      · {item.unit}
                    </span>
                  </p>
                </Link>
              ))}
            </div>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 5. SELECTED WORKS (Asymmetrical Feature + 2-Up Editorial Gallery) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-3">
                  04 — Selected Track Record
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 tracking-tight">
                  Proof matters more than promises.
                </h2>
              </div>
              <Link
                href="/projects"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600 inline-flex items-center gap-2 shrink-0"
              >
                View all projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Lead Asymmetrical Feature: C.O.P Great Faith Assembly */}
            {leadProject && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-slate-200">
                <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-surface">
                  <Image
                    src={leadProject.image}
                    alt={leadProject.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-crimson-600 font-semibold">
                    {leadProject.status} · {leadProject.year} · {leadProject.location}
                  </p>
                  <h3 className="font-serif text-3xl font-medium text-navy-950 leading-snug">
                    {leadProject.title}
                  </h3>
                  <p className="text-slate-600 text-base leading-relaxed">
                    {leadProject.summary}
                  </p>
                  <p className="text-xs text-slate-500 pt-2">
                    Client: <span className="text-navy-950 font-medium">{leadProject.client}</span>
                  </p>
                </div>
              </div>
            )}

            {/* Supporting 2-Up Editorial Projects */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-12">
              {otherProjects.map((project) => (
                <article key={project.id} className="group">
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface mb-5">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                    {project.status} · {project.year} · {project.location}
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-navy-950 mt-1.5">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-xl">
                    {project.summary}
                  </p>
                </article>
              ))}
            </div>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 6. STAGED BUILDING BLUEPRINT + PLOT-TO-KEYS TRANSFORMATION */}
      <section className="bg-surface py-20 lg:py-28 border-y border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <ArchitecturalReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
              <div className="lg:col-span-7">
                <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-3">
                  05 — From Bare Plot to Handover
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-navy-950 tracking-tight leading-[1.1]">
                  One steady team from the first survey peg to the front door key.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <Link
                  href="/how-we-work"
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-950 hover:text-crimson-600 inline-flex items-center gap-2"
                >
                  Open our Interactive Build Planner
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <BeforeAfterSlider />
          </ArchitecturalReveal>

          <ArchitecturalReveal>
            <div className="max-w-2xl mb-10 pt-4">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-navy-950 tracking-tight">
                Build in four protected stages—and finish each stage properly.
              </h3>
              <p className="text-slate-600 mt-2.5 text-base leading-relaxed">
                Select each stage below to see how we seal and sign off your structure so
                a pause in funding never leaves an exposed, deteriorating building.
              </p>
            </div>
            <StagedBuildingExplorer />
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 7. DIASPORA & HONEST REPORTING SPLIT */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold">
                  06 — Building from Abroad
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 tracking-tight leading-[1.12]">
                  See your site clearly—even from 5,000 miles away.
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  Whether you are in Cape Coast, Accra, London, or Houston, you should
                  never rely on hearsay to know what happened to your money. Every stage
                  comes with dated photographs, written cost tracking, and live video
                  walks whenever you ask.
                </p>

                <ul className="space-y-2.5 pt-2 border-t border-slate-200">
                  {COMMITMENTS.slice(0, 4).map((item) => (
                    <li
                      key={item}
                      className="text-sm text-navy-950 font-medium pt-1.5"
                    >
                      — {item}
                    </li>
                  ))}
                </ul>

                <div className="pt-4 flex flex-wrap gap-4">
                  <Link
                    href="/diaspora"
                    className="px-6 py-3.5 bg-navy-950 hover:bg-navy-900 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
                  >
                    Visit Diaspora Desk
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/how-we-work"
                    className="px-6 py-3.5 border border-slate-300 hover:border-navy-950 text-navy-950 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                  >
                    All 7 Commitments
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <DiasporaReportPreview />
              </div>
            </div>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 8. WHO WE SERVE */}
      <section className="bg-surface py-20 lg:py-28 border-y border-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <div className="max-w-2xl mb-12">
              <p className="text-[11px] uppercase tracking-[0.22em] text-crimson-600 font-semibold mb-3">
                07 — Who We Serve
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 tracking-tight">
                Different budgets, different goals—one steady standard.
              </h2>
            </div>
            <ClientProfileSwitcher />
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 9. CEO LETTER SPREAD */}
      <section className="bg-navy-950 text-white py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold mb-6">
              A Word from Our CEO
            </p>
            <blockquote className="font-serif text-2xl sm:text-4xl font-normal text-white leading-[1.3] tracking-tight">
              “We started in 2010 with one idea: that a well-built house or building
              should not depend on who you know. We built Elisand to be the firm you can
              call when you only have a plot and a dream—and still trust when you are
              handing over keys, a church door, or a water tap.”
            </blockquote>
            <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg font-medium text-white">
                  {COMPANY.ceo}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-white/60 mt-0.5">
                  {COMPANY.ceoTitle} · {COMPANY.name}
                </p>
              </div>
              <Link
                href="/about"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-100 hover:text-white inline-flex items-center gap-2"
              >
                Our People & Credentials
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </ArchitecturalReveal>
        </div>
      </section>

      {/* 10. STRAIGHT ANSWERS (Clean Hairline FAQs) */}
      <section className="bg-white py-20 lg:py-28">
        <FaqJsonLd faqs={HOME_FAQS} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitecturalReveal>
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-700 font-semibold mb-3">
              Straight Answers
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-navy-950 tracking-tight mb-10">
              Common questions before you start
            </h2>
            <FaqAccordion faqs={HOME_FAQS} />
          </ArchitecturalReveal>
        </div>
      </section>
    </div>
  );
}
