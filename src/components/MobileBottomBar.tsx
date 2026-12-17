"use client";

import Link from "next/link";
import { Phone, MessageCircle, ShoppingBag, Calendar } from "lucide-react";
import { COMPANY } from "@/data/elisand";

export function MobileBottomBar() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-2 shadow-[0_-8px_24px_rgba(7,21,68,0.08)]">
      <div className="grid grid-cols-4 gap-1">
        <a
          href={`tel:${COMPANY.phones[0].replace(/\s+/g, "")}`}
          className="flex flex-col items-center justify-center py-1.5 text-navy-950 hover:text-crimson-600 transition-colors"
        >
          <Phone className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-semibold tracking-wide uppercase">Call</span>
        </a>
        <a
          href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
            "Hello Elisand, I would like to discuss a building or property project."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 text-teal-700 hover:text-teal-600 transition-colors"
        >
          <MessageCircle className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-semibold tracking-wide uppercase">WhatsApp</span>
        </a>
        <Link
          href="/shop"
          className="flex flex-col items-center justify-center py-1.5 text-navy-950 hover:text-crimson-600 transition-colors"
        >
          <ShoppingBag className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-semibold tracking-wide uppercase">Shop</span>
        </Link>
        <Link
          href="/contact"
          className="flex flex-col items-center justify-center py-1.5 bg-crimson-600 text-white rounded-sm"
        >
          <Calendar className="w-4 h-4 mb-1" />
          <span className="text-[10px] font-semibold tracking-wide uppercase">Site Walk</span>
        </Link>
      </div>
    </div>
  );
}
