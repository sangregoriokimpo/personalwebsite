"use client";

import { ProjectCard } from "@/components/project-card";
import { GallerySlide } from "@/components/internship-gallery";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

export interface ProjectItem {
  title: string;
  href?: string;
  dates: string;
  description: string;
  technologies: readonly string[];
  image?: string;
  video?: string;
  slides?: readonly GallerySlide[];
  transparentImage?: boolean;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
}

export interface ProjectCategory {
  id: string;
  label: string;
  period: string;
  iconUrls: readonly string[];
  transparentIcon?: boolean;
  projects: readonly ProjectItem[];
}

interface ProjectTimelineProps {
  categories: readonly ProjectCategory[];
}

export function ProjectTimeline({ categories }: ProjectTimelineProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative mx-auto flex max-w-3xl flex-col items-center">
      {/* Centered vertical dashed hairline spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-1/2 top-4 w-px -translate-x-1/2 border-l border-dashed border-white/20"
      />

      <div className="relative z-10 flex w-full flex-col items-center gap-5">
        {categories.map((cat) => {
          const isSelected = cat.id === activeId;
          const isMulti = cat.projects.length > 1;

          return (
            <div key={cat.id} className="flex w-full flex-col items-center">
              <button
                type="button"
                onClick={() => toggle(cat.id)}
                aria-expanded={isSelected}
                className="group flex flex-col items-center gap-2 rounded-[2px] px-4 py-2 text-center backdrop-blur-md transition-all duration-200 hover:bg-black/35"
                style={{
                  background: isSelected
                    ? "rgba(8, 10, 14, 0.52)"
                    : "rgba(8, 10, 14, 0.24)",
                }}
              >
                <span className="flex items-center justify-center gap-2.5">
                  {cat.iconUrls.map((src, i) => (
                    <span
                      key={src}
                      className={`flex size-16 items-center justify-center overflow-hidden rounded-[2px] p-1 transition-opacity duration-150 sm:size-20 ${
                        isSelected
                          ? "opacity-100 ring-1 ring-white/40"
                          : "opacity-90 group-hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={cat.projects[i]?.title ?? cat.label}
                        className={`h-full w-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)] ${
                          cat.transparentIcon ? "object-contain" : "object-cover"
                        }`}
                      />
                    </span>
                  ))}
                </span>
                <span
                  className={`text-xs font-medium leading-tight transition-colors ${
                    isSelected
                      ? "text-white underline underline-offset-4"
                      : "text-zinc-200 group-hover:text-white"
                  }`}
                >
                  {cat.label}
                </span>
                <span className="font-mono text-[10px] tabular-nums tracking-[0.06em] text-zinc-400">
                  {cat.period}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isSelected && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.12, ease: "easeOut" }}
                    className="w-full overflow-hidden"
                  >
                    <div className="liquid-glass relative mt-3 p-5 text-left sm:p-6">
                      <button
                        type="button"
                        onClick={() => setActiveId(null)}
                        aria-label={`Close ${cat.label}`}
                        className="absolute right-3 top-3 z-10 p-1 text-zinc-400 transition-colors hover:text-white"
                      >
                        <X className="size-4" />
                      </button>

                      <div
                        className={
                          isMulti
                            ? "grid grid-cols-1 gap-8 sm:grid-cols-2"
                            : "mx-auto max-w-xl"
                        }
                      >
                        {cat.projects.map((project) => (
                          <ProjectCard
                            key={project.title}
                            href={project.href}
                            title={project.title}
                            description={project.description}
                            dates={project.dates}
                            tags={project.technologies}
                            image={project.image}
                            video={project.video}
                            slides={project.slides}
                            transparentImage={project.transparentImage}
                            links={project.links}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
