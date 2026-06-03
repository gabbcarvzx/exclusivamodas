import Image from "next/image";
import {
  BadgeCheck,
  Camera,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { FadeIn } from "@/components/fade-in";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { makeWhatsAppUrl, siteConfig } from "@/config/site";
import { featuredProducts, popularProducts } from "@/lib/products";

const heroImage =
  "https://images.unsplash.com/photo-1767439567342-15fcbae8fdf8?auto=format&fit=crop&w=1800&q=88";

const editorialImages = [
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1520975661595-6453be3f7070?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",
];

const collectionHighlights = [
  "Vestidos com caimento elegante para eventos, trabalho e momentos especiais.",
  "Conjuntos femininos pensados para versatilidade e presença visual.",
  "Blusas, shorts e novidades escolhidos para compor looks completos.",
];

const benefits = [
  {
    icon: Sparkles,
    title: "Curadoria exclusiva",
    description:
      "Peças selecionadas com foco em qualidade, acabamento e estilo atual.",
  },
  {
    icon: Heart,
    title: "Atendimento próximo",
    description:
      "Orientacao para encontrar o look certo para seu momento e sua rotina.",
  },
  {
    icon: BadgeCheck,
    title: "Compra com confiança",
    description:
      "Catálogo claro, comunicação direta e vitrine pensada para decisão rápida.",
  },
  {
    icon: Truck,
    title: "Facilidade local",
    description:
      "Loja no centro de São Lourenço da Mata, ao lado da Casa do Nordeste.",
  },
];

const testimonials = [
  {
    name: "Marina A.",
    text: "As peças têm um acabamento lindo e o atendimento me ajudou a escolher um look que ficou perfeito.",
  },
  {
    name: "Beatriz S.",
    text: "Sempre encontro novidades elegantes. A loja tem uma selecao que parece de boutique grande.",
  },
  {
    name: "Camila R.",
    text: "Gostei muito da experiência pelo WhatsApp. Fui atendida rápido e com muito cuidado.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-screen items-center overflow-hidden pt-[72px]">
        <Image
          src={heroImage}
          alt="Editorial de moda feminina da Exclusiva Moda Feminina"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.94)_0%,rgba(255,255,255,0.74)_44%,rgba(255,255,255,0.2)_100%)]" />
        <div className="luxury-container relative z-10 w-full py-20">
          <FadeIn className="max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase text-[#C9A227]">
              {siteConfig.name}
            </p>
            <h1 className="font-serif text-5xl leading-[1.02] text-[#222222] md:text-7xl">
              Moda feminina que valoriza sua essência.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4f464a] md:text-xl">
              Looks exclusivos para mulheres que desejam elegância, confiança e
              estilo em cada detalhe.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/catalogo">Ver Catálogo</ButtonLink>
              <ButtonLink
                href={makeWhatsAppUrl()}
                variant="secondary"
                icon={<MessageCircle aria-hidden="true" size={17} />}
              >
                Falar no WhatsApp
              </ButtonLink>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.15}
            className="mt-14 grid max-w-3xl gap-3 sm:grid-cols-3"
          >
            {["Curadoria boutique", "Novidades selecionadas", "Atendimento feminino"].map(
              (item) => (
                <div
                  key={item}
                  className="border-l border-[#C9A227] bg-white/68 px-4 py-3 text-sm font-semibold uppercase text-[#222222] backdrop-blur"
                >
                  {item}
                </div>
              )
            )}
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="luxury-container">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <FadeIn>
              <SectionHeading
                eyebrow="Destaques da coleção"
                title="Uma curadoria pensada para vestir presença."
                description="A Exclusiva Moda Feminina combina peças versáteis, elegantes e atuais em uma vitrine que ajuda você a visualizar looks completos antes de falar com a loja."
              />
            </FadeIn>
            <FadeIn delay={0.12}>
              <div className="grid gap-4">
                {collectionHighlights.map((highlight, index) => (
                  <div
                    key={highlight}
                    className="grid grid-cols-[44px_1fr] gap-4 border-t border-[#222222]/10 pt-5"
                  >
                    <span className="font-serif text-3xl text-[#C9A227]">
                      0{index + 1}
                    </span>
                    <p className="text-base leading-7 text-[#5d5258]">
                      {highlight}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredProducts.slice(0, 3).map((product, index) => (
              <FadeIn key={product.id} delay={index * 0.08}>
                <ProductCard product={product} priority={index === 0} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff8fb] py-20 md:py-28">
        <div className="luxury-container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <FadeIn>
              <SectionHeading
                eyebrow="Produtos mais procurados"
                title="Peças favoritas para montar looks com confiança."
                description="Sem carrinho e sem fricção: escolha a peça, envie interesse no WhatsApp e receba atendimento personalizado."
              />
            </FadeIn>
            <FadeIn delay={0.1}>
              <ButtonLink href="/catalogo" variant="secondary">
                Ver catálogo completo
              </ButtonLink>
            </FadeIn>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularProducts.slice(0, 4).map((product, index) => (
              <FadeIn key={product.id} delay={index * 0.07}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Beneficios da loja"
              title="Experiência de boutique, atendimento direto e seleção premium."
              description="A vitrine digital reforça confiança, aproxima a cliente da loja e transforma interesse em conversa qualificada no WhatsApp."
              align="center"
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <FadeIn key={benefit.title} delay={index * 0.06}>
                  <div className="h-full rounded-lg border border-[#222222]/10 bg-white p-6 shadow-[0_18px_50px_rgba(34,34,34,0.05)]">
                    <Icon
                      aria-hidden="true"
                      size={28}
                      strokeWidth={1.6}
                      className="text-[#C9A227]"
                    />
                    <h3 className="mt-6 font-serif text-2xl text-[#222222]">
                      {benefit.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#5d5258]">
                      {benefit.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#222222] py-20 text-white md:py-28">
        <div className="luxury-container">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <FadeIn>
              <p className="mb-3 text-xs font-semibold uppercase text-[#C9A227]">
                Instagram preview
              </p>
              <h2 className="font-serif text-3xl leading-tight md:text-5xl">
                Um olhar editorial para as novidades da semana.
              </h2>
              <p className="mt-5 text-base leading-7 text-white/70">
                Acompanhe os bastidores, provadores, composições e lançamentos
                no Instagram oficial da loja.
              </p>
              <ButtonLink
                href={siteConfig.instagramUrl}
                variant="light"
                className="mt-8"
                icon={<Camera aria-hidden="true" size={17} />}
              >
                Ver Instagram
              </ButtonLink>
            </FadeIn>
            <div className="grid grid-cols-2 gap-3 md:gap-5">
              {editorialImages.map((image, index) => (
                <FadeIn key={image} delay={index * 0.06}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-white/10">
                    <Image
                      src={image}
                      alt="Preview editorial da Exclusiva Moda Feminina"
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover transition duration-700 hover:scale-105"
                    />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Clientes"
              title="Confiança construída em cada atendimento."
              description="A percepção premium nasce do cuidado: escolha das peças, conversa clara e experiência consistente do catálogo até a loja."
              align="center"
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.name} delay={index * 0.08}>
                <div className="h-full rounded-lg border border-[#222222]/10 bg-white p-6 shadow-[0_18px_50px_rgba(34,34,34,0.05)]">
                  <div className="flex gap-1 text-[#C9A227]">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        aria-hidden="true"
                        size={16}
                        fill="currentColor"
                        strokeWidth={1.4}
                      />
                    ))}
                  </div>
                  <p className="mt-6 text-base leading-7 text-[#4f464a]">
                    “{testimonial.text}”
                  </p>
                  <p className="mt-5 text-sm font-semibold uppercase text-[#222222]">
                    {testimonial.name}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fff8fb] py-20 md:py-28">
        <div className="luxury-container">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <FadeIn>
              <SectionHeading
                eyebrow="Localizacao"
                title="Visite a loja no Centro de São Lourenço da Mata."
                description={`${siteConfig.address.street}, ${siteConfig.address.district}. ${siteConfig.address.reference}.`}
              />
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={siteConfig.maps.searchUrl}
                  variant="primary"
                  icon={<MapPin aria-hidden="true" size={17} />}
                >
                  Abrir mapa
                </ButtonLink>
                <ButtonLink
                  href={makeWhatsAppUrl()}
                  variant="secondary"
                  icon={<MessageCircle aria-hidden="true" size={17} />}
                >
                  Falar no WhatsApp
                </ButtonLink>
              </div>
            </FadeIn>
            <FadeIn delay={0.12}>
              <div className="overflow-hidden rounded-lg border border-[#222222]/10 bg-white shadow-[0_18px_60px_rgba(34,34,34,0.06)]">
                <iframe
                  title="Mapa da Exclusiva Moda Feminina"
                  src={siteConfig.maps.embedUrl}
                  className="h-[360px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-[#F6B7CC] py-16 md:py-20">
        <div className="luxury-container">
          <FadeIn className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold uppercase text-[#222222]/70">
              Atendimento direto
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#222222] md:text-5xl">
              Encontre seu próximo look com uma curadoria feita para você.
            </h2>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/catalogo">Explorar catálogo</ButtonLink>
              <ButtonLink
                href={makeWhatsAppUrl()}
                variant="secondary"
                icon={<MessageCircle aria-hidden="true" size={17} />}
              >
                Chamar no WhatsApp
              </ButtonLink>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
