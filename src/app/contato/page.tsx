import type { Metadata } from "next";
import { Camera, Clock, MapPin, MessageCircle } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { makeWhatsAppUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a Exclusiva Moda Feminina pelo WhatsApp, Instagram ou visite a loja em São Lourenço da Mata - PE.",
};

export default function ContatoPage() {
  return (
    <main className="bg-white pt-[72px]">
      <section className="bg-[#fff8fb] py-16 md:py-24">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Contato"
              title="Atendimento direto para escolher seu próximo look."
              description="Fale pelo WhatsApp, acompanhe novidades no Instagram ou visite a loja no Centro de São Lourenço da Mata."
              align="center"
            />
          </FadeIn>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="luxury-container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <FadeIn>
            <div className="grid gap-4">
              <a
                href={makeWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#222222]/10 bg-white p-6 shadow-[0_18px_50px_rgba(34,34,34,0.05)] transition hover:-translate-y-1 hover:border-[#C9A227]/60"
              >
                <MessageCircle
                  aria-hidden="true"
                  size={28}
                  strokeWidth={1.6}
                  className="text-[#C9A227]"
                />
                <h2 className="mt-5 font-serif text-2xl text-[#222222]">
                  WhatsApp
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#5d5258]">
                  Tire dúvidas sobre peças, tamanhos, disponibilidade e novas
                  coleções.
                </p>
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#222222]/10 bg-white p-6 shadow-[0_18px_50px_rgba(34,34,34,0.05)] transition hover:-translate-y-1 hover:border-[#C9A227]/60"
              >
                <Camera
                  aria-hidden="true"
                  size={28}
                  strokeWidth={1.6}
                  className="text-[#C9A227]"
                />
                <h2 className="mt-5 font-serif text-2xl text-[#222222]">
                  Instagram
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#5d5258]">
                  Veja provadores, bastidores, looks do dia e lançamentos em
                  primeira mão.
                </p>
              </a>

              <div className="rounded-lg border border-[#222222]/10 bg-white p-6 shadow-[0_18px_50px_rgba(34,34,34,0.05)]">
                <Clock
                  aria-hidden="true"
                  size={28}
                  strokeWidth={1.6}
                  className="text-[#C9A227]"
                />
                <h2 className="mt-5 font-serif text-2xl text-[#222222]">
                  Horários
                </h2>
                <div className="mt-3 space-y-2 text-sm leading-6 text-[#5d5258]">
                  {siteConfig.hours.map((hour) => (
                    <p key={hour}>{hour}</p>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="overflow-hidden rounded-lg border border-[#222222]/10 bg-white shadow-[0_18px_60px_rgba(34,34,34,0.06)]">
              <iframe
                title="Mapa da Exclusiva Moda Feminina"
                src={siteConfig.maps.embedUrl}
                className="h-[420px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <div className="flex items-start gap-3">
                    <MapPin
                      aria-hidden="true"
                      size={22}
                      strokeWidth={1.7}
                      className="mt-1 text-[#C9A227]"
                    />
                    <div>
                      <h2 className="font-serif text-2xl text-[#222222]">
                        {siteConfig.address.street}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-[#5d5258]">
                        {siteConfig.address.district},{" "}
                        {siteConfig.address.city} - {siteConfig.address.state}
                        <br />
                        {siteConfig.address.reference}
                      </p>
                    </div>
                  </div>
                </div>
                <ButtonLink
                  href={siteConfig.maps.searchUrl}
                  variant="secondary"
                  icon={<MapPin aria-hidden="true" size={17} />}
                >
                  Abrir mapa
                </ButtonLink>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
