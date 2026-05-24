import type { CmsNewProductsSection } from "@/lib/cms-types";
import { SectionTitle } from "@/components/ui/home-page/SectionTitle";
import {
  NewProductCardMainProduct,
  NewProductCardWide,
  NewProductCardSmall,
} from "@/components/ui/cards/new-product-card";

interface NewProductsSectionProps {
  data: CmsNewProductsSection;
}

/**
 * §5 — Sản phẩm mới.
 *
 * Desktop (`lg+`): grid 12 cols, 6 + 6 split.
 *   - left:  NewProductCardMainProduct (full height)
 *   - right: NewProductCardWide (row 1) + 2× NewProductCardSmall (row 2)
 *
 * Mobile / tablet (`< lg`): vertical stack — main → wide → 2 smalls
 *   (2 smalls go 1 col on `<sm`, 2 cols from `sm+`).
 *
 * Gap between EVERY new-product card = 32px (`gap-new-products`).
 * NO ProductCard here; that family lives in §1 and §4 only.
 */
export function NewProductsSection({ data }: NewProductsSectionProps) {
  return (
    <section className="container-site py-12 md:py-16">
      <SectionTitle title={data.title} subtitle={data.subtitle} />

      <div className="mt-8 grid grid-cols-12 gap-new-products">
        <div className="col-span-12 lg:col-span-6">
          <NewProductCardMainProduct item={data.mainProduct} />
        </div>

        <div className="col-span-12 flex flex-col gap-new-products lg:col-span-6">
          <NewProductCardWide item={data.wide} />
          <div className="grid grid-cols-1 gap-new-products sm:grid-cols-2">
            {data.smalls.map((item) => (
              <NewProductCardSmall key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
