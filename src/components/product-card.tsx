import Image from "next/image";
import { MessageCircle } from "lucide-react";

import { siteConfig, makeWhatsAppUrl } from "@/config/site";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-[#222222]/10 bg-white shadow-[0_18px_60px_rgba(34,34,34,0.06)] transition duration-500 hover:-translate-y-1 hover:border-[#C9A227]/50">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F9D5E2]">
        <Image
          src={product.image}
          alt={`${product.name} da ${siteConfig.name}`}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
          priority={priority}
        />
        {product.isNew ? (
          <span className="absolute left-4 top-4 rounded-sm bg-white px-3 py-2 text-[11px] font-semibold uppercase text-[#222222] shadow-sm">
            Novidade
          </span>
        ) : null}
      </div>
      <div className="space-y-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase text-[#C9A227]">
            {product.category}
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-tight text-[#222222]">
            {product.name}
          </h3>
        </div>
        <p className="min-h-[72px] text-sm leading-6 text-[#5d5258]">
          {product.description}
        </p>
        <a
          href={makeWhatsAppUrl(siteConfig.whatsapp.productMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#222222] bg-[#222222] px-4 py-3 text-sm font-semibold uppercase text-white transition duration-300 hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-[#222222] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A227]"
        >
          <MessageCircle aria-hidden="true" size={17} strokeWidth={1.8} />
          Tenho Interesse
        </a>
      </div>
    </article>
  );
}
