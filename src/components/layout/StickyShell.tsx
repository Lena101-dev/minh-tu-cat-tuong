"use client";

import { useEffect, useState } from "react";

export function StickyShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 1);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="sticky top-0 z-50 transition-all duration-300"
      style={
        scrolled
          ? { backgroundColor: "rgba(255,255,255,0.8)", backdropFilter: "blur(12px)" }
          : undefined
      }
    >
      {children}
    </div>
  );
}
