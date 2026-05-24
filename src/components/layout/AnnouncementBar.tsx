"use client";

import { useState } from "react";

interface AnnouncementBarProps {
  /** Yellow pill prefix, e.g. "Sale". */
  badge?: string;
  /** Main copy, e.g. "Lên đến 59%". */
  message: string;
}

export function AnnouncementBar({ badge, message }: AnnouncementBarProps) {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label="Khuyến mãi"
      className="bg-inverse-surface text-on-inverse"
    >
      <div className="container-site flex h-10 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {badge ? (
            <span className="inline-flex items-center rounded-full bg-highlight px-2 py-0.5 text-meta font-semibold text-highlight-foreground">
              {badge}
            </span>
          ) : null}
          <p className="text-meta">{message}</p>
        </div>

        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Đóng thông báo"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-on-inverse/80 transition-colors hover:text-on-inverse"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
