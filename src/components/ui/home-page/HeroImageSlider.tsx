"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { CmsImage } from "@/lib/cms-types";

interface HeroImageSliderProps {
  images: CmsImage[];
  /** Auto-advance interval in ms. Default 4000. */
  intervalMs?: number;
  title: string;
}

export function HeroImageSlider({
  images,
  intervalMs = 4000,
  title,
}: HeroImageSliderProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [images.length, intervalMs]);

  return (
    <div className="relative h-full w-full">
      {images.map((img, i) => (
        <div
          key={img.url}
          aria-hidden={i !== active}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === active ? 1 : 0 }}
        >
          <Image
            src={img.url}
            alt={img.alt ?? title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ảnh ${i + 1}`}
              onClick={() => setActive(i)}
              className="h-1.5 rounded-full bg-white transition-all duration-300"
              style={{ width: i === active ? "1.5rem" : "0.375rem", opacity: i === active ? 1 : 0.5 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
