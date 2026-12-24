import { GithubContributions } from "@/components/github-contributions";
import { MissionTimeline } from "@/components/mission-timeline";
import { MorphSculpture } from "@/components/morph-sculpture";
import { ProjectCategory, ProjectTimeline } from "@/components/project-timeline";
import { ResumeCard } from "@/components/resume-card";
import { DATA } from "@/data/resume";
import { execSync } from "node:child_process";

function getLastUpdated(): string {
  try {
    return execSync("git log -1 --format=%cs", { encoding: "utf8" }).trim();
  } catch {
    return "2026-12-20";
  }
}

function SectionHeader({
  title,
  svgSrc,
}: {
  title: string;
  svgSrc: string;
}) {
  return (
    <div className="mb-6 flex flex-col items-center gap-2 text-center">
      <h2>
        <span className="sr-only">{title}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={svgSrc}
          alt={title}
          className="mx-auto h-5 w-auto max-w-full object-contain sm:h-6"
        />
      </h2>
      <div
        aria-hidden="true"
        className="h-px w-24 bg-white/20"
      />
    </div>
  );
}

export default function Page() {
  const lastUpdated = getLastUpdated();

  return (
    <main className="flex flex-col items-center space-y-14 sm:space-y-20">
      {/* LANDING — full viewport: 3D STL morph + SANGREGORIOKIMPO heading + bottom dock all visible on mobile & desktop */}
      <section
        id="hero"
        className="flex min-h-[100lvh] w-full flex-col items-center justify-center space-y-4 pb-20 pt-2 text-center sm:space-y-5 sm:pb-24"
      >
        <MorphSculpture />

        <div className="w-full max-w-[92%] space-y-1.5 sm:max-w-2xl sm:space-y-2">
          <h1 className="sr-only">
            {DATA.name} - {DATA.description}
          </h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sangregoriokimpo-banner.svg"
            alt="sangregoriokimpo"
            className="mx-auto h-auto w-full object-contain"
          />
          <p className="font-mono text-base font-bold tracking-[0.22em] text-zinc-100 sm:text-xl">
            {DATA.name}
          </p>
          <p className="font-mono text-[10.5px] tracking-[0.06em] text-zinc-400 sm:text-xs">
            {DATA.description}
          </p>
        </div>
      </section>

      {/* INTRO + GITHUB CHART (below the fold) */}
      <section className="flex w-full flex-col items-center space-y-6 text-center">

        <div className="flex flex-col items-center space-y-4">
          <div className="size-24 overflow-hidden rounded-[2px] shadow-[0_14px_34px_rgba(0,0,0,0.5)] sm:size-28">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={DATA.avatarUrl}
              alt={DATA.name}
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 sm:text-[11px]">
            <span>[ABOUT ME]</span>
            <span>[{DATA.location}]</span>
          </div>

          <div className="liquid-glass max-w-xl space-y-2.5 p-5 text-left text-xs leading-[1.65] text-zinc-200 sm:p-6 sm:text-[13px]">
            {DATA.summary.split("\n\n").map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <blockquote className="border-l border-white/20 pl-3 pt-1 font-mono text-[10px] italic leading-snug text-zinc-400 sm:text-[10.5px]">
              &ldquo;The heavens beyond us are enormous beyond comprehension, and the further we penetrate them, the greater will be our human understanding of the great universal purpose, the Divine Will itself.&rdquo;
              <span className="mt-1 block not-italic text-zinc-500">
                - Wernher von Braun
              </span>
            </blockquote>
          </div>

          <nav
            aria-label="Page sections"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400"
          >
            <a
              href="#experience"
              className="transition-colors hover:text-white"
            >
              [experience]
            </a>
            <a
              href="#projects"
              className="transition-colors hover:text-white"
            >
              [projects]
            </a>
            <a
              href="#education"
              className="transition-colors hover:text-white"
            >
              [academic]
            </a>
            <a href="/blog" className="transition-colors hover:text-white">
              [blog]
            </a>
          </nav>
        </div>

        <div className="liquid-glass w-full max-w-2xl p-4 sm:p-5">
          <GithubContributions username="sangregoriokimpo" />
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE — centered vertical logo timeline */}
      <section id="experience" className="w-full scroll-mt-16">
        <SectionHeader
          title="Professional Experience"
          svgSrc="/section-professional-experience.svg"
        />
        <MissionTimeline items={DATA.work} />
      </section>

      {/* RELEVANT EXPERIENCE — centered vertical logo timeline */}
      <section id="teams" className="w-full scroll-mt-16">
        <SectionHeader
          title="Relevant Experience"
          svgSrc="/section-relevant-experience.svg"
        />
        <MissionTimeline
          items={DATA.extracurricular.map((item) => ({
            company: item.company,
            title: item.title,
            location: item.location,
            start: item.start,
            end: item.end,
            href: item.href,
            logoUrl: item.logoUrl,
            badges: item.badges,
            description: item.description,
            gallery: "gallery" in item ? item.gallery : undefined,
          }))}
        />
      </section>

      {/* PROJECTS — centered vertical category timeline */}
      <section id="projects" className="w-full scroll-mt-16">
        <SectionHeader title="Projects" svgSrc="/section-projects.svg" />
        <ProjectTimeline
          categories={
            [
              {
                id: "gndm",
                label: 'GNDM "GUNDAM"',
                period: "Dec 2026 - Present",
                iconUrls: ["/IRL/classes_thumbnail_breakstuff.png"],
                projects: DATA.projects.filter((p) => /gndm/i.test(p.title)),
              },
              {
                id: "robosub",
                label: "Guppy & GNCea",
                period: "Jan 2025 - Present",
                iconUrls: ["/guppy.png", "/gncealogo.png"],
                transparentIcon: true,
                projects: DATA.projects.filter((p) =>
                  /guppy|gncea/i.test(p.title)
                ),
              },
              {
                id: "f1tenth",
                label: "F1Tenth",
                period: "Dec 2025 - Feb 2026",
                iconUrls: ["/car.png"],
                projects: DATA.projects.filter((p) => /f1tenth/i.test(p.title)),
              },
              {
                id: "verilog",
                label: "Verilog",
                period: "Aug 2024 - Dec 2024",
                iconUrls: ["/blackboard.png"],
                projects: DATA.projects.filter((p) => /verilog/i.test(p.title)),
              },
            ] satisfies ProjectCategory[]
          }
        />
      </section>

      {/* ACADEMIC & TOOLS — centered compact stack */}
      <section
        id="education"
        className="w-full max-w-xl scroll-mt-16 space-y-10 text-center"
      >
        <div>
          <SectionHeader title="Academic" svgSrc="/section-academics.svg" />
          <div className="p-2 text-left">
            {DATA.education.map((education) => (
              <ResumeCard
                key={education.school}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            ))}
          </div>
        </div>

        <div>
          <SectionHeader
            title="Tools & Languages"
            svgSrc="/section-tools-languages.svg"
          />
          <div className="space-y-2.5 text-left font-mono text-[11px] leading-relaxed text-zinc-300">
            <p>
              <span className="text-zinc-500">CODE: </span>
              Python, C/C++, Rust, C#, Java, TypeScript/JavaScript, Verilog, ARM Assembly, Shell
            </p>
            <p>
              <span className="text-zinc-500">ROBOTICS / SIM: </span>
              Robot Operating System (ROS), Gazebo, OpenCV, YOLO, XML/SDF
            </p>
            <p>
              <span className="text-zinc-500">WEB / CAD / TOOLS: </span>
              React, Node.js, Docker, Git, Fusion 360, SolidWorks, Siemens NX, LaTeX
            </p>
          </div>
        </div>

        {/* 90s archive telemetry footer */}
        <footer className="border-t border-white/15 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
          LAST UPDATED: {lastUpdated} · EVERETT, WA
        </footer>
      </section>
    </main>
  );
}
