import Link from "next/link";
import { categories } from "@/lib/categories";

export function HomeLayoutA() {
  return (
    <>
      <section className="container-site py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
              Minh Tú Cát Tường
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Cho thuê thiết bị{" "}
              <span className="text-gradient-brand">sự kiện</span> trọn gói
            </h1>
            <p className="mt-5 max-w-lg text-base text-muted md:text-lg">
              Hơn 12 danh mục thiết bị: sân khấu, bàn ghế, dụng cụ teabreak,
              âm thanh, ánh sáng - đáp ứng mọi quy mô sự kiện.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/san-pham"
                className="rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
              >
                Xem danh mục
              </Link>
              <Link
                href="/lien-he"
                className="rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary hover:bg-blue-50"
              >
                Báo giá nhanh
              </Link>
            </div>
          </div>

          <div className="aspect-[5/4] overflow-hidden rounded-3xl bg-gradient-brand shadow-xl">
            <div className="flex h-full items-center justify-center text-white/70">
              <span className="text-sm uppercase tracking-widest">Hero image</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Danh mục
            </p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              12 danh mục thiết bị
            </h2>
          </div>
          <Link
            href="/san-pham"
            className="hidden text-sm font-medium text-primary hover:underline md:inline-flex"
          >
            Xem tất cả →
          </Link>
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

      <section className="container-site py-16">
        <div className="rounded-3xl bg-gradient-brand px-8 py-12 text-center text-white md:px-16 md:py-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Cần báo giá nhanh?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Gọi hotline hoặc gửi yêu cầu - đội ngũ Minh Tú Cát Tường phản hồi
            trong vòng 30 phút.
          </p>
          <Link
            href="/lien-he"
            className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-primary hover:bg-blue-50"
          >
            Liên hệ ngay
          </Link>
        </div>
      </section>
    </>
  );
}
