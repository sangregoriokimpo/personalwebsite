"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImagePlus, Maximize2, X } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export interface GallerySlide {
  src?: string;
  type?: "image" | "video" | "youtube";
  youtubeId?: string;
  playlistId?: string;
  alt: string;
  caption?: string;
  label?: string;
  placeholderPath?: string;
}

interface InternshipGalleryProps {
  slides: readonly GallerySlide[];
  orgLabel: string;
  className?: string;
}

const SLIDE_EASE = [0.22, 1, 0.36, 1] as const;

function getSlideType(slide: GallerySlide): "image" | "video" | "youtube" | "placeholder" {
  if (slide.type === "youtube" || slide.youtubeId) return "youtube";
  if (slide.type === "video") return "video";
  if (slide.src) {
    if (/\.(mp4|webm|mov)$/i.test(slide.src)) return "video";
    return "image";
  }
  return "placeholder";
}

export function InternshipGallery({
  slides,
  orgLabel,
  className,
}: InternshipGalleryProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [pointerStartX, setPointerStartX] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const count = slides.length;
  const activeSlide = slides[index];
  const activeType = getSlideType(activeSlide);

  const paginate = useCallback(
    (delta: number) => {
      if (count <= 1) return;
      setDirection(delta >= 0 ? 1 : -1);
      setIndex((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  const jumpTo = (target: number) => {
    if (target === index) return;
    setDirection(target > index ? 1 : -1);
    setIndex(target);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, paginate]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeType === "youtube" || activeType === "video") return;
    setPointerStartX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX === null) return;
    const delta = e.clientX - pointerStartX;
    if (Math.abs(delta) > 45) {
      paginate(delta < 0 ? 1 : -1);
    }
    setPointerStartX(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      paginate(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      paginate(-1);
    }
  };

  if (!count) return null;

  const paddedIndex = String(index + 1).padStart(2, "0");
  const paddedCount = String(count).padStart(2, "0");

  const youtubeEmbedUrl =
    activeType === "youtube" && activeSlide.youtubeId
      ? `https://www.youtube-nocookie.com/embed/${activeSlide.youtubeId}${
          activeSlide.playlistId ? `?list=${activeSlide.playlistId}&rel=0` : "?rel=0"
        }`
      : "";

  return (
    <>
      <div
        className={cn("group/gallery flex flex-col outline-none", className)}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`${orgLabel} media gallery`}
      >
        {/* Main viewport */}
        <div
          className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-sm border border-border/80 bg-background/60 dark:border-white/[0.1] dark:bg-[#090b0f]/90"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={`${orgLabel}-${index}`}
              custom={direction}
              initial={{ x: direction > 0 ? "8%" : "-8%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? "-8%" : "8%", opacity: 0 }}
              transition={{ duration: 0.32, ease: SLIDE_EASE }}
              className="absolute inset-0 h-full w-full"
            >
              {activeType === "image" && activeSlide.src && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="relative block h-full w-full cursor-zoom-in text-left"
                  aria-label={`Expand ${activeSlide.alt}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    draggable={false}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover/gallery:scale-[1.015]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                </button>
              )}

              {activeType === "video" && activeSlide.src && (
                <video
                  src={activeSlide.src}
                  controls
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full bg-black object-contain"
                />
              )}

              {activeType === "youtube" && youtubeEmbedUrl && (
                <iframe
                  src={youtubeEmbedUrl}
                  title={activeSlide.alt}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0 bg-black"
                />
              )}

              {activeType === "placeholder" && (
                <PlaceholderFrame
                  slide={activeSlide}
                  index={index}
                  total={count}
                  orgLabel={orgLabel}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Top bar: subtle frame telemetry */}
          {activeType !== "youtube" && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-3 py-2.5">
              <span className="rounded-sm bg-black/55 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-sm">
                {activeSlide.label ?? `FIG ${paddedIndex}`}
              </span>
              {activeType === "image" && activeSlide.src && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full-size image"
                  className="pointer-events-auto rounded-sm bg-black/55 p-1.5 text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/80 group-hover/gallery:opacity-100"
                >
                  <Maximize2 className="size-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Prev / Next Controls */}
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  paginate(-1);
                }}
                aria-label="Previous slide"
                className="absolute left-2.5 top-1/2 z-10 -translate-y-1/2 rounded-sm border border-white/15 bg-black/60 p-1.5 text-zinc-100 backdrop-blur-sm transition-all hover:border-white/35 hover:bg-black/85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  paginate(1);
                }}
                aria-label="Next slide"
                className="absolute right-2.5 top-1/2 z-10 -translate-y-1/2 rounded-sm border border-white/15 bg-black/60 p-1.5 text-zinc-100 backdrop-blur-sm transition-all hover:border-white/35 hover:bg-black/85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <ChevronRight className="size-4" />
              </button>
            </>
          )}
        </div>

        {/* Footer metadata + hairline segment indicator */}
        <div className="mt-2.5 flex items-center justify-between gap-4">
          <p className="min-w-0 truncate text-xs text-muted-foreground">
            {activeSlide.caption ?? activeSlide.alt}
          </p>

          <div className="flex shrink-0 items-center gap-3">
            {count > 1 && (
              <div className="flex items-center gap-1" role="tablist" aria-label="Slide selector">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Go to slide ${i + 1}`}
                    onClick={() => jumpTo(i)}
                    className={cn(
                      "h-[2px] transition-all duration-300",
                      i === index
                        ? "w-6 bg-foreground dark:bg-[#e03e3e]"
                        : "w-3 bg-foreground/20 hover:bg-foreground/45 dark:bg-white/20 dark:hover:bg-white/45"
                    )}
                  />
                ))}
              </div>
            )}
            <span className="font-mono text-[11px] tabular-nums tracking-[0.08em] text-muted-foreground">
              {paddedIndex}/{paddedCount}
            </span>
          </div>
        </div>
      </div>

      {/* Lightbox rendered in a portal so backdrop-filter parents never trap it */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && activeType === "image" && activeSlide.src && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
                onClick={() => setLightboxOpen(false)}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxOpen(false);
                  }}
                  aria-label="Close image preview"
                  className="fixed right-5 top-5 z-[110] rounded-sm border border-white/25 bg-black/80 p-2.5 text-zinc-100 transition-colors hover:bg-white/20"
                >
                  <X className="size-5" />
                </button>

                <div
                  className="relative flex max-h-[88vh] w-full max-w-5xl flex-col items-center gap-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative flex w-full items-center justify-center">
                    {count > 1 && (
                      <button
                        type="button"
                        onClick={() => paginate(-1)}
                        aria-label="Previous image"
                        className="absolute left-2 z-10 rounded-sm border border-white/20 bg-black/75 p-2 text-zinc-100 hover:bg-black/95"
                      >
                        <ChevronLeft className="size-5" />
                      </button>
                    )}

                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeSlide.src}
                      alt={activeSlide.alt}
                      className="max-h-[78vh] w-auto rounded-sm border border-white/10 object-contain"
                    />

                    {count > 1 && (
                      <button
                        type="button"
                        onClick={() => paginate(1)}
                        aria-label="Next image"
                        className="absolute right-2 z-10 rounded-sm border border-white/20 bg-black/75 p-2 text-zinc-100 hover:bg-black/95"
                      >
                        <ChevronRight className="size-5" />
                      </button>
                    )}
                  </div>

                  <div className="flex w-full items-center justify-between gap-4 border-t border-white/10 pt-2.5 font-mono text-xs text-zinc-300">
                    <span>{activeSlide.caption ?? activeSlide.alt}</span>
                    <span className="tabular-nums text-zinc-400">
                      {paddedIndex} / {paddedCount}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}

