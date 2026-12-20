import { GallerySlide, InternshipGallery } from "@/components/internship-gallery";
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
    <article
      className={cn("group flex h-full flex-col", className)}
    >
      {slides && slides.length > 0 ? (
        <InternshipGallery slides={slides} orgLabel={title} />
      ) : (
        <Link
          href={href || "#"}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "relative block aspect-[16/9] w-full overflow-hidden rounded-[2px]",
            transparentImage ? "bg-transparent p-3" : "bg-black/30"
          )}
        >
          {video && (
            <video
              src={video}
              autoPlay
              loop
              muted
              playsInline
              className="pointer-events-none h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          )}
          {image && (
            <Image
              src={image}
              alt={title}
              width={800}
              height={500}
              className={cn(
                "h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]",
                transparentImage
                  ? "object-contain object-center"
                  : "object-cover object-center"
              )}
            />
          )}
        </Link>
      )}

      <div className="flex flex-1 flex-col border-t border-white/10 pt-4 mt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-base font-semibold leading-snug tracking-tight">
              <Link
                href={href || "#"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-baseline gap-1 transition-opacity hover:opacity-85"
              >
                <span className="ra-gradient-text">{title}</span>
                <ArrowUpRight className="size-3.5 shrink-0 translate-y-[1px] text-[#c084fc] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </h3>
            <time className="block font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-400">
              {dates}
            </time>
          </div>
        </div>

        <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-200 sm:text-sm">
          {description}
        </p>

        <div className="mt-auto space-y-3 pt-4">
          {tags && tags.length > 0 && (
            <div className="ra-gradient-text flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.06em]">
              {tags.map((tag) => (
                <span key={tag}>[{tag}]</span>
              ))}
            </div>
          )}

          {links && links.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              {links.map((linkItem, idx) => (
                <Link
                  href={linkItem.href}
                  key={idx}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-opacity hover:opacity-75"
                >
                  {linkItem.icon}
                  <span className="ra-gradient-text">{linkItem.type}</span>
                  <span className="ra-gradient-text" aria-hidden="true">↵</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
