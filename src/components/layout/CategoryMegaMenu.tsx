"use client";

import Link from "next/link";
import { categories } from "@/lib/categories";
import { cn } from "@/lib/utils";

type CategoryMegaMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function CategoryMegaMenu({ open, onClose }: CategoryMegaMenuProps) {
  const midpoint = Math.ceil(categories.length / 2);
  const leftColumn = categories.slice(0, midpoint);
  const rightColumn = categories.slice(midpoint);

  return (
    <div
      className={cn(
        "absolute left-0 top-full z-50 mt-2 w-[min(42rem,calc(100vw-2rem))] rounded-2xl border border-border bg-surface p-6 shadow-xl transition-all duration-200",
        open
          ? "pointer-events-auto opacity-100 translate-y-0"
          : "pointer-events-none opacity-0 -translate-y-1",
      )}
    >
      <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
        <div>
          <p className="text-sm font-semibold text-primary">Danh mục sản phẩm</p>
          <p className="text-xs text-muted">
            Thuê thiết bị sự kiện theo nhu cầu của bạn
          </p>
        </div>
        <Link
          href="/san-pham"
          onClick={onClose}
          className="text-sm font-medium text-primary hover:underline"
        >
          Xem tất cả
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {[leftColumn, rightColumn].map((column, columnIndex) => (
          <ul key={columnIndex} className="space-y-1">
            {column.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/san-pham/${category.slug}`}
                  onClick={onClose}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-blue-50 hover:text-primary"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
