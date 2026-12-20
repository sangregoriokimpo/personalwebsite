"use client";

import { useInView } from "framer-motion";
import React, { useEffect, useMemo, useRef, useState } from "react";

interface TileRevealProps {
  children: React.ReactNode;
  cols?: number;
  rows?: number;
  className?: string;
}

export function TileReveal({
  children,
  cols = 6,
  rows = 3,
  className,
}: TileRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [revealed, setRevealed] = useState(false);
  const [showGrid, setShowGrid] = useState(true);

  const delays = useMemo(() => {
    const total = cols * rows;
    return Array.from({ length: total }, (_, i) => {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const wave = (c + r) / Math.max(1, cols + rows - 2);
      const jitter = (((Math.sin(i * 19.37 + 4.13) * 43758.5453) % 1) + 1) % 1;
      return Math.round((wave * 0.24 + jitter * 0.16) * 1000) / 1000;
    });
  }, [cols, rows]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setRevealed(true);
      setShowGrid(false);
      return;
    }

    if (inView) {
      setRevealed(true);
      const t = window.setTimeout(() => setShowGrid(false), 780);
      return () => window.clearTimeout(t);
    }
  }, [inView]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      {children}

      {showGrid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 grid"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          }}
        >
          {delays.map((delay, idx) => (
            <div
              key={idx}
              className="border border-white/[0.03] bg-[#07080a] will-change-transform"
              style={{
                opacity: revealed ? 0 : 1,
                transform: revealed ? "scale(0.9)" : "scale(1)",
                transitionProperty: "opacity, transform",
                transitionDuration: "300ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: revealed ? `${delay}s` : "0s",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
