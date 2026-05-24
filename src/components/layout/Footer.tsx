import Link from "next/link";
import { categories } from "@/lib/categories";
import type { CmsFooter } from "@/lib/cms-types";

interface FooterProps {
  data: CmsFooter;
}

export function Footer({ data }: FooterProps) {
  const categoryLinks =
    data.categoryLinks ??
    categories.slice(0, 6).map((c) => ({ label: c.label, href: `/san-pham/${c.slug}` }));

  const year = new Date().getFullYear();
  const copyright = data.copyright ?? `© ${year} ${data.brandName}. All rights reserved.`;

  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="container-site grid gap-10 py-12 md:grid-cols-4">

        <div>
          <p className="text-body2 font-bold text-primary">{data.brandName}</p>
          {data.tagline ? (
            <p className="mt-2 text-body3 text-muted">{data.tagline}</p>
          ) : null}
        </div>

        <div>
          <p className="mb-3 text-body3 font-semibold uppercase tracking-wide">
            Danh mục
          </p>
          <ul className="space-y-2 text-body3 text-muted">
            {categoryLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-body3 font-semibold uppercase tracking-wide">
            Khám phá
          </p>
          <ul className="space-y-2 text-body3 text-muted">
            {data.exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-body3 font-semibold uppercase tracking-wide">
            Liên hệ
          </p>
          <ul className="space-y-2 text-body3 text-muted">
            {data.contact.hotline ? (
              <li>
                Hotline:{" "}
                <span className="text-title">{data.contact.hotline}</span>
              </li>
            ) : null}
            {data.contact.email ? (
              <li>
                Email:{" "}
                <span className="text-title">{data.contact.email}</span>
              </li>
            ) : null}
            {data.contact.address ? (
              <li>{data.contact.address}</li>
            ) : null}
          </ul>
        </div>

      </div>

      <div className="border-t border-border py-4 text-center text-meta text-muted">
        {copyright}
      </div>
    </footer>
  );
}
