"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function CartButton() {
  const { totalItems } = useCart();

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/gio-hang"
        aria-label="Giỏ hàng"
        className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-primary transition-colors hover:bg-blue-50 hover:text-primary-dark"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden
        >
          <path
            d="M12.5 36.25C13.8807 36.25 15 35.1307 15 33.75C15 32.3693 13.8807 31.25 12.5 31.25C11.1193 31.25 10 32.3693 10 33.75C10 35.1307 11.1193 36.25 12.5 36.25Z"
            fill="currentColor"
          />
          <path
            d="M28.75 36.25C30.1307 36.25 31.25 35.1307 31.25 33.75C31.25 32.3693 30.1307 31.25 28.75 31.25C27.3693 31.25 26.25 32.3693 26.25 33.75C26.25 35.1307 27.3693 36.25 28.75 36.25Z"
            fill="currentColor"
          />
          <path
            d="M6.60937 11.25H34.6406L30.5156 25.6875C30.3684 26.2115 30.0533 26.6726 29.6186 27.0001C29.1838 27.3275 28.6536 27.5032 28.1094 27.5H13.1406C12.5964 27.5032 12.0662 27.3275 11.6314 27.0001C11.1967 26.6726 10.8816 26.2115 10.7344 25.6875L5.07812 5.90625C5.00338 5.64493 4.84549 5.41509 4.62839 5.25156C4.41129 5.08803 4.1468 4.99971 3.875 5H1.25"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {totalItems > 0 && (
          <span
            aria-label={`${totalItems} sản phẩm trong giỏ`}
            className="absolute -right-1 -top-1 inline-flex items-center justify-center rounded-full bg-primary text-meta font-bold text-on-inverse"
            style={{ minWidth: "18px", height: "18px" }}
          >
            {totalItems > 99 ? "99+" : totalItems}
          </span>
        )}
      </Link>

      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-primary transition-colors hover:bg-blue-50 hover:text-primary-dark"
        aria-label="Tài khoản"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden
        >
          <path
            d="M16 20C20.4183 20 24 16.4183 24 12C24 7.58172 20.4183 4 16 4C11.5817 4 8 7.58172 8 12C8 16.4183 11.5817 20 16 20Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeMiterlimit="10"
          />
          <path
            d="M3.875 27C5.10367 24.8714 6.87104 23.1038 8.99944 21.8748C11.1278 20.6459 13.5423 19.9989 16 19.9989C18.4577 19.9989 20.8722 20.6459 23.0006 21.8748C25.129 23.1038 26.8963 24.8714 28.125 27"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
