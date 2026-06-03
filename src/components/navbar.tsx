"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";

import { makeWhatsAppUrl, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#222222]/10 bg-white/88 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-xl leading-none text-[#222222] md:text-2xl"
          onClick={() => setIsOpen(false)}
        >
          Exclusiva
          <span className="block text-xs font-semibold uppercase text-[#C9A227]">
            Moda Feminina
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-semibold uppercase text-[#5d5258] transition hover:text-[#222222]",
                pathname === link.href && "text-[#222222]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da Exclusiva Moda Feminina"
            className="inline-flex size-11 items-center justify-center rounded-sm border border-[#222222]/10 text-[#222222] transition hover:border-[#F6B7CC] hover:bg-[#F9D5E2]"
          >
            <Camera aria-hidden="true" size={18} strokeWidth={1.8} />
          </a>
          <a
            href={makeWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#222222] bg-[#222222] px-4 text-sm font-semibold uppercase text-white transition hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#222222]"
          >
            <MessageCircle aria-hidden="true" size={17} strokeWidth={1.8} />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-sm border border-[#222222]/10 text-[#222222] md:hidden"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? (
            <X aria-hidden="true" size={20} strokeWidth={1.8} />
          ) : (
            <Menu aria-hidden="true" size={20} strokeWidth={1.8} />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-t border-[#222222]/10 bg-white px-4 py-5 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-sm px-3 py-3 text-sm font-semibold uppercase text-[#5d5258]",
                    pathname === link.href && "bg-[#F9D5E2] text-[#222222]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={makeWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#222222] px-4 text-sm font-semibold uppercase text-white"
              >
                <MessageCircle aria-hidden="true" size={17} strokeWidth={1.8} />
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
