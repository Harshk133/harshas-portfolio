import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { Query, Relay } from "@lucasmarkes/hairline/react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/* Figures for the projects that have no screenshot. Each one draws the
   project's idea, not a decoration. */
const FIGURES: Record<string, ReactNode> = {
  "Google ADK WhatsApp Connector": (
    <Relay
      intensity={0.6}
      label="A hub routing a message hop by hop to one agent"
    />
  ),
  SwasthyaAI: (
    <Query intensity={0.6} label="A question mark that turns toward the pointer" />
  ),
};

/* The ADK connector's listed image is the Google logo, not a screenshot
   of the project, so its figure is shown instead. */
const FIGURE_OVER_IMAGE = new Set(["Google ADK WhatsApp Connector"]);

export default function ProjectsSection() {
  const [lead, ...rest] = DATA.projects;
  const oddCount = rest.length % 2 === 1;

  return (
    <div className="container-page flex flex-col gap-12">
      <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 className="text-section text-ink lg:col-span-5">Projects</h2>
        <p className="text-lead text-ink-2 lg:col-span-6 lg:col-start-7">
          Things I have built, each with a link to its source or
          a running version
        </p>
      </div>

      <ProjectCard
        lead
        href={lead.href}
        title={lead.title}
        description={lead.description}
        dates={lead.dates}
        tags={lead.technologies}
        image={lead.image}
        video={lead.video}
        links={lead.links}
      />

      <div className="grid gap-6 md:grid-cols-[repeat(2,minmax(0,1fr))] md:gap-8">
        {rest.map((project, index) => {
          const useFigure = FIGURE_OVER_IMAGE.has(project.title) || !project.image;
          const isLastOdd = oddCount && index === rest.length - 1;
          return (
            <ProjectCard
              key={project.title}
              className={cn(isLastOdd && "md:col-span-2")}
              wide={isLastOdd}
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={useFigure ? "" : project.image}
              video={project.video}
              links={project.links}
              figure={useFigure ? FIGURES[project.title] : undefined}
            />
          );
        })}
      </div>
    </div>
  );
}
