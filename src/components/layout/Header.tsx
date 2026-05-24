import Link from "next/link";
import Image from "next/image";
import { CartButton } from "./CartButton";

interface HeaderProps {
  logoSrc?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoAlt?: string;
  searchPlaceholder?: string;
}

export function Header({
  logoSrc = "/logo/logo-full.png",
  logoWidth = 160,
  logoHeight = 52,
  logoAlt = "Minh Tú Cát Tường",
  searchPlaceholder = "Tìm kiếm sản phẩm",
}: HeaderProps) {
  return (
    <header className="bg-surface">
      <div className="container-site grid h-20 grid-cols-[auto_1fr_auto] items-center gap-6">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={logoWidth}
            height={logoHeight}
            className="object-contain"
            style={{ width: logoWidth, height: logoHeight }}
            priority
          />
        </Link>

        <form
          role="search"
          action="/san-pham"
          method="get"
          className="mx-auto hidden w-64 justify-self-center md:block lg:w-80"
        >
          <label
            htmlFor="site-search"
            className="flex h-11 items-center gap-2 rounded-full border border-border bg-background px-4 transition-colors focus-within:border-primary"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-muted"
              aria-hidden
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              id="site-search"
              type="search"
              name="q"
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-body2 text-title placeholder:text-muted focus:outline-none"
            />
            <span className="sr-only">Tìm kiếm</span>
          </label>
        </form>

        <div className="flex items-center justify-self-end gap-2">
          <CartButton />

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-title lg:hidden"
            aria-label="Mở menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
