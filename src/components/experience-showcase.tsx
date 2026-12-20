"use client";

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

  return (
    <TileReveal cols={6} rows={3} className="rounded-[2px]">
      <article className="liquid-glass relative overflow-hidden rounded-[2px] p-5 sm:p-6">
        <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />
        <div className="relative z-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left column: role metadata + concise summary */}
        <div className="flex flex-col justify-between lg:col-span-5">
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
                <div className="min-w-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  <div className="tabular-nums text-foreground/80 dark:text-zinc-300">
                    {period}
                  </div>
                  <div className="truncate">[{location}]</div>
                </div>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-muted-foreground/70">
                {displayIndex}
              </span>
            </div>

            {/* Title & Company */}
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
                {href ? (
                  <Link
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-baseline gap-1.5 transition-colors hover:text-foreground/80"
                  >
                    <span>{company}</span>
                    <ArrowUpRight className="size-3.5 shrink-0 translate-y-[1px] text-muted-foreground" />
                  </Link>
                ) : (
                  company
                )}
              </h3>
              <p className="text-sm font-medium text-foreground/75 dark:text-zinc-300">
                {title}
              </p>
            </div>

            <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">
              {summaryLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>

          {badges && badges.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4 dark:border-white/[0.08]">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-sm border border-border/70 bg-secondary/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-foreground/80 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Right column: sliding picture gallery */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {gallery && gallery.length > 0 ? (
            <InternshipGallery slides={gallery} orgLabel={shortOrg} />
          ) : (
            <div className="flex aspect-[16/10] items-center justify-center rounded-sm border border-dashed border-border/70 font-mono text-xs text-muted-foreground">
              No gallery items
            </div>
          )}
        </div>
      </div>

      {/* Consistent dedicated footer bar for Details toggle */}
      {bullets.length > 0 && (
        <div className="mt-4 flex justify-end border-t border-border/50 pt-3 dark:border-white/[0.07]">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex shrink-0 items-center gap-2 rounded-[2px] border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-[#e03e3e]/70 hover:text-white"
          >
            <span>{expanded ? "Hide Details" : "Details"}</span>
            <span className="text-zinc-400" aria-hidden="true">
              {expanded ? "[ − ]" : "[ + ]"}
            </span>
          </button>
        </div>
      )}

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
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 border-t border-border/60 pt-5 dark:border-white/[0.08] md:grid-cols-2">
              {bullets.map((bullet, i) => (
                <p
                  key={i}
                  className="pl-3.5 -indent-3.5 text-[13px] leading-relaxed text-muted-foreground"
                >
                  <span className="mr-2 text-[#e03e3e]">•</span>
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
