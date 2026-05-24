import Image from "next/image";
import Link from "next/link";
import type { CmsNewProductItem } from "@/lib/cms-types";
import { buttonVariants } from "@/components/ui/button";

interface NewProductCardMainProductProps {
  item: CmsNewProductItem;
}

/**
 * §5 — Main product card (left, 6 cols on lg+).
 * Vertical: image (4:5) on top, then title + body + primary CTA button.
 *
 * NO price / rating / cart — story + CTA only. Use ProductCard if you need
 * commerce features (those live in §1 and §4 only).
 */
export function NewProductCardMainProduct({
  item,
}: NewProductCardMainProductProps) {
  return (
    <article className="group flex h-full flex-col rounded-card bg-white shadow-s border border-black-50 overflow-hidden transition-shadow hover:shadow-m">
      <div className="product-card-image-frame aspect-news w-full rounded-b-none">
        {item.image.url ? (
          <Image
            src={item.image.url}
            alt={item.image.alt ?? item.title}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        ) : null}
      </div>

      <div className="flex flex-col gap-2 p-6">
        <h2 className="text-body1 font-bold text-gradient-brand">
          {item.title}
        </h2>
        {item.subtitle ? (
          <p className="line-clamp-3 text-body2 text-body">{item.subtitle}</p>
        ) : null}
        <Link
          href={item.href}
          className={buttonVariants({ variant: "primary", size: "lg" }) + " mt-2 self-start"}
        >
          {item.ctaLabel}
        </Link>
      </div>
    </article>
  );
}
