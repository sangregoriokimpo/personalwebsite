"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import Markdown from "react-markdown";

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
}

export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (description) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    }
  };

  const cardContent = (
    <Card className="flex bg-transparent p-2 transition-colors hover:bg-foreground/[0.03] dark:hover:bg-white/[0.03]">
      <div className="flex-none">
        <Avatar className="size-14 m-auto rounded-none bg-transparent">
          <AvatarImage
            src={logoUrl}
            alt={altText}
            className={cn(
              "object-contain",
              logoUrl.includes("lspace") && "dark:invert"
            )}
          />
          <AvatarFallback>{altText[0]}</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex-grow ml-4 items-center flex-col group">
        <CardHeader>
          <div className="flex items-start justify-between gap-x-3 text-base">
            <h3 className="inline-flex flex-wrap gap-x-1 items-center font-semibold leading-snug text-xs sm:text-sm">
              <span className="ra-gradient-text">{title}</span>
              {badges && (
                <span className="ra-gradient-text inline-flex flex-wrap gap-x-2 font-mono text-[10px] font-normal uppercase tracking-[0.06em]">
                  {badges.map((badge, index) => (
                    <span key={index}>[{badge}]</span>
                  ))}
                </span>
              )}
              <ChevronRightIcon
                className={cn(
                  "size-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100",
                  isExpanded ? "rotate-90" : "rotate-0"
                )}
              />
            </h3>
            <div className="shrink-0 whitespace-nowrap text-right text-xs tabular-nums text-zinc-400">
              {period}
            </div>
          </div>
          {subtitle && (
            <div className="mt-1 whitespace-pre-line font-sans text-xs leading-relaxed text-zinc-300">
              {subtitle}
            </div>
          )}
        </CardHeader>
        {description && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isExpanded ? 1 : 0,
              height: isExpanded ? "auto" : 0,
            }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-1 cursor-default text-xs leading-relaxed text-zinc-300 sm:text-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <Markdown
              components={{
                a: ({ node, ...props }) => <a {...props} className="cursor-pointer" />
              }}
            >
              {description}
            </Markdown>
          </motion.div>
        )}
      </div>
    </Card>
  );

  if (description) {
    return (
      <div onClick={handleCardClick} className="cursor-pointer">
        {cardContent}
      </div>
    );
  } else {
    return (
      <Link href={href || "#"} className="block">
        {cardContent}
      </Link>
    );
  }
};
