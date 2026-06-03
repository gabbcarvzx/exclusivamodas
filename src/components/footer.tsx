import Link from "next/link";
import { Camera, MapPin, MessageCircle } from "lucide-react";

import { makeWhatsAppUrl, siteConfig } from "@/config/site";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/sobre", label: "Sobre a loja" },
  { href: "/contato", label: "Contato" },
];

export function Footer() {
  return (
    <footer className="border-t border-[#222222]/10 bg-[#222222] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <p className="font-serif text-3xl">{siteConfig.name}</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
            Vitrine premium de moda feminina com curadoria de peças para
            mulheres que querem elegância, confiança e estilo em cada detalhe.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase text-[#C9A227]">
            Navegação
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/72 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase text-[#C9A227]">
            Atendimento
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-white/72">
            <a
              href={makeWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <MessageCircle aria-hidden="true" size={16} strokeWidth={1.8} />
              WhatsApp
            </a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-white"
            >
              <Camera aria-hidden="true" size={16} strokeWidth={1.8} />
              @exclusiiva_moda
            </a>
            <a
              href={siteConfig.maps.searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-2 transition hover:text-white"
            >
              <MapPin
                aria-hidden="true"
                size={16}
                strokeWidth={1.8}
                className="mt-0.5 shrink-0"
              />
              <span>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.district}, {siteConfig.address.city} -{" "}
                {siteConfig.address.state}
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/55">
        © {new Date().getFullYear()} Exclusiva Moda Feminina. Todos os direitos
        reservados.
      </div>
    </footer>
  );
}
