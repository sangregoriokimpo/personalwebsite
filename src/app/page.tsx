import { GithubContributions } from "@/components/github-contributions";
import { MissionTimeline } from "@/components/mission-timeline";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { DATA } from "@/data/resume";

function SectionHeader({
  title,
  svgSrc,
}: {
  title: string;
  svgSrc: string;
}) {
  return (
    <div className="mb-3 flex flex-col gap-1.5">
      <h2 className="shrink-0">
        <span className="sr-only">{title}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={svgSrc}
          alt={title}
          className="h-5 w-auto max-w-full object-contain sm:h-6 md:h-7"
        />
      </h2>
      <div className="ra-gradient-line w-full" aria-hidden="true" />
    </div>
  );
}

export default function Page() {
  return (
    <main className="flex flex-col space-y-10 sm:space-y-14">
      {/* HERO — masthead floats directly over the orbital video; slim glass intro */}
      <section id="hero" className="space-y-4 pt-2 sm:space-y-5 sm:pt-4">
        <div>
          <h1 className="sr-only">
            {DATA.name} - {DATA.description}
          </h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sangregoriokimpo-banner.svg"
            alt="sangregoriokimpo - Gregory Jabido - MechE + EECS @WSU, Robotics, Astronautics, GN&C & Simulation"
            className="mx-auto h-auto max-h-[16svh] w-full max-w-full object-contain sm:max-h-[18svh]"
          />
        </div>

        <div className="liquid-glass p-4 sm:p-5">
          <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12 md:gap-6">
            <div className="space-y-2 md:col-span-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] sm:text-[11px]">
                <span className="ra-gradient-text">[ABOUT ME]</span>
                <span className="ra-gradient-text">[{DATA.location}]</span>
              </div>

              <div className="max-w-2xl space-y-1.5 text-xs leading-[1.55] text-zinc-200 sm:text-[13px]">
                {DATA.summary.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <blockquote className="max-w-2xl font-mono text-[10px] italic leading-snug text-zinc-400 sm:text-[10.5px]">
                &ldquo;The heavens beyond us are enormous beyond comprehension, and the further we penetrate them, the greater will be our human understanding of the great universal purpose, the Divine Will itself.&rdquo;
                <span className="mt-0.5 block not-italic text-zinc-500">
                  - Wernher von Braun
                </span>
              </blockquote>

              <div className="pt-0.5">
                <a
                  href="#experience"
                  className="group inline-flex shrink-0 items-center gap-2 border-b border-white/25 pb-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-[#8b9cf8] hover:text-white"
                >
                  <span>View Experience</span>
                  <span
                    className="inline-block w-[1ch] text-center text-[#8b9cf8]"
                    aria-hidden="true"
                  >
                    <span className="group-hover:hidden">↵</span>
                    <span className="hidden group-hover:inline">↓</span>
                  </span>
                </a>
              </div>
            </div>

            <div className="flex justify-center md:col-span-4 md:justify-end">
              <div className="aspect-[4/3] w-full max-w-[220px] overflow-hidden rounded-[2px] shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:max-w-[250px] md:max-w-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={DATA.avatarUrl}
                  alt={DATA.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="liquid-glass p-4 sm:p-5">
          <GithubContributions username="sangregoriokimpo" />
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE — interactive horizontal logo timeline (Most Recent -> Past) */}
      <section id="experience" className="scroll-mt-16">
        <SectionHeader
          title="Professional Experience"
          svgSrc="/section-professional-experience.svg"
        />
        <MissionTimeline items={DATA.work} />
      </section>

      {/* RELEVANT EXPERIENCE — interactive horizontal logo timeline (Most Recent -> Past) */}
      <section id="teams" className="scroll-mt-16">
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

      {/* PROJECTS — compact frosted-glass gallery */}
      <section id="projects" className="scroll-mt-16">
        <SectionHeader title="Projects" svgSrc="/section-projects.svg" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {DATA.projects.map((project) => (
            <div key={project.title} className="liquid-glass p-4 sm:p-5">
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
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION & TECHNICAL STACK */}
      <section
        id="education"
        className="scroll-mt-16 grid grid-cols-1 items-stretch gap-5 md:grid-cols-12"
      >
        <div className="flex flex-col md:col-span-6">
          <SectionHeader title="Academic" svgSrc="/section-academics.svg" />
          <div className="liquid-glass flex flex-1 items-center p-5 sm:p-6">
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

        <div className="flex flex-col md:col-span-6">
          <SectionHeader
            title="Tools & Languages"
            svgSrc="/section-tools-languages.svg"
          />
          <div className="liquid-glass flex flex-1 flex-wrap content-center gap-x-3 gap-y-2 p-5 font-mono text-[11px] uppercase tracking-[0.04em] sm:p-6">
            {DATA.skills.map((skill) => (
              <span key={skill} className="ra-gradient-text">
                [{skill}]
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
