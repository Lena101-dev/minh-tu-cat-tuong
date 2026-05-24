import Image from "next/image";
import Link from "next/link";
import type { CmsHero } from "@/lib/cms-types";
import { buttonVariants } from "@/components/ui/button";

interface HeroSectionProps {
  hero: CmsHero;
}

/**
 * Layout B hero variant (stats strip below the hero — see HomeLayoutB).
 * Same CMS contract as Layout A's hero; markup differs.
 */
export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="container-site py-16 md:py-24">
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

        <div className="relative aspect-product-card overflow-hidden rounded-card-lg bg-gradient-brand">
          {hero.image?.url ? (
            <Image
              src={hero.image.url}
              alt={hero.image.alt ?? hero.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-on-inverse/70">
              <span className="text-meta uppercase tracking-widest">
                Hero image
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
