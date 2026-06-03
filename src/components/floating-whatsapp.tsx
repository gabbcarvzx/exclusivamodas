"use client";

import { MessageCircle } from "lucide-react";

import { makeWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={makeWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Exclusiva Moda Feminina no WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_48px_rgba(37,211,102,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_58px_rgba(37,211,102,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
    >
      <MessageCircle aria-hidden="true" size={25} strokeWidth={1.9} />
    </a>
  );
}
