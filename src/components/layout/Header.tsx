"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { visibleNavigationItems } from "@/lib/navigation";
import { NavLink } from "./NavLink";
import { CategoryMegaMenu } from "./CategoryMegaMenu";

export function Header() {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo/logo-full.png"
            alt="Minh Tú Cát Tường"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
            priority
          />
          <div className="hidden sm:block">
            <p className="text-sm font-bold leading-tight text-primary">
              MINH TÚ CÁT TƯỜNG
            </p>
            <p className="text-[10px] uppercase tracking-widest text-muted">
              Event Equipment
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {visibleNavigationItems.map((item) =>
            item.hasMegaMenu ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <NavLink href={item.href}>{item.label}</NavLink>
                <CategoryMegaMenu
                  open={megaMenuOpen}
                  onClose={() => setMegaMenuOpen(false)}
                />
              </div>
            ) : (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <Link
          href="/lien-he"
          className="hidden rounded-full bg-gradient-brand px-5 py-2 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-90 lg:inline-flex"
        >
          Báo giá
        </Link>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border lg:hidden"
          aria-label="Mở menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
