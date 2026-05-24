import { categories } from "@/lib/categories";

export const metadata = {
  title: "Liên hệ - Minh Tú Cát Tường",
};

export default function ContactPage() {
  return (
    <section className="container-site py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        Liên hệ
      </p>
      <h1 className="mt-2 text-3xl font-bold md:text-4xl">
        Báo giá nhanh trong 30 phút
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Điền thông tin bên dưới hoặc gọi hotline - chúng tôi phản hồi nhanh
        nhất có thể.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <form className="grid gap-4 rounded-2xl border border-border bg-surface p-6 md:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-1 text-sm">
              <span className="font-medium">Họ tên</span>
              <input
                type="text"
                name="name"
                required
                className="h-11 rounded-lg border border-border bg-background px-3 outline-none focus:border-primary"
              />
            </label>
            <label className="grid gap-1 text-sm">
              <span className="font-medium">Số điện thoại</span>
              <input
                type="tel"
                name="phone"
                required
                className="h-11 rounded-lg border border-border bg-background px-3 outline-none focus:border-primary"
              />
            </label>
          </div>

          <label className="grid gap-1 text-sm">
            <span className="font-medium">Email</span>
            <input
              type="email"
              name="email"
              className="h-11 rounded-lg border border-border bg-background px-3 outline-none focus:border-primary"
            />
          </label>

          <label className="grid gap-1 text-sm">
            <span className="font-medium">Danh mục quan tâm</span>
            <select
              name="category"
              className="h-11 rounded-lg border border-border bg-background px-3 outline-none focus:border-primary"
              defaultValue=""
            >
              <option value="" disabled>Chọn danh mục</option>
              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1 text-sm">
            <span className="font-medium">Nội dung yêu cầu</span>
            <textarea
              name="message"
              rows={4}
              className="rounded-lg border border-border bg-background p-3 outline-none focus:border-primary"
            />
          </label>

          <button
            type="submit"
            className="mt-2 inline-flex h-11 items-center justify-center rounded-full bg-gradient-brand px-6 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90"
          >
            Gửi yêu cầu
          </button>
        </form>

        <aside className="rounded-2xl bg-blue-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Thông tin liên hệ
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <span className="text-muted">Hotline:</span>{" "}
              <span className="font-medium">0900 000 000</span>
            </li>
            <li>
              <span className="text-muted">Email:</span>{" "}
              <span className="font-medium">info@minhtucattuong.vn</span>
            </li>
            <li>
              <span className="text-muted">Zalo:</span>{" "}
              <span className="font-medium">0900 000 000</span>
            </li>
            <li>
              <span className="text-muted">Địa chỉ:</span>{" "}
              <span className="font-medium">TP. Hồ Chí Minh, Việt Nam</span>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
