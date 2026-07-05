"use client";

import Link from "next/link";
import type { Product } from "@/types";
import { mockBrands } from "@/mocks";
import { ProductCardView } from "@/components/product/product-card-view";

type FeaturedProductCardProps = {
  product: Product;
};

export function FeaturedProductCard({ product }: FeaturedProductCardProps) {
  const brand = mockBrands.find((b) => b.id === product.brandId);

  return (
    <Link href={`/loja/${product.slug}`} className="block w-[280px] shrink-0">
      <ProductCardView
        name={product.name}
        brandName={brand?.name}
        slug={product.slug}
        image={product.images[0]?.url ?? "/images/placeholder.svg"}
        price={product.price}
        compareAtPrice={product.compareAtPrice}
        inStock={product.inStock}
      />
    </Link>
  );
}
