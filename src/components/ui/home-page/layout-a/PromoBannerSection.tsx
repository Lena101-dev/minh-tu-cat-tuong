import type { CmsPromoBanner } from "@/lib/cms-types";
import { PromoBanner } from "@/components/ui/promo-banner";

interface PromoBannerSectionProps {
  banner: CmsPromoBanner;
}

export function PromoBannerSection({ banner }: PromoBannerSectionProps) {
  return (
    <section className="container-site py-8 md:py-12">
      <PromoBanner banner={banner} />
    </section>
  );
}
