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

  const select = (idx: number) => {
    setBulletsOpen(false);
    setActiveIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="relative mx-auto flex max-w-xl flex-col items-center">
      {/* Centered vertical RA-CAELUM gradient spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-1/2 top-4 w-px -translate-x-1/2 opacity-40"
        style={{
          background:
            "linear-gradient(180deg, #3db8f5 0%, #8b9cf8 45%, #b085f0 70%, #f26cb4 100%)",
        }}
      />

      <div className="relative z-10 flex w-full flex-col items-center gap-4">
        {items.map((item, idx) => {
          const isSelected = idx === activeIdx;
          const shortName = item.company
            .replace(/^NASA Jet Propulsion Laboratory.*/, "NASA JPL")
            .replace(/^Sierra Lobo,\s*Inc\.$/, "Sierra Lobo, Inc.")
            .replace(/^Washington State University\s*/, "WSU ")
            .replace(/^University of Florida\s*/, "UF ")
            .trim();

          const parsedLines = item.description
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean);
          const summaryLines = parsedLines.filter((l) => !l.startsWith("• "));
          const bullets = parsedLines
            .filter((l) => l.startsWith("• "))
            .map((l) => l.slice(2).trim());
          const hasGallery = Boolean(item.gallery && item.gallery.length > 0);

          return (
            <div
              key={`${item.company}-${item.start}`}
              className="flex w-full flex-col items-center"
            >
              {/* Centered logo node — no wide card blocking the video */}
              <button
                type="button"
                onClick={() => select(idx)}
                aria-expanded={isSelected}
                className="group flex flex-col items-center gap-1.5 rounded-[2px] px-4 py-1.5 text-center backdrop-blur-md transition-all duration-200 hover:bg-black/35"
                style={{
                  background: isSelected
                    ? "rgba(8, 10, 14, 0.52)"
                    : "rgba(8, 10, 14, 0.24)",
                }}
              >
                <span
                  className={`flex size-16 items-center justify-center rounded-[2px] border p-2 transition-all duration-200 sm:size-20 ${
                    isSelected
                      ? "border-[#8b9cf8] bg-black/75"
                      : "border-white/15 bg-black/45 group-hover:border-white/45"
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
                <span
                  className={`text-xs font-medium leading-tight transition-colors ${
                    isSelected
                      ? "ra-gradient-text"
                      : "text-zinc-100 group-hover:text-white"
                  }`}
                >
                  {shortName}
                </span>
                <span className="font-mono text-[10px] tabular-nums tracking-[0.06em] text-zinc-400">
                  {item.start} - {item.end ?? "Present"}
                </span>
              </button>

              {/* Inline centered glass drawer when selected */}
              <AnimatePresence initial={false}>
                {isSelected && (
                  <motion.article
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full overflow-hidden"
                  >
                    <div className="liquid-glass relative mt-3 p-5 text-left sm:p-6">
                      <button
                        type="button"
                        onClick={() => setActiveIdx(null)}
                        aria-label="Close entry"
                        className="absolute right-3 top-3 z-10 p-1 text-zinc-400 transition-colors hover:text-white"
                      >
                        <X className="size-4" />
                      </button>

                      <div className="space-y-4">
                        {hasGallery && (
                          <InternshipGallery
                            slides={item.gallery!}
                            orgLabel={item.company.split(",")[0].trim()}
                          />
                        )}

                        <div className="space-y-1.5 pr-6">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em]">
                            <span className="tabular-nums text-zinc-300">
                              {item.start} - {item.end ?? "Present"}
                            </span>
                            <span className="ra-gradient-text">
                              [{item.location}]
                            </span>
                          </div>
                          <h3 className="text-base font-semibold leading-snug">
                            {item.href ? (
                              <Link
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-baseline gap-1.5 transition-opacity hover:opacity-85"
                              >
                                <span className="ra-gradient-text">
                                  {item.company}
                                </span>
                                <ArrowUpRight className="size-3.5 shrink-0 translate-y-[1px] text-[#c084fc]" />
                              </Link>
                            ) : (
                              <span className="ra-gradient-text">
                                {item.company}
                              </span>
                            )}
                          </h3>
                          <p className="text-xs font-medium text-zinc-300">
                            {item.title}
                          </p>
                        </div>

                        <div className="space-y-1.5 text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
                          {summaryLines.map((line, i) => (
                            <p key={i}>{line}</p>
                          ))}
                        </div>

                        {((item.badges && item.badges.length > 0) ||
                          bullets.length > 0) && (
                          <div className="flex items-end justify-between gap-4 pt-1">
                            {item.badges && item.badges.length > 0 ? (
                              <div className="ra-gradient-text flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                                {item.badges.map((badge) => (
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

                        <AnimatePresence initial={false}>
                          {bulletsOpen && bullets.length > 0 && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="mt-2 space-y-2 border-t border-white/10 pt-3">
                                {bullets.map((bullet, i) => (
                                  <p
                                    key={i}
                                    className="pl-3.5 -indent-3.5 text-[12.5px] leading-relaxed text-zinc-300"
                                  >
                                    <span className="mr-2 text-[#8b9cf8]">
                                      •
                                    </span>
                                    {bullet}
                                  </p>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.article>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
