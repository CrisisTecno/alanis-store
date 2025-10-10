export interface Product {
  productImg: string;
  overlayImg?: string;
  title: string;
  subtitle: string;
  notes: string[];
  code: string;
  productName: string;
  size: string;
  price: number;
  currency?: string;
    description?: string;
}

export async function fetchProducts(): Promise<Product[]> {
  const { default: products } = await import("../data/products.json");
  await new Promise((r) => setTimeout(r, 120));
  return products as Product[];
}

export async function getAllProducts(): Promise<Product[]> {
  const { default: products } = await import("../data/products.json");
  // Puedes ordenar por código o cualquier otra métrica si lo necesitas
  return products as Product[];
}

// Búsqueda flexible por nombre, código o substring
export function findProductIndex(products: Product[], query: string): number {
  if (!query) return -1;
  const q = query.trim().toLowerCase();
  return products.findIndex((p) => {
    const haystack = [
      p.productName,
      p.title,
      p.subtitle,
      p.code,
      ...(p.notes || []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}