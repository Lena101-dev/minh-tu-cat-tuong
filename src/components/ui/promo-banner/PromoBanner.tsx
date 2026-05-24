import Image from "next/image";
import Link from "next/link";
import type { CmsPromoBanner } from "@/lib/cms-types";
import { buttonVariants } from "@/components/ui/button";

interface PromoBannerProps {
  banner: CmsPromoBanner;
}

export function PromoBanner({ banner }: PromoBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-card-lg aspect-promo-banner">
      {banner.image?.url ? (
        <Image
          src={banner.image.url}
          alt={banner.image.alt ?? banner.title}
          fill
          sizes="100vw"
          className="object-cover"
          priority={false}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-brand" aria-hidden />
      )}

      <div className="absolute inset-0 flex flex-col items-start justify-center gap-4 bg-inverse-surface/40 p-8 md:p-12">
        <h2 className="text-h2 max-sm:text-h3 font-bold text-on-inverse">
          {banner.title}
        </h2>
        {banner.subtitle ? (
          <p className="max-w-xl text-body2 text-on-inverse">{banner.subtitle}</p>
        ) : null}
        {banner.href && banner.ctaLabel ? (
          <Link
            href={banner.href}
            className={buttonVariants({ variant: "primary", size: "lg" })}
          >
            {banner.ctaLabel}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
