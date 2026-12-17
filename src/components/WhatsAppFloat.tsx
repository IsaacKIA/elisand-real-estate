"use client";

import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/elisand";

export function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
        "Hello Elisand, I have a question about building or property in Ghana."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Elisand on WhatsApp"
      className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-5 py-3 bg-navy-950 hover:bg-teal-700 text-white text-xs font-semibold uppercase tracking-[0.14em] border border-white/15 shadow-[0_14px_34px_rgba(7,21,68,0.28)] transition-all"
    >
      <MessageCircle className="w-4 h-4 text-teal-100" />
      <span>WhatsApp Desk</span>
    </a>
  );
}
