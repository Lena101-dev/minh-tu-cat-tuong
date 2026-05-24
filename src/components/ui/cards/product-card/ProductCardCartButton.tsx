"use client";

import type { MouseEvent } from "react";
import { useCart } from "@/lib/cart";
import type { CmsProduct } from "@/lib/cms-types";

interface ProductCardCartButtonProps {
  product: Pick<CmsProduct, "id" | "slug" | "title" | "image">;
  className?: string;
}

export function ProductCardCartButton({
  product,
  className,
}: ProductCardCartButtonProps) {
  const { addItem } = useCart();

  function handleClick(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.title,
      image: product.image.url,
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Thêm "${product.title}" vào giỏ`}
      className={
        className ??
        "product-card-icon-btn text-primary hover:product-card-icon-btn-hover hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      }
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
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    </button>
  );
}
