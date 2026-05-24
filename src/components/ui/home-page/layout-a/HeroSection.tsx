import Link from "next/link";
import type { CmsHero } from "@/lib/cms-types";
import { buttonVariants } from "@/components/ui/button";
import { HeroImageSlider } from "@/components/ui/home-page/HeroImageSlider";
import Image from "next/image";

interface HeroSectionProps {
  hero: CmsHero;
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="container-site py-16 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          {hero.eyebrow ? (
            <p className="text-meta font-semibold uppercase tracking-widest text-primary">
              {hero.eyebrow}
            </p>
          ) : null}
          <h1 className="text-h1 font-bold text-title">{hero.title}</h1>
          {hero.description ? (
            <p className="max-w-lg text-body2 text-body">{hero.description}</p>
          ) : null}
          <div className="mt-2 flex flex-wrap gap-3">
            {hero.primaryCta ? (
              <Link
                href={hero.primaryCta.href}
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                {hero.primaryCta.label}
              </Link>
            ) : null}
            {hero.secondaryCta ? (
              <Link
                href={hero.secondaryCta.href}
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                {hero.secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>

        <div className="relative aspect-product-card overflow-hidden rounded-card-lg bg-placeholder">
          {(hero.images?.length ?? 0) > 0 ? (
            <HeroImageSlider images={hero.images!} title={hero.title} />
          ) : hero.image?.url ? (
            <Image
              src={hero.image.url}
              alt={hero.image.alt ?? hero.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
