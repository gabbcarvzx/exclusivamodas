import type { Metadata } from "next";

import { CatalogGallery } from "@/components/catalog-gallery";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Catálogo digital da Exclusiva Moda Feminina com vestidos, conjuntos, blusas, shorts e novidades selecionadas.",
};

export default function CatalogoPage() {
  return (
    <main className="bg-white pt-[72px]">
      <section className="bg-[#fff8fb] py-12 md:py-16">
        <div className="luxury-container">
          <FadeIn>
            <SectionHeading
              eyebrow="Catálogo"
              title="Vitrine selecionada para escolher com calma e falar no WhatsApp."
              description="A loja não funciona como ecommerce. Cada peça abre uma conversa direta para confirmar disponibilidade, tamanho e combinações."
              align="center"
            />
          </FadeIn>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="luxury-container">
          <FadeIn>
            <CatalogGallery products={products} />
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
