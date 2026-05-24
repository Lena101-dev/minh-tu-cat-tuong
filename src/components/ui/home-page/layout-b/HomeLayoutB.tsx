import type { HomeLayoutACmsData } from "@/lib/cms-types";
import { HeroSection } from "./HeroSection";

interface HomeLayoutBProps {
  data: HomeLayoutACmsData;
}

/**
 * Layout B — placeholder for trang chủ 2 (`/trang-chu-2`).
 *
 * Rule: **must not import anything from `home-page/layout-a/`**. Layout A is
 * reserved for trang chủ 1 (`app/page.tsx`). Layout B builds its own sections
 * under `home-page/layout-b/*` when the Figma B design is delivered.
 */
export function HomeLayoutB({ data }: HomeLayoutBProps) {
  return (
    <>
      <HeroSection hero={data.hero} />

      <section className="container-site -mt-12 mb-16">
        <div className="grid gap-4 rounded-card-lg border border-border bg-surface p-6 shadow-sm md:grid-cols-3 md:p-10">
          {[
            { num: "12+", label: "Danh mục thiết bị" },
            { num: "500+", label: "Sự kiện đã phục vụ" },
            { num: "24/7", label: "Hỗ trợ khách hàng" },
          ].map((item) => (
            <div key={item.label} className="text-center md:text-left">
              <p className="text-h1 font-bold text-gradient-brand">
                {item.num}
              </p>
              <p className="mt-1 text-body2 text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
