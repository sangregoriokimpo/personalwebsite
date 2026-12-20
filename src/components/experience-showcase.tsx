"use client";

import { CornerMarks } from "@/components/corner-marks";
import {
  GallerySlide,
  InternshipGallery,
} from "@/components/internship-gallery";
import { TileReveal } from "@/components/tile-reveal";
import { TopoCanvas } from "@/components/topo-canvas";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface ExperienceShowcaseProps {
  index: number;
  company: string;
  title: string;
  location: string;
  period: string;
  href?: string;
  logoUrl: string;
  badges?: readonly string[];
  description: string;
  gallery?: readonly GallerySlide[];
}

export function ExperienceShowcase({
  index,
  company,
  title,
  location,
  period,
  href,
  logoUrl,
  badges,
  description,
  gallery,
}: ExperienceShowcaseProps) {
  const [expanded, setExpanded] = useState(false);

  const displayIndex = String(index + 1).padStart(2, "0");
  const shortOrg = company.split(",")[0].trim();

  const lines = description
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const summaryLines = lines.filter((l) => !l.startsWith("• "));
  const bullets = lines
    .filter((l) => l.startsWith("• "))
    .map((l) => l.slice(2).trim());

  const hasGallery = Boolean(gallery && gallery.length > 0);

  if (!hasGallery) {
    return (
      <TileReveal cols={6} rows={2} className="rounded-[2px]">
        <article className="liquid-glass relative overflow-hidden rounded-[2px] px-5 py-4 sm:px-6 sm:py-4">
          <CornerMarks />
          <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />
          <div className="relative z-10 flex flex-col gap-2.5">
            {/* Compact header row */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="size-12 shrink-0 sm:size-14">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoUrl}
                    alt={company}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug tracking-tight">
                    {href ? (
                      <Link
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-baseline gap-1.5 transition-opacity hover:opacity-85"
                      >
                        <span className="ra-gradient-text">{company}</span>
                        <ArrowUpRight className="size-3.5 shrink-0 translate-y-[1px] text-[#c084fc]" />
                      </Link>
                    ) : (
                      <span className="ra-gradient-text">{company}</span>
                    )}
                  </h3>
                  <p className="text-xs font-medium text-zinc-300">
                    {title}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400">
                <div className="text-right">
                  <div className="tabular-nums text-zinc-300">{period}</div>
                  <div className="ra-gradient-text">[{location}]</div>
                </div>
                <span className="tabular-nums text-zinc-500">{displayIndex}</span>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-1 text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
              {summaryLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {/* Tags + optional expand toggle */}
            {((badges && badges.length > 0) || bullets.length > 0) && (
              <div className="flex items-end justify-between gap-4 pt-0.5">
                {badges && badges.length > 0 ? (
                  <div className="ra-gradient-text flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                    {badges.map((badge) => (
                      <span key={badge}>[{badge}]</span>
                    ))}
                  </div>
                ) : (
                  <span />
                )}

                {bullets.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setExpanded((prev) => !prev)}
                    aria-expanded={expanded}
                    aria-label={expanded ? "Hide details" : "Show details"}
                    title={expanded ? "Hide details" : "Show details"}
                    className="ra-gradient-text shrink-0 font-mono text-xs tracking-[0.08em] transition-opacity hover:opacity-75"
                  >
                    {expanded ? "[−]" : "[+]"}
                  </button>
                )}
              </div>
            )}

            <AnimatePresence initial={false}>
              {expanded && bullets.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 grid grid-cols-1 gap-x-8 gap-y-2 pt-1 md:grid-cols-2">
                    {bullets.map((bullet, i) => (
                      <p
                        key={i}
                        className="pl-3.5 -indent-3.5 text-[13px] leading-relaxed text-zinc-300"
                      >
                        <span className="mr-2 text-[#8b9cf8]">•</span>
                        {bullet}
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </article>
      </TileReveal>
    );
  }

  return (
    <TileReveal cols={6} rows={3} className="rounded-[2px]">
      <article className="liquid-glass relative overflow-hidden rounded-[2px] p-6 sm:p-7">
        <CornerMarks />
        <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />
        <div className="relative z-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Left column: role metadata + concise summary */}
        <div className={`flex flex-col justify-between ${hasGallery ? "lg:col-span-5" : "lg:col-span-12"}`}>
          <div className="space-y-4">
            {/* Top metadata row */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="size-12 shrink-0 sm:size-14">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logoUrl}
                    alt={company}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <div className="tabular-nums text-zinc-300">{period}</div>
                  <div className="ra-gradient-text truncate">[{location}]</div>
                </div>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                {displayIndex}
              </span>
            </div>

            {/* Title & Company */}
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold leading-snug tracking-tight">
                {href ? (
                  <Link
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-baseline gap-1.5 transition-opacity hover:opacity-85"
                  >
                    <span className="ra-gradient-text">{company}</span>
                    <ArrowUpRight className="size-3.5 shrink-0 translate-y-[1px] text-[#c084fc]" />
                  </Link>
                ) : (
                  <span className="ra-gradient-text">{company}</span>
                )}
              </h3>
              <p className="text-sm font-medium text-zinc-300">{title}</p>
            </div>

            <div className="space-y-2 text-sm leading-relaxed text-zinc-200">
              {summaryLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>

          {(badges && badges.length > 0) || bullets.length > 0 ? (
            <div className="mt-4 flex items-end justify-between gap-4">
              {badges && badges.length > 0 ? (
                <div className="ra-gradient-text flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.08em]">
                  {badges.map((badge) => (
                    <span key={badge}>[{badge}]</span>
                  ))}
                </div>
              ) : (
                <span />
              )}

              {bullets.length > 0 && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  aria-label={expanded ? "Hide details" : "Show details"}
                  title={expanded ? "Hide details" : "Show details"}
                  className="ra-gradient-text shrink-0 font-mono text-xs tracking-[0.08em] transition-opacity hover:opacity-75"
                >
                  {expanded ? "[−]" : "[+]"}
                </button>
              )}
            </div>
          ) : null}
        </div>

        {/* Right column: sliding picture gallery */}
        {hasGallery && (
          <div className="flex flex-col justify-center lg:col-span-7">
            <InternshipGallery slides={gallery!} orgLabel={shortOrg} />
          </div>
        )}
      </div>

      {/* Expandable full-width 2-column bullets drawer */}
      <AnimatePresence initial={false}>
        {expanded && bullets.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 pt-2 md:grid-cols-2">
              {bullets.map((bullet, i) => (
                <p
                  key={i}
                  className="pl-3.5 -indent-3.5 text-[13px] leading-relaxed text-zinc-300"
                >
                  <span className="mr-2 text-[#8b9cf8]">•</span>
                  {bullet}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
        </div>
      </article>
    </TileReveal>
  );
}
