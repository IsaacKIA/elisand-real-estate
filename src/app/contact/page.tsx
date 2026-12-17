import Image from "next/image";
import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
import { COMPANY } from "@/data/elisand";
import { ContactForm } from "@/components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Book a Site Walk",
  description:
    "Visit Elisand Real Estate Co. Ltd. off CCTU Road in Cape Coast, call us directly, or chat on WhatsApp to book a site walk or request a quote.",
};

export default function ContactPage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Cinematic Photographic Hero */}
      <section className="relative bg-navy-950 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-home.jpg"
            alt="Elisand Cape Coast residential build"
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/88 to-navy-950/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
              Start with an honest conversation
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]">
              Let us walk the site together.
            </h1>
            <div className="w-12 h-[2px] bg-crimson-500" />
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Visit our Cape Coast office off CCTU Road, call us directly, or send your
              project details below.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5">
            <div className="bg-navy-950 text-white p-8 sm:p-10 space-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-teal-100 font-semibold">
                  Cape Coast Office
                </p>
                <h2 className="font-serif text-2xl font-medium mt-1">
                  {COMPANY.name}
                </h2>
                <p className="text-xs text-white/60 mt-0.5">{COMPANY.brand}</p>
              </div>

              <div className="space-y-4 text-sm text-white/85 pt-2 border-t border-white/15">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-teal-100 mt-1 shrink-0" />
                  <span>{COMPANY.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-teal-100 mt-1 shrink-0" />
                  <div className="space-y-1">
                    {COMPANY.phones.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/\s+/g, "")}`}
                        className="block hover:text-white font-medium"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-teal-100 mt-1 shrink-0" />
                  <span>Monday – Saturday · Site visits by appointment</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15">
                <a
                  href={`https://wa.me/${COMPANY.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-5 bg-teal-700 hover:bg-teal-600 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Message Us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
