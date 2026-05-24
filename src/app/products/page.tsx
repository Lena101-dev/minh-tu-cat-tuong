import Link from "next/link";
import { categories } from "@/lib/categories";

export const metadata = {
  title: "Sản phẩm - Minh Tú Cát Tường",
};

export default function ProductsPage() {
  return (
    <section className="container-site py-16">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Sản phẩm
        </p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          Danh mục thiết bị sự kiện
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          12 nhóm thiết bị cho thuê - sẵn sàng phục vụ tiệc cưới, hội nghị, khai
          trương và sự kiện ngoài trời.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/san-pham/${category.slug}`}
            className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="aspect-[5/4] bg-blue-50" />
            <div className="p-4">
              <p className="text-sm font-semibold group-hover:text-primary">
                {category.label}
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-muted">
                {category.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
