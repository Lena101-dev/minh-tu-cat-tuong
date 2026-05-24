import Link from "next/link";
import { categories } from "@/lib/categories";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="container-site grid gap-10 py-12 md:grid-cols-4">
        <div>
          <p className="text-lg font-bold text-primary">MINH TÚ CÁT TƯỜNG</p>
          <p className="mt-2 text-sm text-muted">
            Cho thuê thiết bị sự kiện - tiệc cưới, hội nghị, khai trương.
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide">
            Danh mục
          </p>
          <ul className="space-y-2 text-sm text-muted">
            {categories.slice(0, 6).map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/san-pham/${category.slug}`}
                  className="hover:text-primary"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide">
            Khám phá
          </p>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/gioi-thieu" className="hover:text-primary">Giới thiệu</Link></li>
            <li><Link href="/tin-tuc" className="hover:text-primary">Tin tức</Link></li>
            <li><Link href="/lien-he" className="hover:text-primary">Liên hệ</Link></li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide">
            Liên hệ
          </p>
          <ul className="space-y-2 text-sm text-muted">
            <li>Hotline: <span className="text-foreground">0900 000 000</span></li>
            <li>Email: <span className="text-foreground">info@minhtucattuong.vn</span></li>
            <li>TP. Hồ Chí Minh, Việt Nam</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} Minh Tú Cát Tường. All rights reserved.
      </div>
    </footer>
  );
}
