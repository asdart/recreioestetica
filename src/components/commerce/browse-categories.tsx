"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const categories = [
  {
    slug: "acido-hialuronico",
    name: "Preenchedor",
    image: "/images/categories/preenchedor.png",
    alt: "Procedimento de preenchimento facial",
  },
  {
    slug: "bioestimuladores",
    name: "Bioestimulador",
    image: "/images/categories/bioestimulador.png",
    alt: "Aplicação de bioestimulador de colágeno",
  },
  {
    slug: "toxina-botulinica",
    name: "Toxina Botulínica",
    image: "/images/categories/toxina-botulinica.png",
    alt: "Aplicação de toxina botulínica",
  },
  {
    slug: "fios-de-pdo",
    name: "Fios de PDO / Sustentação",
    image: "/images/categories/fios-pdo.png",
    alt: "Procedimento com fios de PDO",
  },
  {
    slug: "skincare-profissional",
    name: "Skinbooster",
    image: "/images/categories/skinbooster.png",
    alt: "Tratamento com skinbooster",
  },
  {
    slug: "microcanulas-acessorios",
    name: "Cânulas",
    image: "/images/categories/canulas.png",
    alt: "Microcânulas para procedimentos estéticos",
  },
  {
    slug: "microcanulas-acessorios",
    name: "Anestésico / Enzimático",
    image: "/images/categories/anestesico-enzimatico.png",
    alt: "Produtos anestésicos e enzimáticos",
  },
  {
    slug: "microcanulas-acessorios",
    name: "Acessórios",
    image: "/images/categories/acessorios.png",
    alt: "Acessórios para procedimentos estéticos",
  },
];

export function BrowseCategories() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-category-card]");
    const cardWidth = card?.offsetWidth ?? 577;
    const gap = parseInt(getComputedStyle(el).columnGap || getComputedStyle(el).gap || "24", 10);
    el.scrollBy({ left: direction === "left" ? -(cardWidth + gap) : cardWidth + gap, behavior: "smooth" });
  }, []);

  return (
    <section data-header-theme="dark" className="overflow-visible bg-[#faf9f7] pb-32 pt-16 lg:pt-0 lg:pb-32">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-8 px-5 lg:gap-[72px] lg:px-6">
        {/* Header */}
        <div className="flex flex-col gap-8">
          <h2 className="font-heading text-[36px] leading-10 tracking-[-0.216px] text-[#2b2927] lg:text-[56px] lg:leading-[56px] lg:tracking-[-1.5px]">
            Categorias
          </h2>

          {/* Arrows — desktop only */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#4a4744] text-[#2b2927] transition-colors hover:bg-[#2b2927] hover:text-[#fdfcfb]"
              aria-label="Anterior"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#4a4744] text-[#2b2927] transition-colors hover:bg-[#2b2927] hover:text-[#fdfcfb]"
              aria-label="Próxima"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="-mx-5 lg:mx-0">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto scroll-pl-5 pl-5 pr-5 scrollbar-none lg:gap-6 lg:scroll-pl-0 lg:pl-0 lg:pr-0"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {categories.map((cat, i) => (
              <Link
                key={`${cat.slug}-${cat.name}`}
                href={`/loja?category=${cat.slug}`}
                data-category-card
                className="group flex w-[260px] shrink-0 flex-col gap-2 lg:w-[577px]"
                style={{ scrollSnapAlign: "start" }}
              >
                <div className="relative aspect-[252/189] w-full overflow-hidden rounded-[24px] bg-[#e8e6e1]">
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="(min-width: 1024px) 577px, 260px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    priority={i < 2}
                  />
                </div>

                <span className="font-sans text-base font-normal leading-6 text-[#2b2927]">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
