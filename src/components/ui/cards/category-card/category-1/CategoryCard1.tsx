import Image from "next/image";
import Link from "next/link";
import type { CmsCategory } from "@/lib/cms-types";

interface CategoryCard1Props {
  category: CmsCategory;
  href: string;
  active?: boolean;
}

export function CategoryCard1({ category, href, active }: CategoryCard1Props) {
  return (
    <Link
      href={href}
      className={
        "flex flex-col items-center gap-2 rounded-card p-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
        (active
          ? "bg-category-active text-on-inverse"
          : "bg-surface text-title hover:bg-blue-50")
      }
    >
      <div className="relative h-category-icon w-category-icon">
        {category.icon.url ? (
          <Image
            src={category.icon.url}
            alt={category.icon.alt ?? category.title}
            fill
            sizes="48px"
            className="object-contain"
          />
        ) : null}
      </div>
      <span className="line-clamp-1 text-body2 font-medium">
        {category.title}
      </span>
    </Link>
  );
}
