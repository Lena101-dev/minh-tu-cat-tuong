export const metadata = {
  title: "Tin tức - Minh Tú Cát Tường",
};

export default function NewsPage() {
  const placeholders = Array.from({ length: 6 }).map((_, index) => ({
    title: `Bài viết mẫu số ${index + 1}`,
    excerpt:
      "Cập nhật xu hướng tổ chức sự kiện, mẹo chọn thiết bị và case study từ Minh Tú Cát Tường.",
  }));

  return (
    <section className="container-site py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        Tin tức
      </p>
      <h1 className="mt-2 text-3xl font-bold md:text-4xl">
        Tin tức sự kiện
      </h1>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {placeholders.map((item, index) => (
          <article
            key={index}
            className="overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="aspect-[5/4] bg-blue-50" />
            <div className="p-6">
              <p className="text-xs uppercase tracking-wide text-muted">
                Tháng 5, 2026
              </p>
              <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{item.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
