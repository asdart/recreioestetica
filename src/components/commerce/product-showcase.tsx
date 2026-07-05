"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types";

type ProductShowcaseProps = {
  image: string;
  imageAlt: string;
  product: Product;
  accentColor?: string;
  imagePosition?: "left" | "right";
};

export function ProductShowcase({
  image,
  imageAlt,
  product,
  accentColor = "#faeee9",
  imagePosition = "left",
}: ProductShowcaseProps) {
  const price = product.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const productImage = product.images[0]?.url ?? "/images/placeholder.svg";
  const productImageAlt = product.images[0]?.alt ?? product.name;

  return (
    <section data-header-theme="dark" className="bg-[#faf9f7] p-5 lg:relative lg:h-screen lg:overflow-x-clip lg:p-0">
      {/* Mobile — Figma 358:4520 */}
      <div className="overflow-hidden rounded-[24px] lg:hidden">
        <Link
          href={`/loja/${product.slug}`}
          className="group flex flex-col items-center px-6 py-8"
          style={{ backgroundColor: accentColor }}
        >
          <div className="flex w-full max-w-[280px] flex-col items-center gap-4">
            <div className="relative h-[234px] w-[176px] overflow-hidden rounded-[16px]">
              <Image
                src={productImage}
                alt={productImageAlt}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                sizes="176px"
                priority
              />
            </div>

            <div className="flex w-full flex-col items-center gap-4">
              <div className="flex flex-col items-center gap-2 text-center text-[#2b2927]">
                <p className="font-sans text-[20px] font-normal leading-8 tracking-[-0.6px]">
                  {product.name}
                </p>
                <p className="font-sans text-base font-semibold leading-6">
                  {price}
                </p>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[#8f5f54]">
                <ShoppingBag className="h-5 w-5 shrink-0" strokeWidth={1.5} />
                <span className="font-sans text-base font-medium leading-6">
                  Add ao Carrinho
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Desktop */}
      <div
        className={`hidden lg:flex lg:min-h-[920px] ${
          imagePosition === "right" ? "lg:flex-row-reverse" : "lg:flex-row"
        }`}
      >
        {/* Editorial image */}
        <div className="relative aspect-auto w-1/2 min-h-[920px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover object-right"
            sizes="50vw"
            priority
          />
        </div>

        {/* Accent panel with featured product */}
        <div
          className="relative flex w-1/2 items-center justify-center px-[135px] py-[85px]"
          style={{ backgroundColor: accentColor }}
        >
          {/* Decorative arc */}
          <div className="pointer-events-none absolute left-[60%] top-[25%] h-[128px] w-[128px]">
            <svg
              preserveAspectRatio="none"
              width="100%"
              height="100%"
              overflow="visible"
              style={{ display: "block" }}
              viewBox="0 0 128 128"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.43051e-06 128C42.6667 42.6667 85.3333 42.6667 128 128"
                stroke="#4A4744"
                strokeOpacity="0.1"
                strokeWidth="1.28"
              />
            </svg>
          </div>

          <Link
            href={`/loja/${product.slug}`}
            className="group flex w-full max-w-[384px] flex-col items-center gap-5"
          >
            <div className="relative h-[512px] w-full overflow-hidden">
              <Image
                src={productImage}
                alt={productImageAlt}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                sizes="384px"
              />
            </div>

            <div className="flex w-[280px] flex-col items-center gap-4">
              <div className="flex flex-col items-center gap-2 text-[#2b2927]">
                <p className="font-sans text-[20px] font-normal leading-[32px] tracking-[-0.6px]">
                  {product.name}
                </p>
                <p className="font-sans text-[16px] font-semibold leading-[24px]">
                  {price}
                </p>
              </div>

              <div className="flex items-center gap-2 text-[#2b2927] transition-colors duration-200 group-hover:text-[#4a4744]">
                <ShoppingBag
                  className="h-[14px] w-[14px] shrink-0"
                  strokeWidth={1.5}
                />
                <span className="font-sans text-[12px] font-normal uppercase tracking-[1.65px]">
                  Adicionar ao Carrinho
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
