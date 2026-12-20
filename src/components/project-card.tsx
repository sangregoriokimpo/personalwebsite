import { GallerySlide, InternshipGallery } from "@/components/internship-gallery";
import { TileReveal } from "@/components/tile-reveal";
import { TopoCanvas } from "@/components/topo-canvas";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  slides?: readonly GallerySlide[];
  transparentImage?: boolean;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  slides,
  transparentImage,
  links,
  className,
}: Props) {
  return (
    <TileReveal cols={5} rows={3} className="h-full rounded-[2px]">
      <article
        className={cn(
          "liquid-glass group relative flex h-full flex-col overflow-hidden rounded-[2px]",
          className
        )}
      >
        <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />
        <div className="relative z-10 flex h-full flex-col">
      {slides && slides.length > 0 ? (
        <div className="border-b border-border/70 p-2 dark:border-white/[0.08]">
          <InternshipGallery slides={slides} orgLabel={title} />
        </div>
      ) : (
        <Link
          href={href || "#"}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "relative block aspect-[16/10] w-full overflow-hidden border-b border-border/70 dark:border-white/[0.07]",
            transparentImage ? "bg-transparent p-3" : "bg-transparent"
          )}
        >
          {video && (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className="pointer-events-none h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
          {image && (
            <Image
              src={image}
              alt={title}
              width={800}
              height={500}
              className={cn(
                "h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]",
                transparentImage
                  ? "object-contain object-center"
                  : "object-cover object-center"
              )}
            />
          )}
        </Link>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-base font-semibold leading-snug tracking-tight text-foreground">
              <Link
                href={href || "#"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-baseline gap-1 transition-colors hover:text-foreground/80"
              >
                <span>{title}</span>
                <ArrowUpRight className="size-3.5 shrink-0 translate-y-[1px] text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </h3>
            <time className="block font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              {dates}
            </time>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="mt-auto space-y-4 pt-4">
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-border/70 bg-secondary/40 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.04em] text-foreground/75 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {links && links.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 border-t border-border/60 pt-3 dark:border-white/[0.07]">
              {links.map((linkItem, idx) => (
                <Link
                  href={linkItem.href}
                  key={idx}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground/80 transition-colors hover:text-foreground dark:text-zinc-300 dark:hover:text-[#e03e3e]"
                >
                  {linkItem.icon}
                  <span>{linkItem.type}</span>
                  <span className="text-zinc-500" aria-hidden="true">↵</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
      </div>
      </article>
    </TileReveal>
  );
}
