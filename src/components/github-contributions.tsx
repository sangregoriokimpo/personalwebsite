"use client";

import { CornerMarks } from "@/components/corner-marks";
import { TopoCanvas } from "@/components/topo-canvas";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

const LEVEL_COLORS: Record<number, string> = {
  0: "rgba(255, 255, 255, 0.055)",
  1: "rgba(61, 184, 245, 0.65)",
  2: "rgba(139, 156, 248, 0.8)",
  3: "rgba(176, 133, 240, 0.9)",
  4: "rgba(242, 108, 180, 1)",
};

export function GithubContributions({ username }: { username: string }) {
  const [data, setData] = useState<ContributionResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load GitHub contributions");
        return res.json() as Promise<ContributionResponse>;
      })
      .then((json) => {
        if (active) setData(json);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, [username]);

  const { weeks, monthLabels, totalCount } = useMemo(() => {
    if (!data?.contributions?.length) {
      return {
        weeks: [] as (ContributionDay | null)[][],
        monthLabels: [] as { label: string; col: number }[],
        totalCount: 0,
      };
    }

    const days = data.contributions;
    const firstDate = new Date(`${days[0].date}T00:00:00`);
    const leadingBlanks = firstDate.getDay();

    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: leadingBlanks }, () => null),
      ...days,
    ];

    const groupedWeeks: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      groupedWeeks.push(padded.slice(i, i + 7));
    }

    const labels: { label: string; col: number }[] = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, col) => {
      const firstReal = week.find((d): d is ContributionDay => d !== null);
      if (!firstReal) return;
      const dt = new Date(`${firstReal.date}T00:00:00`);
      const m = dt.getMonth();
      if (m !== lastMonth) {
        labels.push({
          label: dt.toLocaleString("en-US", { month: "short" }),
          col,
        });
        lastMonth = m;
      }
    });

    const total =
      data.total?.lastYear ??
      days.reduce((sum, day) => sum + (day.count || 0), 0);

    return {
      weeks: groupedWeeks,
      monthLabels: labels,
      totalCount: total,
    };
  }, [data]);

  return (
    <div className="liquid-glass relative overflow-hidden rounded-[2px] p-4 sm:p-5">
      <CornerMarks />
      <TopoCanvas
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
      />
      <div className="relative z-10">
      <div className="mb-2.5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <div className="font-mono text-[11px] sm:text-xs">
          <Link
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
          >
            <span className="ra-gradient-text">github.com/{username}</span>
            <ArrowUpRight className="size-3 text-[#c084fc]" />
          </Link>
          {data && (
            <span className="ra-gradient-text ml-2 sm:ml-3">
              · {totalCount.toLocaleString()} contributions in the last year
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em]">
          <span className="ra-gradient-text">Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className="size-2.5 rounded-[2px]"
              style={{ backgroundColor: LEVEL_COLORS[lvl] }}
            />
          ))}
          <span className="ra-gradient-text">More</span>
        </div>
      </div>

      {error ? (
        <div className="flex h-24 items-center justify-center rounded-sm border border-dashed border-white/15 font-mono text-xs text-muted-foreground">
          Could not load live contribution chart -{" "}
          <Link
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            className="ml-1 underline hover:text-foreground"
          >
            view on GitHub
          </Link>
        </div>
      ) : !data ? (
        <div className="grid h-24 animate-pulse grid-flow-col gap-[3px] overflow-hidden opacity-50">
          {Array.from({ length: 53 }).map((_, c) => (
            <div key={c} className="grid grid-rows-7 gap-[3px]">
              {Array.from({ length: 7 }).map((__, r) => (
                <div key={r} className="rounded-[2px] bg-white/[0.06]" />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex min-w-full flex-col gap-1">
            {/* Month labels */}
            <div className="relative h-3.5 text-[10px]">
              {monthLabels.map((m, i) => (
                <span
                  key={`${m.label}-${i}`}
                  className="ra-gradient-text absolute top-0 font-mono"
                  style={{ left: `${m.col * 14}px` }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            {/* Contribution matrix */}
            <div className="flex gap-[3px]">
              {weeks.map((week, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-[3px]">
                  {week.map((day, rowIdx) =>
                    day ? (
                      <div
                        key={day.date}
                        title={`${day.count} contribution${
                          day.count === 1 ? "" : "s"
                        } on ${day.date}`}
                        className="size-[11px] rounded-[2px] transition-transform hover:scale-125"
                        style={{
                          backgroundColor:
                            LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0],
                        }}
                      />
                    ) : (
                      <div
                        key={`blank-${colIdx}-${rowIdx}`}
                        className="size-[11px]"
                      />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
