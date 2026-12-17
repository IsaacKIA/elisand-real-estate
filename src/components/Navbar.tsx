"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ArrowRight, Menu, X, Phone } from "lucide-react";
import {
  COMPANY,
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceItem,
} from "@/data/elisand";

const ABOUT_WHO_WE_ARE = [
  { href: "/about#overview", label: "Company Overview", desc: "Our Cape Coast story since 2010" },
  { href: "/about#vision", label: "Vision, Mission & Goals", desc: "Where Elisand is going next" },
  { href: "/about#leadership", label: "Leadership & People", desc: "Ing. Elisha Donkor & our teams" },
  { href: "/how-we-work", label: "How We Work", desc: "Staged building & written scopes" },
  { href: "/about#values", label: "Our Values & Commitments", desc: "What you can hold us to in writing" },
];

const ABOUT_IMPACT_LINKS = [
  { href: "/about#community", label: "Community & Training", desc: "Donkese Festival, UCC & interns" },
  { href: "/about#credentials", label: "Corporate Credentials", desc: "Incorporation, TCC, SSNIT & GhIE" },
  { href: "/careers", label: "Work with Us (Careers)", desc: "Open roles, artisans & internships" },
  { href: "/publications", label: "Publications & Guides", desc: "Building guides & company dossiers" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeMenu, setActiveMenu] = useState<"about" | "services" | null>(null);
  const [hoveredService, setHoveredService] = useState<ServiceItem>(SERVICES[0]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<"about" | "services" | null>("services");
  const [scrolled, setScrolled] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openMenu = (menu: "about" | "services") => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setActiveMenu(menu);
  };

  const scheduleClose = () => {
    closeTimeout.current = setTimeout(() => setActiveMenu(null), 160);
  };

  const directLinks = [
    { href: "/shop", label: "Sales Shop" },
    { href: "/projects", label: "Projects" },
    { href: "/diaspora", label: "Diaspora" },
    { href: "/publications", label: "Publications" },
  ];

  const isAboutActive =
    pathname.startsWith("/about") ||
    pathname.startsWith("/careers") ||
    pathname.startsWith("/how-we-work");

  const isTransparent = isHome && !scrolled && !activeMenu && !mobileOpen;

  return (
    <header
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-50 w-full transition-all duration-300 ${
        isTransparent
          ? "bg-gradient-to-b from-navy-950/80 via-navy-950/35 to-transparent border-b border-white/15"
          : "bg-white/98 backdrop-blur-md border-b border-slate-200/90 shadow-[0_6px_28px_rgba(7,21,68,0.06)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3.5 group shrink-0">
            <div className="relative w-11 h-11 bg-white p-0.5 border border-slate-200/80 flex items-center justify-center shrink-0">
              <Image
                src="/images/7.png"
                alt="Elisand Real Estate Co. Ltd."
                width={44}
                height={44}
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <span
                className={`block font-serif text-xl font-semibold tracking-tight transition-colors ${
                  isTransparent ? "text-white" : "text-navy-950"
                }`}
              >
                Elisand
              </span>
              <span
                className={`block text-[10px] uppercase tracking-[0.22em] font-medium transition-colors ${
                  isTransparent ? "text-white/75" : "text-slate-500"
                }`}
              >
                Cape Coast · Since 2010
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            {/* About Us Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => openMenu("about")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu((v) => (v === "about" ? null : "about"))
                }
                aria-expanded={activeMenu === "about"}
                className={`px-3.5 py-2 text-[13px] font-medium tracking-wide inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isTransparent
                    ? "text-white/90 hover:text-white"
                    : activeMenu === "about" || isAboutActive
                    ? "text-crimson-600"
                    : "text-slate-800 hover:text-navy-900"
                }`}
              >
                About Us
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "about" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* Services Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => openMenu("services")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveMenu((v) => (v === "services" ? null : "services"))
                }
                aria-expanded={activeMenu === "services"}
                className={`px-3.5 py-2 text-[13px] font-medium tracking-wide inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isTransparent
                    ? "text-white/90 hover:text-white"
                    : activeMenu === "services" || pathname.startsWith("/services")
                    ? "text-crimson-600"
                    : "text-slate-800 hover:text-navy-900"
                }`}
              >
                What We Do
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {directLinks.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    isTransparent
                      ? active
                        ? "text-white underline underline-offset-8 decoration-crimson-500"
                        : "text-white/85 hover:text-white"
                      : active
                      ? "text-crimson-600"
                      : "text-slate-800 hover:text-navy-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={`tel:${COMPANY.phones[0].replace(/\s+/g, "")}`}
              className={`text-xs font-medium tracking-wide inline-flex items-center gap-1.5 transition-colors ${
                isTransparent
                  ? "text-white/85 hover:text-white"
                  : "text-slate-600 hover:text-navy-950"
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              {COMPANY.phones[0]}
            </a>
            <Link
              href="/contact"
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all inline-flex items-center gap-2 ${
                isTransparent
                  ? "bg-white text-navy-950 hover:bg-surface"
                  : "bg-crimson-600 text-white hover:bg-crimson-700"
              }`}
            >
              Book a Site Walk
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`lg:hidden p-2 transition-colors ${
              isTransparent ? "text-white" : "text-navy-950"
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* DESKTOP ABOUT US MEGA MENU */}
      <AnimatePresence>
        {activeMenu === "about" && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseEnter={() => openMenu("about")}
            onMouseLeave={scheduleClose}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-[0_28px_70px_rgba(7,21,68,0.14)]"
          >
            <div className="max-w-7xl mx-auto px-8 py-10">
              <div className="grid grid-cols-12 gap-10">
                {/* Col 1: Who We Are */}
                <div className="col-span-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 pb-3 mb-3 border-b border-slate-200">
                    01 / Who We Are
                  </p>
                  <ul className="space-y-1">
                    {ABOUT_WHO_WE_ARE.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setActiveMenu(null)}
                          className="group block py-2.5 px-2 -mx-2 hover:bg-surface transition-colors"
                        >
                          <span className="block text-sm font-semibold text-navy-950 group-hover:text-crimson-600 transition-colors">
                            {item.label}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5">
                            {item.desc}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Col 2: Trust, Careers & Publications */}
                <div className="col-span-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 pb-3 mb-3 border-b border-slate-200">
                    02 / People, Careers & Insights
                  </p>
                  <ul className="space-y-1">
                    {ABOUT_IMPACT_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setActiveMenu(null)}
                          className="group block py-2.5 px-2 -mx-2 hover:bg-surface transition-colors"
                        >
                          <span className="block text-sm font-semibold text-navy-950 group-hover:text-crimson-600 transition-colors">
                            {item.label}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5">
                            {item.desc}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Col 3: Editorial Company Spotlight */}
                <div className="col-span-4 border-l border-slate-200 pl-8 flex flex-col justify-between">
                  <div>
                    <div className="relative h-40 w-full overflow-hidden bg-surface mb-4">
                      <Image
                        src="/images/site-supervision.jpg"
                        alt="Elisand engineering leadership on site"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                      Cape Coast · Since {COMPANY.since}
                    </p>
                    <h4 className="font-serif text-xl font-medium text-navy-950 mt-1">
                      Building with Integrity. Delivering with Excellence.
                    </h4>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      Led by {COMPANY.ceo}, Elisand employs local artisans, trains
                      architectural interns, and builds to finish.
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <Link
                      href="/careers"
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-crimson-600 hover:text-crimson-700"
                    >
                      Work with Us
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/how-we-work"
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-medium text-slate-500 hover:text-navy-950"
                    >
                      How We Work →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DESKTOP SERVICES ("WHAT WE DO") MEGA MENU */}
      <AnimatePresence>
        {activeMenu === "services" && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseEnter={() => openMenu("services")}
            onMouseLeave={scheduleClose}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-[0_28px_70px_rgba(7,21,68,0.14)]"
          >
            <div className="max-w-7xl mx-auto px-8 py-10">
              <div className="grid grid-cols-12 gap-10">
                <div className="col-span-8 grid grid-cols-3 gap-8">
                  {SERVICE_CATEGORIES.map((category, catIdx) => {
                    const items = SERVICES.filter((s) => s.category === category);
                    return (
                      <div key={category}>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 pb-3 mb-3 border-b border-slate-200">
                          0{catIdx + 1} / {category}
                        </p>
                        <ul className="space-y-1">
                          {items.map((service) => {
                            const isSelected = hoveredService.slug === service.slug;
                            return (
                              <li key={service.slug}>
                                <Link
                                  href={`/services/${service.slug}`}
                                  onMouseEnter={() => setHoveredService(service)}
                                  onClick={() => setActiveMenu(null)}
                                  className={`group block py-2.5 px-2 -mx-2 transition-colors ${
                                    isSelected ? "bg-surface" : "hover:bg-surface/60"
                                  }`}
                                >
                                  <span
                                    className={`block text-sm font-semibold transition-colors ${
                                      isSelected
                                        ? "text-crimson-600"
                                        : "text-navy-950 group-hover:text-crimson-600"
                                    }`}
                                  >
                                    {service.shortTitle}
                                  </span>
                                  <span className="block text-xs text-slate-500 mt-0.5">
                                    {service.userGoal}
                                  </span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                <div className="col-span-4 border-l border-slate-200 pl-8 flex flex-col justify-between">
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-surface mb-4">
                      <Image
                        src={hoveredService.image}
                        alt={hoveredService.title}
                        fill
                        className="object-cover object-top transition-transform duration-700"
                      />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-teal-700 font-semibold">
                      {hoveredService.category}
                    </p>
                    <h4 className="font-serif text-xl font-semibold text-navy-950 mt-1">
                      {hoveredService.title}
                    </h4>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {hoveredService.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <Link
                      href={`/services/${hoveredService.slug}`}
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-crimson-600 hover:text-crimson-700"
                    >
                      Explore service
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/services"
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-medium text-slate-500 hover:text-navy-950"
                    >
                      All 8 services →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Width Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-200 max-h-[80vh] overflow-y-auto"
          >
            <div className="px-5 py-6 space-y-4">
              {/* Mobile About Accordion */}
              <div className="border-b border-slate-200 pb-4">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection((v) => (v === "about" ? null : "about"))
                  }
                  className="w-full py-2 flex items-center justify-between text-left font-serif text-xl font-semibold text-navy-950"
                >
                  <span>About Us</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSection === "about" ? "rotate-180 text-crimson-600" : ""
                    }`}
                  />
                </button>
                {mobileSection === "about" && (
                  <div className="mt-2 divide-y divide-slate-100">
                    {[...ABOUT_WHO_WE_ARE, ...ABOUT_IMPACT_LINKS].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-2.5 flex items-center justify-between text-sm font-medium text-navy-950"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile What We Do Accordion */}
              <div className="border-b border-slate-200 pb-4">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection((v) => (v === "services" ? null : "services"))
                  }
                  className="w-full py-2 flex items-center justify-between text-left font-serif text-xl font-semibold text-navy-950"
                >
                  <span>What We Do</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSection === "services" ? "rotate-180 text-crimson-600" : ""
                    }`}
                  />
                </button>
                {mobileSection === "services" && (
                  <div className="mt-3 space-y-4">
                    {SERVICE_CATEGORIES.map((category) => (
                      <div key={category}>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 mb-2">
                          {category}
                        </p>
                        <div className="divide-y divide-slate-100">
                          {SERVICES.filter((s) => s.category === category).map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="py-2.5 flex items-center justify-between text-sm font-medium text-navy-950"
                            >
                              <span>{s.shortTitle}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Direct Pages */}
              <div className="divide-y divide-slate-100">
                {directLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3.5 flex items-center justify-between font-serif text-lg font-medium text-navy-950"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
