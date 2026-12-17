import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Phone, MessageCircle } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/elisand";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white border-t border-white/10">
      {/* Editorial Closing CTA Band */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold mb-3">
              Start with an honest conversation
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-white">
              Let us walk the site together.
            </h2>
            <p className="text-white/70 mt-4 text-base leading-relaxed">
              Whether you have a bare plot in Cape Coast, a church committee planning in
              stages, or you are building from abroad—call us or book a visit.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] bg-crimson-600 hover:bg-crimson-700 text-white transition-colors"
            >
              Book a Site Walk
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
                "Hello Elisand, I would like to book a consultation."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] border border-white/25 hover:border-white hover:bg-white/10 text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-teal-100" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 bg-white p-0.5 flex items-center justify-center shrink-0">
              <Image
                src="/images/7.png"
                alt="Elisand Real Estate Co. Ltd."
                width={42}
                height={42}
                className="object-contain"
              />
            </div>
            <div>
              <p className="font-serif text-xl font-medium text-white">Elisand</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/60">
                {COMPANY.name}
              </p>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed max-w-sm">
            {COMPANY.tagline} Ghanaian-owned construction, design, materials, real
            estate, water, and equipment firm based in Cape Coast.
          </p>
          <div className="space-y-2.5 text-sm text-white/80">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-teal-100 mt-0.5 shrink-0" />
              <span>{COMPANY.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-teal-100 shrink-0" />
              <span>
                {COMPANY.phones[0]} / {COMPANY.phones[1]}
              </span>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="lg:col-span-4">
          <h3 className="text-[10px] uppercase tracking-[0.22em] text-white/45 font-semibold mb-4">
            Services
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-white/75">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="hover:text-white transition-colors"
                >
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="lg:col-span-2">
          <h3 className="text-[10px] uppercase tracking-[0.22em] text-white/45 font-semibold mb-4">
            Company
          </h3>
          <ul className="space-y-2.5 text-sm text-white/75">
            <li>
              <Link href="/shop" className="hover:text-white transition-colors text-teal-100 font-medium">
                Sales Shop
              </Link>
            </li>
            <li>
              <Link href="/how-we-work" className="hover:text-white transition-colors">
                How We Work
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-white transition-colors">
                Track Record
              </Link>
            </li>
            <li>
              <Link href="/diaspora" className="hover:text-white transition-colors">
                Diaspora Desk
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About & Credentials
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-white transition-colors">
                Work with Us (Careers)
              </Link>
            </li>
            <li>
              <Link href="/publications" className="hover:text-white transition-colors">
                Publications & Guides
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Leadership */}
        <div className="lg:col-span-2">
          <h3 className="text-[10px] uppercase tracking-[0.22em] text-white/45 font-semibold mb-4">
            Leadership
          </h3>
          <p className="text-sm font-medium text-white">{COMPANY.ceo}</p>
          <p className="text-xs text-white/60 mt-0.5">{COMPANY.ceoTitle}</p>
          <p className="text-xs text-white/55 mt-4 leading-relaxed">
            Operating since {COMPANY.since}
            <br />
            Registered {COMPANY.registered}
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} {COMPANY.name} ({COMPANY.brand}).
          </p>
          <p>Cape Coast, Central Region, Ghana</p>
        </div>
      </div>
    </footer>
  );
}
