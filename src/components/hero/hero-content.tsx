"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { HeroSearch } from "./hero-search";

export function HeroContent() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.classList.add("is-visible");
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-entrance relative z-20 flex w-full max-w-[600px] flex-col items-center gap-8 text-center lg:gap-12"
    >
      {/* Headline + subtitle */}
      <div className="flex w-full flex-col items-center gap-4 text-center lg:gap-8">
        <h1 className="hero-stagger w-full !font-heading !text-[2.75rem] !font-normal !leading-[3rem] tracking-[-0.5px] text-white lg:!text-[clamp(2.5rem,5vw,4rem)] lg:!leading-[1.0625]">
          <span className="hero-word block">Produtos para</span>
          <span className="hero-word block">
            estética com confiança profissional.
          </span>
        </h1>

        <p className="hero-fade w-full font-sans text-lg leading-7 text-[#f5f4f0]/60">
          Nós conectamos profissionais da área a marcas, produtos e suporte
          especializado para uma compra mais segura, técnica e eficiente.
        </p>
      </div>

      {/* Mobile CTA — search lives in the header on mobile */}
      <Link
        href="/loja"
        className="hero-fade inline-flex items-center justify-center rounded-full bg-[#6a6662] px-6 py-3 font-sans text-base tracking-[0.4px] text-[#fdfcfb] transition-colors hover:bg-[#787570] lg:hidden"
      >
        Ver produtos
      </Link>

      {/* Search pill CTA — desktop only */}
      <div className="hidden w-full lg:block">
        <HeroSearch />
      </div>
    </div>
  );
}
