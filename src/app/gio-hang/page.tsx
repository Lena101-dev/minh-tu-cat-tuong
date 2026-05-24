"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { items, totalItems, updateQuantity, removeItem, clearCart } =
    useCart();

  if (items.length === 0) {
    return (
      <section className="container-site py-24 text-center">
        <div className="mx-auto max-w-sm">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-primary"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold">Giỏ hàng trống</h1>
          <p className="mt-2 text-muted">
            Bạn chưa thêm sản phẩm nào vào giỏ hàng.
          </p>
          <Link
            href="/san-pham"
            className="mt-6 inline-flex rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-white hover:opacity-90"
          >
            Xem sản phẩm
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container-site py-12">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold md:text-3xl">
          Giỏ hàng{" "}
          <span className="text-lg font-normal text-muted">
            ({totalItems} sản phẩm)
          </span>
        </h1>
        <button
          onClick={clearCart}
          className="text-sm text-muted underline-offset-2 hover:text-red-500 hover:underline"
        >
          Xoá tất cả
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Item list */}
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-2xl border border-border bg-surface p-4"
            >
              {item.image ? (
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-blue-50">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-blue-300"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/san-pham/${item.slug}`}
                    className="font-semibold leading-snug hover:text-primary"
                  >
                    {item.name}
                  </Link>
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Xoá"
                    className="shrink-0 text-muted hover:text-red-500"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                <p className="text-xs text-muted">Liên hệ báo giá</p>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-border text-muted hover:border-primary hover:text-primary"
                    aria-label="Giảm"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                  <span className="w-8 text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-border text-muted hover:border-primary hover:text-primary"
                    aria-label="Tăng"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="h-fit rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-lg font-bold">Tóm tắt đơn hàng</h2>

          <ul className="space-y-2 text-sm">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-4">
                <span className="text-muted line-clamp-1">{item.name}</span>
                <span className="shrink-0 font-medium">x{item.quantity}</span>
              </li>
            ))}
          </ul>

          <div className="my-4 border-t border-border" />

          <div className="flex justify-between text-sm font-semibold">
            <span>Tổng số lượng</span>
            <span>{totalItems} sản phẩm</span>
          </div>

          <p className="mt-3 text-xs text-muted">
            Giá thuê sẽ được báo sau khi xác nhận thông tin sự kiện của bạn.
          </p>

          <Link
            href={{
              pathname: "/lien-he",
              query: {
                products: items.map((i) => `${i.name} (x${i.quantity})`).join(", "),
              },
            }}
            className="mt-4 flex w-full items-center justify-center rounded-full bg-gradient-brand py-3 text-sm font-medium text-white hover:opacity-90"
          >
            Yêu cầu báo giá
          </Link>

          <Link
            href="/san-pham"
            className="mt-3 flex w-full items-center justify-center rounded-full border border-border py-3 text-sm font-medium hover:bg-blue-50"
          >
            Tiếp tục chọn sản phẩm
          </Link>
        </div>
      </div>
    </section>
  );
}
