import { CornerMarks } from "@/components/corner-marks";
import { ExperienceShowcase } from "@/components/experience-showcase";
import { GithubContributions } from "@/components/github-contributions";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { TileReveal } from "@/components/tile-reveal";
import { TopoCanvas } from "@/components/topo-canvas";
import { DATA } from "@/data/resume";
import Link from "next/link";

function SectionHeader({
  title,
  svgSrc,
}: {
  title: string;
  svgSrc: string;
}) {
  return (
    <div className="mb-5 flex flex-col gap-2">
      <h2 className="shrink-0">
        <span className="sr-only">{title}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={svgSrc}
          alt={title}
          className="h-5 w-auto max-w-full object-contain sm:h-7 md:h-8"
        />
      </h2>
      <div className="ra-gradient-line w-full" aria-hidden="true" />
    </div>
  );
}

export default function Page() {
  return (
    <main id="topo-anchor" className="flex flex-col space-y-20 sm:space-y-24">
      {/* HERO - fit masthead, intro card, and commit chart to initial viewport */}
      <section
        id="hero"
        className="flex min-h-[calc(100svh-7.5rem)] flex-col justify-center py-2 sm:py-3"
      >
        {/* Full-width custom SVG masthead floating above the intro card */}
        <div className="mb-3 w-full sm:mb-4">
          <h1 className="sr-only">
            {DATA.name} - {DATA.description}
          </h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sangregoriokimpo-banner.svg"
            alt="sangregoriokimpo - Gregory Jabido - MechE + EECS @WSU, Robotics, Astronautics, GN&C & Simulation"
            className="mx-auto h-auto max-h-[17svh] w-full max-w-full object-contain sm:max-h-[19svh]"
          />
        </div>

        <div className="liquid-glass relative flex flex-col gap-3 overflow-hidden rounded-[2px] p-4 sm:p-5">
          <CornerMarks />
          <TopoCanvas
            showCompass
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-4 md:grid-cols-12 md:gap-6">
            <div className="space-y-2 md:col-span-8 md:space-y-2.5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] sm:text-[11px]">
                <span className="ra-gradient-text">[ABOUT ME]</span>
                <span className="ra-gradient-text">[{DATA.location}]</span>
              </div>

              <div className="max-w-2xl space-y-2 text-xs leading-[1.55] text-zinc-200 sm:text-[13px]">
                {DATA.summary.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <blockquote className="max-w-2xl font-mono text-[10px] italic leading-snug text-zinc-400 sm:text-[10.5px]">
                &ldquo;The heavens beyond us are enormous beyond comprehension, and the further we penetrate them, the greater will be our human understanding of the great universal purpose, the Divine Will itself.&rdquo;
                <span className="mt-0.5 block not-italic text-zinc-500">- Wernher von Braun</span>
              </blockquote>
            </div>

            <div className="flex justify-center md:col-span-4 md:justify-end">
              <div className="aspect-[4/3] w-full max-w-[240px] overflow-hidden rounded-[2px] shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:max-w-[260px] md:max-w-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5 sm:flex-nowrap">
            <a
              href="#experience"
              className="ra-gradient-btn group inline-flex shrink-0 items-center gap-2 rounded-[2px] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
            >
              <span>View Experience</span>
              <span className="inline-block w-[1ch] text-center" aria-hidden="true">
                <span className="group-hover:hidden">↵</span>
                <span className="hidden group-hover:inline">↓</span>
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10.5px] uppercase tracking-[0.13em] sm:text-[11px]">
              <Link
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noreferrer"
                className="ra-gradient-text inline-flex items-center gap-1 transition-opacity hover:opacity-75"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↵</span>
              </Link>
              <Link
                href={DATA.contact.social.LinkedIn.url}
                target="_blank"
                rel="noreferrer"
                className="ra-gradient-text inline-flex items-center gap-1 transition-opacity hover:opacity-75"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↵</span>
              </Link>
              <Link
                href={DATA.contact.social.YouTube.url}
                target="_blank"
                rel="noreferrer"
                className="ra-gradient-text inline-flex items-center gap-1 transition-opacity hover:opacity-75"
              >
                <span>YouTube</span>
                <span aria-hidden="true">↵</span>
              </Link>
              <Link
                href={DATA.contact.social.Discord.url}
                target="_blank"
                rel="noreferrer"
                className="ra-gradient-text inline-flex items-center gap-1 transition-opacity hover:opacity-75"
              >
                <span>Discord</span>
                <span aria-hidden="true">↵</span>
              </Link>
              <Link
                href={DATA.contact.social.Email.url}
                className="ra-gradient-text inline-flex items-center gap-1 transition-opacity hover:opacity-75"
              >
                <span>Email</span>
                <span aria-hidden="true">↵</span>
              </Link>
              <Link
                href={DATA.contact.social.Resume.url}
                target="_blank"
                rel="noreferrer"
                className="ra-gradient-text inline-flex items-center gap-1 transition-opacity hover:opacity-75"
              >
                <span>Resume</span>
                <span aria-hidden="true">↵</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-3 sm:mt-4">
          <GithubContributions username="sangregoriokimpo" />
        </div>
      </section>

      {/* EXPERIENCE SHOWCASE WITH SLIDING GALLERIES */}
      <section id="experience" className="scroll-mt-16">
        <SectionHeader
          title="Professional Experience"
          svgSrc="/section-professional-experience.svg"
        />

        <div className="space-y-6">
          {DATA.work.map((work, id) => (
            <ExperienceShowcase
              key={`${work.company}-${work.start}`}
              index={id}
              company={work.company}
              title={work.title}
              location={work.location}
              period={`${work.start} - ${work.end ?? "Present"}`}
              href={work.href}
              logoUrl={work.logoUrl}
              badges={work.badges}
              description={work.description}
              gallery={work.gallery}
            />
          ))}
        </div>
      </section>

      {/* LEADERSHIP & TEAMS */}
      <section id="teams" className="scroll-mt-16">
        <SectionHeader
          title="Relevant Experience"
          svgSrc="/section-relevant-experience.svg"
        />

        <div className="space-y-4">
          {DATA.extracurricular.map((item, id) =>
            "gallery" in item && item.gallery && item.gallery.length > 0 ? (
              <ExperienceShowcase
                key={item.company}
                index={id}
                company={item.company}
                title={item.title}
                location={item.location}
                period={`${item.start} - ${item.end ?? "Present"}`}
                href={item.href}
                logoUrl={item.logoUrl}
                badges={item.badges}
                description={item.description}
                gallery={item.gallery}
              />
            ) : (
              <TileReveal key={item.company} cols={6} rows={2} className="rounded-[2px]">
                <div className="liquid-glass relative overflow-hidden rounded-[2px] p-6 sm:p-7">
                  <CornerMarks />
                  <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-35" />
                  <div className="relative z-10">
                    <ResumeCard
                      logoUrl={item.logoUrl}
                      altText={item.company}
                      title={item.company}
                      subtitle={item.title}
                      href={item.href}
                      badges={item.badges}
                      period={`${item.start} - ${item.end ?? "Present"}`}
                      description={item.description}
                    />
                  </div>
                </div>
              </TileReveal>
            )
          )}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-16">
        <SectionHeader title="Projects" svgSrc="/section-projects.svg" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {DATA.projects.map((project) => (
            <ProjectCard
              key={project.title}
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              slides={"slides" in project ? project.slides : undefined}
              transparentImage={
                "transparentImage" in project
                  ? project.transparentImage
                  : false
              }
              links={project.links}
            />
          ))}
        </div>
      </section>

      {/* EDUCATION & TECHNICAL STACK */}
      <section
        id="education"
        className="scroll-mt-16 grid grid-cols-1 items-stretch gap-6 md:grid-cols-12"
      >
        <div className="flex flex-col md:col-span-6">
          <SectionHeader title="Academic" svgSrc="/section-academics.svg" />
          <TileReveal cols={5} rows={3} className="flex-1 rounded-[2px]">
            <div className="liquid-glass relative flex h-full items-center overflow-hidden rounded-[2px] p-6 sm:p-7">
              <CornerMarks />
              <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-35" />
              <div className="relative z-10 w-full">
                {DATA.education.map((education) => (
                  <div key={education.school} className="w-full">
                    <ResumeCard
                      href={education.href}
                      logoUrl={education.logoUrl}
                      altText={education.school}
                      title={education.school}
                      subtitle={education.degree}
                      period={`${education.start} - ${education.end}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </TileReveal>
        </div>

        <div className="flex flex-col md:col-span-6">
          <SectionHeader
            title="Tools & Languages"
            svgSrc="/section-tools-languages.svg"
          />
          <TileReveal cols={5} rows={3} className="flex-1 rounded-[2px]">
            <div className="liquid-glass relative flex h-full flex-wrap content-center gap-x-3 gap-y-1.5 overflow-hidden rounded-[2px] p-6 font-mono text-[11px] uppercase tracking-[0.04em] sm:p-7">
              <CornerMarks />
              <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-35" />
              {DATA.skills.map((skill) => (
                <span key={skill} className="ra-gradient-text relative z-10">
                  [{skill}]
                </span>
              ))}
            </div>
          </TileReveal>
        </div>
      </section>
    </main>
  );
}
