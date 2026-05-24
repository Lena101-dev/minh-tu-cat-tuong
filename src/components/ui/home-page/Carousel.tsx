"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface CarouselProps {
  /** Each child becomes a snap-scroll slide. */
  children: ReactNode;
  /** Default visible slots: 4.5 = flash sale, 6.5 = category. */
  slidesVisible?: number;
  /** Auto-advance interval (ms). 0 = off. */
  autoPlayMs?: number;
  /** Tailwind gap utility — kept as utility class so we can map to design tokens. */
  gapClassName?: string;
  /** ARIA label for the scroll region. */
  ariaLabel?: string;
}

/**
 * Lightweight CSS scroll-snap carousel with optional auto-play.
 * - Server-rendered children remain in DOM for SEO.
 * - JS only adjusts scroll position; no virtualisation.
 */
export function Carousel({
  children,
  slidesVisible = 4.5,
  autoPlayMs = 0,
  gapClassName = "gap-4",
  ariaLabel,
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (!autoPlayMs) return;
    const track = trackRef.current;
    if (!track) return;

    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      const max = track.scrollWidth - track.clientWidth;
      const step = track.clientWidth / slidesVisible;
      const next = track.scrollLeft + step;
      track.scrollTo({
        left: next >= max - 4 ? 0 : next,
        behavior: "smooth",
      });
    }, autoPlayMs);

    return () => window.clearInterval(id);
  }, [autoPlayMs, slidesVisible]);

  const basis = `calc((100% - (${Math.ceil(slidesVisible) - 1}) * 1rem) / ${slidesVisible})`;

  return (
    /* -mx + px trick: overflow-x-auto clip ẩn shadow — thêm padding bên
     * trong track và bù margin âm ra ngoài để shadow hiện đủ 4 phía. */
    <div className="-mx-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <div
      ref={trackRef}
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
      onFocus={() => (pausedRef.current = true)}
      onBlur={() => (pausedRef.current = false)}
      className={`flex snap-x snap-mandatory scroll-smooth px-3 pb-3 pt-1 ${gapClassName}`}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <div
              key={i}
              className="shrink-0 snap-start"
              style={{ flexBasis: basis }}
            >
              {child}
            </div>
          ))
        : children}
    </div>
    </div>
  );
}
