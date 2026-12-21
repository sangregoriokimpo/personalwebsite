import { Dock, DockIcon } from "@/components/magicui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";

// Interpolate along the exact RA-CAELUM SVG gradient (#3db8f5 -> #8b9cf8 -> #b085f0 -> #f26cb4)
function sampleRaColor(t: number): string {
  const stops: [number, [number, number, number]][] = [
    [0, [61, 184, 245]],
    [0.45, [139, 156, 248]],
    [0.7, [176, 133, 240]],
    [1, [242, 108, 180]],
  ];
  const clamped = Math.max(0, Math.min(1, t));
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i];
    const [t1, c1] = stops[i + 1];
    if (clamped >= t0 && clamped <= t1) {
      const k = (clamped - t0) / (t1 - t0);
      const r = Math.round(c0[0] + (c1[0] - c0[0]) * k);
      const g = Math.round(c0[1] + (c1[1] - c0[1]) * k);
      const b = Math.round(c0[2] + (c1[2] - c0[2]) * k);
      return `rgb(${r}, ${g}, ${b})`;
    }
  }
  return "#f26cb4";
}

export default function Navbar() {
  const navItems = DATA.navbar;
  const socialEntries = Object.entries(DATA.contact.social).filter(
    ([_, social]) => social.navbar
  );
  const totalCount = navItems.length + socialEntries.length;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-[max(1rem,env(safe-area-inset-bottom))] flex h-full max-h-12 origin-bottom px-2 sm:mb-5 sm:max-h-14">
      <Dock className="liquid-glass pointer-events-auto relative z-50 mx-auto flex h-full min-h-full max-w-[calc(100vw-1rem)] items-center overflow-x-auto overflow-y-hidden rounded-[2px] px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transform-gpu sm:overflow-visible sm:px-1.5">
        {navItems.map((item, idx) => {
          const color = sampleRaColor(
            totalCount > 1 ? idx / (totalCount - 1) : 0
          );
          return (
            <DockIcon key={item.href}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    prefetch={true}
                    aria-label={item.label}
                    style={{ color }}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-9 rounded-[2px] transition-opacity hover:bg-white/[0.08] hover:opacity-80 sm:size-11"
                    )}
                  >
                    <item.icon className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          );
        })}
        <Separator
          orientation="vertical"
          className="mx-0.5 h-5 shrink-0 bg-white/15 sm:h-6"
        />
        {socialEntries.map(([name, social], idx) => {
          const globalIdx = navItems.length + idx;
          const color = sampleRaColor(
            totalCount > 1 ? globalIdx / (totalCount - 1) : 1
          );
          return (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={social.url}
                    aria-label={name}
                    style={{ color }}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-9 rounded-[2px] transition-opacity hover:bg-white/[0.08] hover:opacity-80 sm:size-11"
                    )}
                  >
                    <social.icon className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          );
        })}
      </Dock>
    </div>
  );
}
