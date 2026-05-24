"use client";

import type { MouseEvent } from "react";

interface ProductCardActionsProps {
  productId: string;
  productTitle: string;
  className?: string;
  iconButtonClassName?: string;
  onWishlist?: (id: string) => void;
  onQuickView?: (id: string) => void;
}

/**
 * Vertical stack of wishlist (♥) + quick-view (👁) icon buttons positioned
 * absolutely over the ProductCard image. ALWAYS vertical — never inline.
 *
 * Clicks stop propagation so they don't trigger the parent <Link>.
 */
export function ProductCardActions({
  productId,
  productTitle,
  className,
  iconButtonClassName,
  onWishlist,
  onQuickView,
}: ProductCardActionsProps) {
  const stop = (handler?: (id: string) => void) => (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    handler?.(productId);
  };

  const btnClass =
    iconButtonClassName ??
    "product-card-icon-btn hover:product-card-icon-btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <div className={className}>
      <button
        type="button"
        aria-label={`Thêm "${productTitle}" vào yêu thích`}
        onClick={stop(onWishlist)}
        className={btnClass}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
      <button
        type="button"
        aria-label={`Xem nhanh "${productTitle}"`}
        onClick={stop(onQuickView)}
        className={btnClass}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>
    </div>
  );
}