function PlaceholderFrame({
  slide,
  index,
  total,
  orgLabel,
}: {
  slide: GallerySlide;
  index: number;
  total: number;
  orgLabel: string;
}) {
  const num = String(index + 1).padStart(2, "0");
  const tot = String(total).padStart(2, "0");

  return (
    <div className="blueprint-grid relative flex h-full w-full flex-col items-center justify-center bg-muted/40 p-6 text-center dark:bg-[#0b0d12]">
      <span className="absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-foreground/20 dark:border-white/25" />
      <span className="absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-foreground/20 dark:border-white/25" />
      <span className="absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-foreground/20 dark:border-white/25" />
      <span className="absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-foreground/20 dark:border-white/25" />

      <div className="flex max-w-xs flex-col items-center gap-2.5">
        <div className="flex size-9 items-center justify-center rounded-sm border border-dashed border-foreground/20 text-muted-foreground dark:border-white/20">
          <ImagePlus className="size-4" />
        </div>
        <div className="space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            {orgLabel} · Frame {num}/{tot}
          </p>
          <p className="text-sm font-medium text-foreground/90">{slide.alt}</p>
        </div>
        {slide.placeholderPath && (
          <code className="rounded-sm border border-border/70 bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground dark:border-white/10 dark:bg-black/40">
            {slide.placeholderPath}
          </code>
        )}
      </div>
    </div>
  );
}
