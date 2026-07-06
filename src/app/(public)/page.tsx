import Image from "next/image";
import { PromoTicker } from "@/components/commerce/promo-ticker";
import { FeaturedProducts } from "@/components/commerce/featured-products";
import { BrowseCategories } from "@/components/commerce/browse-categories";
import { ProductShowcase } from "@/components/commerce/product-showcase";
import { HomeFaq } from "@/components/commerce/home-faq";
import { AboutBanner } from "@/components/commerce/about-banner";
import { HeroContent } from "@/components/hero/hero-content";
import { mockProducts } from "@/mocks";

const featuredProducts = mockProducts.filter((p) => p.featured);
const fillerProducts = mockProducts.filter((p) => p.categoryId === "cat-2");
const skincareProducts = mockProducts.filter((p) => p.categoryId === "cat-5");
const showcaseProduct = fillerProducts[0];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section data-header-theme="light" className="relative isolate flex items-center justify-center min-h-[600px] md:min-h-[800px] lg:min-h-[948px] -mt-[72px]">
        {/* Background image + overlay — clipped independently so dropdown is not cut off */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/Fotografia de Beleza.png"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-[rgba(43,41,39,0.72)]" />
        </div>

        {/* Content */}
        <div className="relative z-20 flex w-full max-w-[1360px] flex-col items-center justify-center px-6 py-12">
          <HeroContent />
        </div>
      </section>

      {/* Promo Ticker */}
      <PromoTicker />

      {/* Featured Products */}
      <FeaturedProducts products={featuredProducts} />

      {/* Browse by Category */}
      <BrowseCategories />

      {/* Product Showcase — Preenchedores */}
      {showcaseProduct && (
        <ProductShowcase
          image="/images/Fotografia de Beleza-2.png"
          imageAlt="Tratamento estético profissional com preenchedores"
          product={showcaseProduct}
          accentColor="#faeee9"
          imagePosition="left"
        />
      )}

      {/* Skinboosters */}
      <FeaturedProducts
        title="Skinboosters"
        subtitle="Hidratação profunda e biorevitalização para uma pele radiante."
        products={skincareProducts}
        categorySlug="skincare-profissional"
      />

      {/* About Banner */}
      <AboutBanner />

      {/* FAQ */}
      <HomeFaq />
    </>
  );
}
