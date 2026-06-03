import Image from "next/image";
import type { Metadata } from "next";
import { BadgeCheck, Heart, Sparkles } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { makeWhatsAppUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Sobre a loja",
  description:
    "Conheça a história da Exclusiva Moda Feminina, uma loja com curadoria de moda, atendimento personalizado e peças cuidadosamente selecionadas.",
};

const values = [
  {
    icon: Sparkles,
    title: "Curadoria com intenção",
    description:
      "Cada peça entra na vitrine por ter potencial real de compor looks bonitos, atuais e vendáveis.",
  },
  {
    icon: Heart,
    title: "Atendimento personalizado",
    description:
      "A cliente recebe orientação para combinar estilo pessoal, ocasião e conforto.",
  },
  {
    icon: BadgeCheck,
    title: "Experiencia confiavel",
    description:
      "Do catálogo ao WhatsApp, a marca comunica clareza, cuidado e profissionalismo.",
  },
];

export default function SobrePage() {
  return (
    <main className="bg-white pt-[72px]">
      <section className="py-16 md:py-24">
        <div className="luxury-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <FadeIn>
            <p className="mb-4 text-xs font-semibold uppercase text-[#C9A227]">
              Sobre a loja
            </p>
            <h1 className="font-serif text-4xl leading-tight text-[#222222] md:text-6xl">
              Uma boutique feminina criada para valorizar presença, beleza e
              confiança.
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#5d5258]">
              A {siteConfig.name} nasceu para atender mulheres que querem se
              vestir bem sem perder tempo entre opções confusas. A loja une
              curadoria, atendimento próximo e peças cuidadosamente selecionadas
              para transformar o ato de escolher um look em uma experiência
              simples, elegante e segura.
            </p>
            <ButtonLink href={makeWhatsAppUrl()} className="mt-8">
              Falar com a loja
            </ButtonLink>
          </FadeIn>
          <FadeIn delay={0.12}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#F9D5E2]">
              <Image
                src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1200&q=85"
                alt="Editorial da Exclusiva Moda Feminina"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#fff8fb] py-16 md:py-24">
        <div className="luxury-container">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <FadeIn>
              <SectionHeading
                eyebrow="Historia de marca"
                title="Moda feminina com olhar de detalhe."
                description="A proposta da loja é traduzir tendências em peças usáveis, bonitas e alinhadas ao dia a dia da mulher real: trabalho, encontros, eventos, momentos especiais e rotina."
              />
            </FadeIn>
            <FadeIn delay={0.12}>
              <div className="space-y-6 text-base leading-8 text-[#5d5258]">
                <p>
                  Em vez de vender apenas roupas, a Exclusiva Moda Feminina
                  entrega possibilidades de imagem. Vestidos, conjuntos, blusas
                  e shorts são escolhidos para criar composições com harmonia,
                  caimento e personalidade.
                </p>
                <p>
                  O atendimento foi pensado para ser direto e humano. A cliente
                  pode navegar pelo catálogo, escolher a peça que chamou atenção
                  e iniciar uma conversa para tirar dúvidas, confirmar
                  disponibilidade e receber sugestões de combinação.
                </p>
                <p>
                  Essa experiência fortalece a confiança, reduz indecisão e
                  posiciona a loja como uma marca feminina moderna, nao apenas
                  como um ponto de venda local.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Diferenciais"
              title="O cuidado que sustenta uma marca premium."
              align="center"
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <FadeIn key={value.title} delay={index * 0.08}>
                  <div className="h-full rounded-lg border border-[#222222]/10 bg-white p-7 shadow-[0_18px_50px_rgba(34,34,34,0.05)]">
                    <Icon
                      aria-hidden="true"
                      size={30}
                      strokeWidth={1.6}
                      className="text-[#C9A227]"
                    />
                    <h2 className="mt-6 font-serif text-2xl text-[#222222]">
                      {value.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-[#5d5258]">
                      {value.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
