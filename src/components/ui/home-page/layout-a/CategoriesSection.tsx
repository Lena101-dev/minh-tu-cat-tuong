import type { CmsCategory, CmsSectionHeader } from "@/lib/cms-types";
import { SectionTitle } from "@/components/ui/home-page/SectionTitle";
import { Carousel } from "@/components/ui/home-page/Carousel";
import { CategoryCard1 } from "@/components/ui/cards/category-card/category-1";

interface CategoriesSectionProps {
  data: CmsSectionHeader & { items: CmsCategory[] };
}

export function CategoriesSection({ data }: CategoriesSectionProps) {
  return (
    <section className="container-site py-12 md:py-16">
      <SectionTitle title={data.title} subtitle={data.subtitle} />

      <div className="mt-8">
        <Carousel slidesVisible={6.5} ariaLabel="Danh mục sản phẩm">
          {data.items.map((item) => (
            <CategoryCard1
              key={item.slug}
              category={item}
              href={`/san-pham/${item.slug}`}
            />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
