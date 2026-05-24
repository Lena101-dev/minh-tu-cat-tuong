import Link from "next/link";
import { categories } from "@/lib/categories";

export function HomeLayoutB() {
  return (
    <>
      <section className="bg-gradient-brand py-20 text-white md:py-28">
        <div className="container-site text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/80">
            Minh Tú Cát Tường
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Đối tác thiết bị sự kiện hàng đầu khu vực phía Nam
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-white/90 md:text-lg">
            Phục vụ tiệc cưới, hội nghị, triển lãm, khai trương với đội ngũ
            chuyên nghiệp và kho thiết bị đa dạng.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/san-pham"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-primary hover:bg-blue-50"
            >
              Khám phá danh mục
            </Link>
            <Link
              href="/lien-he"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-medium text-white hover:bg-white/10"
            >
              Liên hệ tư vấn
            </Link>
          </div>
        </div>
      </section>

      <section className="container-site -mt-12 mb-16">
        <div className="grid gap-4 rounded-3xl border border-border bg-surface p-6 shadow-xl md:grid-cols-3 md:p-10">
          {[
            { num: "12+", label: "Danh mục thiết bị" },
            { num: "500+", label: "Sự kiện đã phục vụ" },
            { num: "24/7", label: "Hỗ trợ khách hàng" },
          ].map((item) => (
            <div key={item.label} className="text-center md:text-left">
              <p className="text-4xl font-bold text-gradient-brand">{item.num}</p>
              <p className="mt-1 text-sm text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site py-16">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Sản phẩm nổi bật
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl">
            Thiết bị cho mọi loại sự kiện
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 6).map((category) => (
            <Link
              key={category.slug}
              href={`/san-pham/${category.slug}`}
              className="group overflow-hidden rounded-3xl border border-border bg-surface transition-all hover:shadow-lg"
            >
              <div className="aspect-[5/4] bg-blue-50" />
              <div className="p-6">
                <p className="text-lg font-semibold group-hover:text-primary">
                  {category.label}
                </p>
                <p className="mt-2 text-sm text-muted">{category.description}</p>
                <p className="mt-4 text-sm font-medium text-primary">
                  Xem chi tiết →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
