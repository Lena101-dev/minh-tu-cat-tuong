import Link from "next/link";
import type { CmsNewsItem, CmsSectionHeader } from "@/lib/cms-types";
import { SectionTitle } from "@/components/ui/home-page/SectionTitle";
import { Carousel } from "@/components/ui/home-page/Carousel";
import { NewsCard } from "@/components/ui/cards/news-card";

interface NewsEventsSectionProps {
  data: CmsSectionHeader & { items: CmsNewsItem[] };
}

export function NewsEventsSection({ data }: NewsEventsSectionProps) {
  return (
    <section className="container-site py-12 md:py-16">
      <SectionTitle
        title={data.title}
        subtitle={data.subtitle}
        action={
          <Link
            href="/tin-tuc"
            className="text-body2 font-medium text-primary hover:text-primary-dark"
          >
            Xem tất cả →
          </Link>
        }
      />

      <div className="mt-8 hidden grid-cols-4 gap-8 lg:grid">
        {data.items.slice(0, 4).map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>

      <div className="mt-8 lg:hidden">
        <Carousel slidesVisible={1.3} ariaLabel="Tin tức">
          {data.items.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
