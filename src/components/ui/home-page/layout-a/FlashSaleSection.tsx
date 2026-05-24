import Link from "next/link";
import type { CmsProduct, CmsSectionHeader } from "@/lib/cms-types";
import { SectionTitle } from "@/components/ui/home-page/SectionTitle";
import { Carousel } from "@/components/ui/home-page/Carousel";
import { ProductCard } from "@/components/ui/cards/product-card";

interface FlashSaleSectionProps {
  data: CmsSectionHeader & { products: CmsProduct[] };
}

export function FlashSaleSection({ data }: FlashSaleSectionProps) {
  return (
    <section className="container-site py-12 md:py-16">
      <SectionTitle
        title={data.title}
        subtitle={data.subtitle}
        action={
          <Link
            href="/san-pham"
            className="text-body2 font-medium text-primary hover:text-primary-dark"
          >
            Xem tất cả →
          </Link>
        }
      />

      <div className="mt-8">
        <Carousel
          slidesVisible={5.5}
          autoPlayMs={4000}
          ariaLabel="Sản phẩm bán chạy"
        >
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
