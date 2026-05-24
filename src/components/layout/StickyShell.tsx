"use client";

import { useEffect, useState } from "react";

export function StickyShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={[
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/90 shadow-m backdrop-blur-md"
          : "bg-surface",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
