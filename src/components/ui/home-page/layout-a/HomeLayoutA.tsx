import type { HomeLayoutACmsData } from "@/lib/cms-types";
import { HeroSection } from "./HeroSection";
import { FlashSaleSection } from "./FlashSaleSection";
import { CategoriesSection } from "./CategoriesSection";
import { PromoBannerSection } from "./PromoBannerSection";
import { ProductListSection } from "./ProductListSection";
import { NewProductsSection } from "./NewProductsSection";
import { NewsEventsSection } from "./NewsEventsSection";

interface HomeLayoutAProps {
  data: HomeLayoutACmsData;
}

/**
 * Home Layout A — ONLY consumed by trang chủ 1 (`src/app/page.tsx`).
 *
 * The `home-page/layout-a/*` folder must not be imported by trang chủ 2 or
 * any other route. Trang chủ 2 builds its own composition under
 * `home-page/layout-b/*`.
 */
export function HomeLayoutA({ data }: HomeLayoutAProps) {
  return (
    <>
      <HeroSection hero={data.hero} />
      <FlashSaleSection data={data.flashSale} />
      <CategoriesSection data={data.categories} />
      {data.promoBanner ? (
        <PromoBannerSection banner={data.promoBanner} />
      ) : null}
      <ProductListSection data={data.productList} />
      <NewProductsSection data={data.newProducts} />
      <NewsEventsSection data={data.news} />
    </>
  );
}
