import Image from "next/image";
import Link from "next/link";
import type { CmsNewsItem } from "@/lib/cms-types";

interface NewsCardProps {
  item: CmsNewsItem;
}

function formatVietnameseDate(iso: string): { day: string; month: string } {
  const date = new Date(iso);
  return {
    day: date.toLocaleDateString("vi-VN", { day: "2-digit" }),
    month: date.toLocaleDateString("vi-VN", { month: "short" }),
  };
}

export function NewsCard({ item }: NewsCardProps) {
  const date = item.publishedAt ? formatVietnameseDate(item.publishedAt) : null;

  return (
    <Link
      href={`/tin-tuc/${item.slug}`}
      className="flex flex-col gap-3 rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-news overflow-hidden rounded-card bg-placeholder">
        {item.image.url ? (
          <Image
            src={item.image.url}
            alt={item.image.alt ?? item.title}
            fill
            sizes="(min-width: 1024px) 25vw, 80vw"
            className="object-cover"
          />
        ) : null}
        {date ? (
          <div className="absolute right-3 top-3 flex flex-col items-center rounded-card bg-surface px-3 py-2 text-center">
            <span className="text-body2 font-bold text-title">
              {date.day}
            </span>
            <span className="text-meta uppercase text-muted">
              {date.month}
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 px-1">
        <h3 className="line-clamp-2 text-body1 font-bold text-title">
          {item.title}
        </h3>
        {item.subtitle ? (
          <p className="line-clamp-2 text-body2 text-body">{item.subtitle}</p>
        ) : null}
      </div>
    </Link>
  );
}
