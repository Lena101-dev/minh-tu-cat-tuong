import Image from "next/image";
import Link from "next/link";
import type { CmsProduct } from "@/lib/cms-types";
import { formatPriceVnd } from "@/lib/format-price";
import { ProductCardActions } from "./ProductCardActions";
import { ProductCardCartButton } from "./ProductCardCartButton";

interface ProductCardProps {
  product: CmsProduct;
}

function resolvePrice(value?: number, formatted?: string) {
  if (formatted) return formatted;
  if (typeof value === "number") return formatPriceVnd(value);
  return undefined;
}

function StarRow({
  rating = 0,
  reviewCount,
}: {
  rating?: number;
  reviewCount?: number;
}) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-1">
      <div
        className="flex text-highlight"
        aria-label={`Đánh giá ${rating} trên 5`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={i < rounded ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>
      {typeof reviewCount === "number" ? (
        <span className="text-meta text-muted">({reviewCount})</span>
      ) : null}
    </div>
  );
}

/**
 * ProductCard — §1 Flash sale + §4 Product grid.
 *
 * Hover: toàn bộ card có shadow + border Grey-50 + bg-white.
 * Image frame chỉ clip ảnh, không có shadow riêng.
 */
export function ProductCard({ product }: ProductCardProps) {
  const priceLabel = resolvePrice(product.price, product.priceFormatted);
  const originalPriceLabel = resolvePrice(
    product.originalPrice,
    product.originalPriceFormatted,
  );

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className="product-card-shell group hover:product-card-shell-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="product-card-image-frame aspect-product-card">
        {product.image.url ? (
          <Image
            src={product.image.url}
            alt={product.image.alt ?? product.title}
            fill
            sizes="(min-width: 1024px) 18vw, 50vw"
            className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
        ) : null}

        {typeof product.discountPercent === "number" &&
        product.discountPercent > 0 ? (
          <span className="absolute left-2 top-2 inline-flex items-center rounded bg-highlight px-2 py-0.5 text-meta font-semibold text-highlight-foreground">
            -{product.discountPercent}%
          </span>
        ) : null}

        <ProductCardActions
          productId={product.id}
          productTitle={product.title}
          className="absolute right-2 top-2 z-10 flex flex-col gap-2"
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-body3 font-semibold text-title">
            {product.title}
          </h3>
          <ProductCardCartButton
            product={product}
            className="product-card-icon-btn text-primary hover:product-card-icon-btn-hover hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          />
        </div>

        {priceLabel ? (
          <div className="flex items-center gap-2">
            <span className="text-body3 font-bold text-red">{priceLabel}</span>
            {originalPriceLabel ? (
              <span className="text-meta text-muted line-through">
                {originalPriceLabel}
              </span>
            ) : null}
          </div>
        ) : null}

        {typeof product.rating === "number" ? (
          <StarRow rating={product.rating} reviewCount={product.reviewCount} />
        ) : null}
      </div>
    </Link>
  );
}
