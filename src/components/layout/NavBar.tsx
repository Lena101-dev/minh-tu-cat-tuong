import Link from "next/link";
import { HeaderNav } from "./HeaderNav";

interface NavBarProps {
  /** Display + tel: link. */
  phone: string;
}

export function NavBar({ phone }: NavBarProps) {
  const telHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <div className="border-b border-border bg-surface">
      <div className="container-site grid h-12 grid-cols-[1fr_auto_1fr] items-center">
        <div />
        <HeaderNav />

        <div className="flex justify-end">
        <Link
          href={telHref}
          className="inline-flex items-center gap-2 text-body2 font-medium text-primary transition-colors hover:text-primary-dark"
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
            aria-hidden
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>{phone}</span>
        </Link>
        </div>
      </div>
    </div>
  );
}
