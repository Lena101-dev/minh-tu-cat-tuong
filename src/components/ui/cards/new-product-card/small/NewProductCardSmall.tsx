import Image from "next/image";
import Link from "next/link";
import type { CmsNewProductItem } from "@/lib/cms-types";

interface NewProductCardSmallProps {
  item: CmsNewProductItem;
}

/**
 * §5 — Small vertical card (right column, row 2 ×2). 1:1 image,
 * title + link CTA only.
 */
export function NewProductCardSmall({ item }: NewProductCardSmallProps) {
  return (
    <article className="group flex h-full flex-col rounded-card bg-white shadow-s border border-black-50 overflow-hidden transition-shadow hover:shadow-m">
      <div className="product-card-image-frame aspect-news w-full rounded-b-none">
        {item.image.url ? (
          <Image
            src={item.image.url}
            alt={item.image.alt ?? item.title}
            fill
            sizes="(min-width: 1024px) 15vw, 40vw"
            className="object-cover"
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="line-clamp-2 text-body1 font-bold text-title">
          {item.title}
        </h3>
        <Link
          href={item.href}
          className="inline-flex items-center gap-1 text-body2 font-medium text-primary hover:text-primary-dark"
        >
          {item.ctaLabel}
          <span aria-hidden>→</span>
        </Link>
      </div>
    </article>
  );
}
