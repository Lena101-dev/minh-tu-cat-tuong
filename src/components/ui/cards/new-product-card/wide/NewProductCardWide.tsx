import Image from "next/image";
import Link from "next/link";
import type { CmsNewProductItem } from "@/lib/cms-types";

interface NewProductCardWideProps {
  item: CmsNewProductItem;
}

/**
 * §5 — Wide horizontal card (right column, row 1). 40/60 split.
 * Title + body + CTA link arrow.
 */
export function NewProductCardWide({ item }: NewProductCardWideProps) {
  return (
    <article className="group flex flex-row rounded-card bg-white shadow-s border border-black-50 overflow-hidden transition-shadow hover:shadow-m">
      <div className="product-card-image-frame aspect-square w-2/5 shrink-0 rounded-r-none">
        {item.image.url ? (
          <Image
            src={item.image.url}
            alt={item.image.alt ?? item.title}
            fill
            sizes="(min-width: 1024px) 20vw, 40vw"
            className="object-cover"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col justify-center gap-2 p-6">
        <h3 className="line-clamp-2 text-body1 font-bold text-title">
          {item.title}
        </h3>
        {item.subtitle ? (
          <p className="line-clamp-3 text-body2 text-body">{item.subtitle}</p>
        ) : null}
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
