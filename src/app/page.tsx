import { ExperienceShowcase } from "@/components/experience-showcase";
import { GithubContributions } from "@/components/github-contributions";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { TileReveal } from "@/components/tile-reveal";
import { TopoCanvas } from "@/components/topo-canvas";
import { DATA } from "@/data/resume";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-5 flex flex-col gap-1 border-b border-white/[0.16] pb-2.5 sm:flex-row sm:items-baseline sm:justify-between">
      <h2 className="font-mono text-sm font-medium uppercase tracking-[0.16em] text-white sm:text-[15px]">
        <span className="text-[#e03e3e]">[</span>
        {title}
        <span className="text-[#e03e3e]">]</span>
      </h2>
      {subtitle && (
        <p className="max-w-md font-mono text-[11px] uppercase tracking-[0.06em] text-zinc-400 sm:text-right">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <main id="topo-anchor" className="flex flex-col space-y-20 sm:space-y-24">
      {/* HERO */}
      <section
        id="hero"
        className="flex min-h-[72vh] flex-col justify-center py-6 sm:py-10"
      >
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="liquid-glass relative flex flex-col gap-6 overflow-hidden rounded-[2px] p-6 sm:p-8">
            {/* Dimmed monochrome Earth relief (ocean floor + continents) */}
            <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-45" />
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  <span>[{DATA.location}]</span>
                </div>

                <div className="space-y-1.5">
                  <div className="relative w-fit">
                    <span
                      className="pointer-events-none absolute -left-3 -top-1 size-2.5 border-l-2 border-t-2 border-[#e03e3e]"
                      aria-hidden="true"
                    />
                    <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
                      {DATA.name}
                    </h1>
                  </div>
                  <Link
                    href={DATA.contact.social.GitHub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block font-mono text-sm text-muted-foreground transition-colors hover:text-[#e03e3e]"
                  >
                    @{DATA.contact.social.GitHub.url.split("/").pop()}
                  </Link>
                </div>

                <p className="text-sm font-medium text-foreground/90 sm:text-[15px]">
                  {DATA.description}
                </p>

                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {DATA.summary}
                </p>
              </div>

              <div className="flex md:col-span-5 md:justify-end">
                <div className="aspect-[4/3] w-full max-w-sm overflow-hidden rounded-[2px] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={DATA.avatarUrl}
                    alt={DATA.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-5">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-[2px] border border-white bg-white px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-black transition-colors hover:border-[#e03e3e] hover:bg-[#e03e3e] hover:text-white"
              >
                <span>View Experience</span>
                <span aria-hidden="true">↵</span>
              </a>

              <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <Link
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>GitHub</span>
                  <span className="text-zinc-500" aria-hidden="true">↵</span>
                </Link>
                <Link
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>LinkedIn</span>
                  <span className="text-zinc-500" aria-hidden="true">↵</span>
                </Link>
                <Link
                  href={DATA.contact.social.YouTube.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>YouTube</span>
                  <span className="text-zinc-500" aria-hidden="true">↵</span>
                </Link>
                <Link
                  href={DATA.contact.social.Discord.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>Discord</span>
                  <span className="text-zinc-500" aria-hidden="true">↵</span>
                </Link>
                <Link
                  href={DATA.contact.social.Email.url}
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>Email</span>
                  <span className="text-zinc-500" aria-hidden="true">↵</span>
                </Link>
                <Link
                  href={DATA.contact.social.Resume.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>Resume</span>
                  <span className="text-zinc-500" aria-hidden="true">↵</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <GithubContributions username="sangregoriokimpo" />
          </div>
        </BlurFade>
      </section>

      {/* EXPERIENCE SHOWCASE WITH SLIDING GALLERIES */}
      <section id="experience" className="scroll-mt-16">
        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <SectionHeader
            title="Professional Experience"
            subtitle="Slide through each role's gallery for hardware, simulation, and field-test visuals."
          />
        </BlurFade>

        <div className="space-y-6">
          {DATA.work.map((work, id) => (
            <BlurFade
              key={`${work.company}-${work.start}`}
              delay={BLUR_FADE_DELAY * 3 + id * 0.04}
            >
              <ExperienceShowcase
                index={id}
                company={work.company}
                title={work.title}
                location={work.location}
                period={`${work.start} — ${work.end ?? "Present"}`}
                href={work.href}
                logoUrl={work.logoUrl}
                badges={work.badges}
                description={work.description}
                gallery={work.gallery}
              />
            </BlurFade>
          ))}
        </div>
      </section>

      {/* LEADERSHIP & TEAMS */}
      <section id="teams" className="scroll-mt-16">
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <SectionHeader title="Relevant Experience" />
        </BlurFade>

        <div className="space-y-4">
          {DATA.extracurricular.map((item, id) => (
            <BlurFade
              key={item.company}
              delay={BLUR_FADE_DELAY * 5 + id * 0.04}
            >
              {"gallery" in item && item.gallery && item.gallery.length > 0 ? (
                <ExperienceShowcase
                  index={id}
                  company={item.company}
                  title={item.title}
                  location={item.location}
                  period={`${item.start} — ${item.end ?? "Present"}`}
                  href={item.href}
                  logoUrl={item.logoUrl}
                  badges={item.badges}
                  description={item.description}
                  gallery={item.gallery}
                />
              ) : (
                <div className="liquid-glass relative overflow-hidden rounded-[2px] p-4 sm:p-5">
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
              )}
            </BlurFade>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-16">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <SectionHeader
            title="Projects"
            subtitle="Autonomous vehicles, simulation engines, embedded systems, and tooling."
          />
        </BlurFade>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 6 + id * 0.04}
            >
              <ProjectCard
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
            </BlurFade>
          ))}
        </div>
      </section>

      {/* EDUCATION & TECHNICAL STACK */}
      <section
        id="education"
        className="scroll-mt-16 grid grid-cols-1 items-stretch gap-6 md:grid-cols-12"
      >
        <BlurFade delay={BLUR_FADE_DELAY * 7} className="flex flex-col md:col-span-6">
          <SectionHeader title="Academic" />
          <TileReveal cols={5} rows={3} className="flex-1 rounded-[2px]">
            <div className="liquid-glass relative flex h-full items-center overflow-hidden rounded-[2px] p-5">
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
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 8} className="flex flex-col md:col-span-6">
          <SectionHeader title="Tools & Languages" />
          <TileReveal cols={5} rows={3} className="flex-1 rounded-[2px]">
            <div className="liquid-glass relative flex h-full flex-wrap content-center gap-1.5 overflow-hidden rounded-[2px] p-5">
              <TopoCanvas className="pointer-events-none absolute inset-0 h-full w-full opacity-35" />
              {DATA.skills.map((skill) => (
                <span
                  key={skill}
                  className="relative z-10 rounded-sm border border-border/75 bg-secondary/45 px-2 py-0.5 font-mono text-[11px] tracking-[0.03em] text-foreground/85 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </TileReveal>
        </BlurFade>
      </section>
    </main>
  );
}
