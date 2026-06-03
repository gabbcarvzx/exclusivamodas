"use client";

import { useMemo, useState } from "react";

import { productFilters, type Product, type ProductFilter } from "@/lib/products";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/product-card";

type CatalogGalleryProps = {
  products: Product[];
};

export function CatalogGallery({ products }: CatalogGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>("Todos");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "Todos") {
      return products;
    }

    if (activeFilter === "Novidades") {
      return products.filter((product) => product.isNew);
    }

    return products.filter((product) => product.category === activeFilter);
  }, [activeFilter, products]);

  return (
    <div className="space-y-10">
      <div className="flex gap-2 overflow-x-auto border-y border-[#222222]/10 py-4">
        {productFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={cn(
              "min-h-11 shrink-0 rounded-sm border px-4 text-sm font-semibold uppercase transition duration-300",
              activeFilter === filter
                ? "border-[#222222] bg-[#222222] text-white"
                : "border-[#222222]/10 bg-white text-[#222222] hover:border-[#F6B7CC] hover:bg-[#F9D5E2]"
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 2}
          />
        ))}
      </div>
    </div>
  );
}
