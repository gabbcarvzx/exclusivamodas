import catalog from "@/data/products.json";

export type ProductCategory =
  | "Vestidos"
  | "Conjuntos"
  | "Blusas"
  | "Shorts"
  | "Novidades";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  featured: boolean;
  popular: boolean;
  isNew: boolean;
};

export type ProductFilter = "Todos" | ProductCategory;

export const productFilters: ProductFilter[] = [
  "Todos",
  "Vestidos",
  "Conjuntos",
  "Blusas",
  "Shorts",
  "Novidades",
];

export const products = catalog.products as Product[];
export const featuredProducts = products.filter((product) => product.featured);
export const popularProducts = products.filter((product) => product.popular);
