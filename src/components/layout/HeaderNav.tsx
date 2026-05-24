"use client";

import { useState } from "react";
import { visibleNavigationItems } from "@/lib/navigation";
import { NavLink } from "./NavLink";
import { CategoryMegaMenu } from "./CategoryMegaMenu";

export function HeaderNav() {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  return (
    <nav className="hidden items-center gap-3 lg:flex">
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
  );
}
