import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/utils/format-currency";

type ProductCardViewProps = {
  name: string;
  brandName?: string;
  slug: string;
  image: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  showPrice?: boolean;
  shortDescription?: string;
  className?: string;
};

export function ProductCardView({
  name,
  brandName,
  image,
  price,
  compareAtPrice,
  inStock,
  showPrice = true,
  className,
}: ProductCardViewProps) {
  const discountPercent =
    compareAtPrice && compareAtPrice > price
      ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
      : null;

  return (
    <div className={cn("group flex flex-col gap-3 lg:gap-5", className)}>
      {/* Image — Figma _product_list */}
      <div className="relative flex aspect-[434/532] w-full flex-col items-center justify-center overflow-hidden rounded-[24px] bg-[#f5f4f0] p-8 lg:p-16">
        <div className="relative min-h-0 w-full flex-1">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 640px) 166px, (max-width: 1024px) 280px, 434px"
          />
        </div>

        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#faf9f7]/70">
            <span className="font-sans text-xs uppercase tracking-[1.5px] text-[#6a6662]">
              Indisponível
            </span>
          </div>
        )}

        {discountPercent !== null && inStock && (
          <div className="absolute left-2 top-2 rounded-full bg-[#d3cbc1] px-2.5 py-1 lg:left-4 lg:top-4">
            <span className="font-sans text-xs font-semibold leading-5 text-black lg:text-base lg:font-medium lg:leading-6">
              {discountPercent}% OFF
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-3 lg:gap-5">
        {brandName && (
          <p className="hidden font-sans text-xs uppercase tracking-[2px] text-[#6a6662] lg:block">
            {brandName}
          </p>
        )}

        <div className="flex flex-col gap-2 lg:gap-1">
          <h3 className="truncate font-sans text-base font-medium leading-6 text-[#6a6662] lg:overflow-visible lg:whitespace-normal lg:font-heading lg:text-2xl lg:font-normal lg:leading-8 lg:tracking-[-0.2px] lg:text-[#2b2927]">
            {name}
          </h3>

          {showPrice ? (
            <div className="flex flex-col">
              {compareAtPrice && compareAtPrice > price && (
                <span className="font-sans text-sm leading-5 text-[#6a6662] line-through lg:hidden">
                  {formatCurrency(compareAtPrice)}
                </span>
              )}
              <span className="font-sans text-base font-semibold leading-6 text-[#2b2927]">
                {formatCurrency(price)}
              </span>
            </div>
          ) : (
            <p className="font-sans text-xs text-[#bab1a8]">Login p/ ver</p>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[#8f5f54]">
          <ShoppingBag className="h-5 w-5 shrink-0" strokeWidth={1.5} />
          <span className="font-sans text-base font-medium leading-6">
            Add ao Carrinho
          </span>
        </div>
      </div>
    </div>
  );
}
