import Link from "next/link";
import type { CmsProduct, CmsSectionHeader } from "@/lib/cms-types";
import { SectionTitle } from "@/components/ui/home-page/SectionTitle";
import { ProductCard } from "@/components/ui/cards/product-card";

interface ProductListSectionProps {
  data: CmsSectionHeader & { products: CmsProduct[] };
}

export function ProductListSection({ data }: ProductListSectionProps) {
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

      <div className="mt-8 -mx-3 grid grid-cols-2 gap-x-4 gap-y-6 px-3 pb-3 pt-1 md:grid-cols-3 lg:grid-cols-5">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
