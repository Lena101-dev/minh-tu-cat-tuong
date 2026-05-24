import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/lib/categories";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Không tìm thấy" };
  return { title: `${category.label} - Minh Tú Cát Tường` };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <section className="container-site py-16">
      <nav className="mb-6 text-sm text-muted">
        <Link href="/" className="hover:text-primary">Trang chủ</Link>
        <span className="mx-2">/</span>
        <Link href="/san-pham" className="hover:text-primary">Sản phẩm</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{category.label}</span>
      </nav>

      <h1 className="text-3xl font-bold md:text-4xl">{category.label}</h1>
      <p className="mt-3 max-w-2xl text-muted">{category.description}</p>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="aspect-[5/4] bg-blue-50" />
            <div className="p-4">
              <p className="text-sm font-semibold">
                {category.label} mẫu {index + 1}
              </p>
              <p className="mt-1 text-xs text-muted">Liên hệ báo giá</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-blue-50 p-6 text-center md:p-10">
        <p className="text-lg font-semibold">
          Bạn cần báo giá cho {category.label.toLowerCase()}?
        </p>
        <Link
          href="/lien-he"
          className="mt-4 inline-flex rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-white hover:opacity-90"
        >
          Liên hệ ngay
        </Link>
      </div>
    </section>
  );
}
