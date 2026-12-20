"use client";

import {
  GallerySlide,
  InternshipGallery,
} from "@/components/internship-gallery";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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

  const shortOrg = company.split(",")[0].trim();
  const flipMedia = index % 2 === 1;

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
      <article className="py-7 first:pt-0 last:pb-0">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3.5">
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
                <p className="text-xs font-medium text-zinc-300">{title}</p>
              </div>
            </div>

            <div className="shrink-0 text-right font-mono text-[11px] uppercase tracking-[0.12em]">
              <div className="tabular-nums text-zinc-300">{period}</div>
              <div className="ra-gradient-text">[{location}]</div>
            </div>
          </div>

          <div className="max-w-3xl space-y-1.5 text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
            {summaryLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {((badges && badges.length > 0) || bullets.length > 0) && (
            <div className="flex items-end justify-between gap-4">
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
    );
  }

  return (
    <article className="py-8 first:pt-0 last:pb-0 sm:py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Editorial text column */}
        <div
          className={`flex flex-col justify-between lg:col-span-5 ${
            flipMedia ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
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

            <div className="space-y-2 text-[13px] leading-relaxed text-zinc-200 sm:text-sm">
              {summaryLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>

          {(badges && badges.length > 0) || bullets.length > 0 ? (
            <div className="mt-5 flex items-end justify-between gap-4">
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

        {/* Media column (alternating left/right on desktop) */}
        <div
          className={`flex flex-col justify-center lg:col-span-7 ${
            flipMedia ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <InternshipGallery slides={gallery!} orgLabel={shortOrg} />
        </div>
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
            <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 border-t border-white/10 pt-4 md:grid-cols-2">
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
    </article>
  );
}
