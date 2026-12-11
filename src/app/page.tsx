/* eslint-disable @next/next/no-img-element */
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { PortraitShader } from "@/components/portrait-shader";

export default function Page() {
  return (
    <main className="flex flex-col">
      {/* Hero: Stage. The name and one sentence on five columns, the
          portrait on seven. */}
      <section
        id="hero"
        className="lg:min-h-[min(calc(100dvh-var(--nav-height)),56rem)] flex items-center py-12 lg:py-16"
      >
        <div className="container-page grid w-full items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <h1 className="text-display text-ink">{DATA.name}</h1>
            <p className="text-lead max-w-[34ch] text-ink-2">
              {DATA.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={DATA.contact.social.email.url}
                className="btn btn-primary"
              >
                Email me
              </a>
              <a
                href={DATA.contact.social.GitHub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                GitHub profile
              </a>
            </div>
            <p className="text-sm text-dim">
              Based in{" "}
              <a
                href={DATA.locationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {DATA.location}
              </a>
            </p>
          </div>

          <figure className="flex flex-col gap-3">
            <div className="aspect-5/4 w-full overflow-hidden rounded-[10px] border border-rule">
              <PortraitShader src={DATA.avatarUrl} alt={`Portrait of ${DATA.name}`} />
            </div>
            <figcaption className="flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-dim">
              <span>The portrait as an ordered dither</span>
              <span className="hidden sm:inline">Point at it to see the photograph</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* About: a split, the head on four columns and the summary set as a lead */}
      <section id="about" className="border-t border-rule py-(--section-gap-s)">
        <div className="container-page grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 className="text-section text-ink lg:col-span-4">About</h2>
          <div className="text-lead text-ink-2 lg:col-span-8 max-w-[60ch] [&_p]:m-0">
            <Markdown>{DATA.summary}</Markdown>
          </div>
        </div>
      </section>

      <section id="work" className="py-(--section-gap-s)">
        <WorkSection />
      </section>

      {/* Education and skills share one band of the deeper surface */}
      <div className="border-y border-rule bg-paper-3">
        <section id="education" className="pt-(--section-gap-s) pb-16">
          <div className="container-page grid gap-8 lg:grid-cols-12">
            <h2 className="text-section text-ink lg:col-span-4">Education</h2>
            <ol className="panels lg:col-span-8">
              {DATA.education.map((education) => (
                <li
                  key={education.school}
                  className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 gap-y-2 p-5 sm:grid-cols-[40px_minmax(0,1fr)_auto] sm:items-center sm:p-6"
                >
                  {education.logoUrl ? (
                    <img
                      src={education.logoUrl}
                      alt=""
                      className="size-10 rounded-md border border-rule bg-paper object-contain p-1"
                    />
                  ) : (
                    <span className="size-10" aria-hidden="true" />
                  )}
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-lg leading-snug text-ink">
                      {education.school}
                    </h3>
                    <p className="text-sm text-ink-2">{education.degree}</p>
                  </div>
                  <div className="col-start-2 flex flex-wrap gap-x-6 gap-y-1 sm:col-start-3 sm:flex-col sm:items-end sm:text-right">
                    <span className="measured text-sm text-cool">
                      {education.start === education.end
                        ? education.start
                        : `${education.start} to ${education.end}`}
                    </span>
                    <span className="measured text-sm text-ink-2">
                      {education.description}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills" className="pb-(--section-gap-s)">
          <div className="container-page grid gap-6 lg:grid-cols-12">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-ink lg:col-span-4">
              Skills
            </h2>
            <ul className="flex flex-wrap gap-2 lg:col-span-8">
              {DATA.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="inline-flex h-10 items-center gap-2 rounded-md border border-rule bg-paper-2 px-3 text-ink"
                >
                  {skill.icon && (
                    <skill.icon className="size-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-sm">{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section id="projects" className="py-(--section-gap)">
        <ProjectsSection />
      </section>

      <section id="hackathons" className="border-t border-rule py-(--section-gap-s)">
        <HackathonsSection />
      </section>

      <section id="contact" className="border-t border-rule bg-paper-2 py-(--section-gap-s)">
        <ContactSection />
      </section>
    </main>
  );
}
