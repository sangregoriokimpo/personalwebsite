"use client";

import {
  GallerySlide,
  InternshipGallery,
} from "@/components/internship-gallery";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export interface TimelineEntry {
  company: string;
  title: string;
  location: string;
  start: string;
  end?: string;
  href?: string;
  logoUrl: string;
  badges?: readonly string[];
  description: string;
  gallery?: readonly GallerySlide[];
}

interface MissionTimelineProps {
  items: readonly TimelineEntry[];
}

export function MissionTimeline({ items }: MissionTimelineProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [bulletsOpen, setBulletsOpen] = useState(false);

  const active = activeIdx !== null ? items[activeIdx] : null;

  const select = (idx: number) => {
    setBulletsOpen(false);
    setActiveIdx((prev) => (prev === idx ? null : idx));
  };

  const parsedLines = active
    ? active.description
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
    : [];
  const summaryLines = parsedLines.filter((l) => !l.startsWith("• "));
  const bullets = parsedLines
    .filter((l) => l.startsWith("• "))
    .map((l) => l.slice(2).trim());
  const hasGallery = Boolean(active?.gallery && active.gallery.length > 0);

  return (
    <div className="space-y-4">
      {/* Slim horizontal frosted-glass timeline rail (Most Recent -> Past) */}
      <div className="liquid-glass overflow-x-auto px-4 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6">
        <div className="relative flex min-w-max items-start justify-between gap-4 sm:min-w-0 sm:gap-2">
          {/* Continuous RA-CAELUM gradient track behind logo nodes */}
          <div
            aria-hidden="true"
            className="ra-gradient-line pointer-events-none absolute inset-x-6 top-[26px] z-0 opacity-60 sm:top-[28px]"
          />

          {items.map((item, idx) => {
            const isSelected = idx === activeIdx;
            const shortName = item.company
              .replace(/^NASA Jet Propulsion Laboratory.*/, "NASA JPL")
              .replace(/^Sierra Lobo,\s*Inc\.$/, "Sierra Lobo")
              .replace(/^Washington State University\s*/, "WSU ")
              .replace(/^University of Florida\s*/, "UF ")
              .replace(/^Palouse\s+/, "")
              .trim();

            return (
              <button
                key={`${item.company}-${item.start}`}
                type="button"
                onClick={() => select(idx)}
                aria-expanded={isSelected}
                className="group relative z-10 flex w-[96px] shrink-0 flex-col items-center gap-2 text-center outline-none sm:w-auto sm:flex-1"
              >
                <span
                  className={`flex size-[52px] items-center justify-center rounded-[2px] border p-1.5 backdrop-blur-md transition-all duration-200 sm:size-14 ${
                    isSelected
                      ? "border-[#8b9cf8] bg-black/75 shadow-[0_0_20px_rgba(139,156,248,0.28)]"
                      : "border-white/15 bg-black/50 group-hover:-translate-y-0.5 group-hover:border-white/40 group-hover:bg-black/70"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.logoUrl}
                    alt={item.company}
                    className={`h-full w-full object-contain ${
                      item.logoUrl.includes("lspace") ? "invert" : ""
                    }`}
                  />
                </span>

                <span className="flex flex-col items-center gap-0.5">
                  <span
                    className={`max-w-[110px] truncate text-[11px] font-medium leading-tight transition-colors ${
                      isSelected
                        ? "ra-gradient-text"
                        : "text-zinc-200 group-hover:text-white"
                    }`}
                  >
                    {shortName}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums tracking-[0.06em] text-zinc-400">
                    {item.start}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expandable frosted-glass detail + gallery drawer */}
      <AnimatePresence mode="wait">
        {active && (
          <motion.article
            key={`${active.company}-${active.start}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass relative overflow-hidden p-5 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close entry"
              className="absolute right-3.5 top-3.5 z-10 p-1 text-zinc-400 transition-colors hover:text-white"
            >
              <X className="size-4" />
            </button>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
              <div
                className={`flex flex-col justify-between ${
                  hasGallery ? "lg:col-span-5" : "lg:col-span-12 pr-6"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="size-11 shrink-0 sm:size-12">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={active.logoUrl}
                        alt={active.company}
                        className={`h-full w-full object-contain ${
                          active.logoUrl.includes("lspace") ? "invert" : ""
                        }`}
                      />
                    </div>
                    <div className="min-w-0 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                      <div className="tabular-nums text-zinc-300">
                        {active.start} - {active.end ?? "Present"}
                      </div>
                      <div className="ra-gradient-text truncate">
                        [{active.location}]
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold leading-snug sm:text-lg">
                      {active.href ? (
                        <Link
                          href={active.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-baseline gap-1.5 transition-opacity hover:opacity-85"
                        >
                          <span className="ra-gradient-text">
                            {active.company}
                          </span>
                          <ArrowUpRight className="size-3.5 shrink-0 translate-y-[1px] text-[#c084fc]" />
                        </Link>
                      ) : (
                        <span className="ra-gradient-text">
                          {active.company}
                        </span>
                      )}
                    </h3>
                    <p className="text-xs font-medium text-zinc-300 sm:text-sm">
                      {active.title}
                    </p>
                  </div>

                  <div className="space-y-1.5 text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
                    {summaryLines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>

                {((active.badges && active.badges.length > 0) ||
                  bullets.length > 0) && (
                  <div className="mt-4 flex items-end justify-between gap-4">
                    {active.badges && active.badges.length > 0 ? (
                      <div className="ra-gradient-text flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                        {active.badges.map((badge) => (
                          <span key={badge}>[{badge}]</span>
                        ))}
                      </div>
                    ) : (
                      <span />
                    )}

                    {bullets.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setBulletsOpen((prev) => !prev)}
                        aria-expanded={bulletsOpen}
                        className="ra-gradient-text shrink-0 font-mono text-xs tracking-[0.08em] transition-opacity hover:opacity-75"
                      >
                        {bulletsOpen ? "[−]" : "[+]"}
                      </button>
                    )}
                  </div>
                )}
              </div>

              {hasGallery && (
                <div className="flex flex-col justify-center lg:col-span-7">
                  <InternshipGallery
                    slides={active.gallery!}
                    orgLabel={active.company.split(",")[0].trim()}
                  />
                </div>
              )}
            </div>

            <AnimatePresence initial={false}>
              {bulletsOpen && bullets.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 border-t border-white/10 pt-3.5 md:grid-cols-2">
                    {bullets.map((bullet, i) => (
                      <p
                        key={i}
                        className="pl-3.5 -indent-3.5 text-[12.5px] leading-relaxed text-zinc-300"
                      >
                        <span className="mr-2 text-[#8b9cf8]">•</span>
                        {bullet}
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
