/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { Plus } from "lucide-react";
import { Branches } from "@lucasmarkes/hairline/react";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <span className="size-10 flex-none" aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="size-10 flex-none rounded-md border border-rule bg-paper object-contain p-1"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  return (
    <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-10 lg:col-span-7">
        <h2 className="text-section text-ink">Work</h2>

        <Accordion
          type="single"
          collapsible
          className="w-full border-t border-rule"
        >
          {DATA.work.map((work) => (
            <AccordionItem
              key={work.company}
              value={work.company}
              className="border-b border-rule"
            >
              <AccordionTrigger className="group w-full cursor-pointer py-6 hover:no-underline [&>svg]:hidden">
                <div className="flex w-full items-start gap-4 text-left">
                  <LogoImage src={work.logoUrl} alt="" />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-lg font-medium leading-snug text-ink">
                      {work.company}
                    </span>
                    <span className="text-sm text-ink-2">
                      {work.title}, {work.location}
                    </span>
                    <span className="measured text-sm text-cool sm:hidden">
                      {work.start} to {work.end ?? "Present"}
                    </span>
                  </div>
                  <span className="measured hidden flex-none pt-1 text-sm text-cool sm:block">
                    {work.start} to {work.end ?? "Present"}
                  </span>
                  <Plus
                    className="mt-1 size-4 flex-none text-dim transition-transform duration-(--dur-short) group-data-[state=open]:rotate-45"
                    aria-hidden="true"
                  />
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-6 pl-14 pr-8 text-base leading-relaxed text-ink-2">
                <p className="max-w-[65ch]">{work.description}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <figure className="flex flex-col gap-3 lg:col-span-5 lg:pt-4">
        <div className="figure-hairline overflow-hidden rounded-[10px] border border-rule bg-paper-2 p-4">
          <Branches
            intensity={0.6}
            label="A commit graph: a branch forks off main and merges back"
          />
        </div>
        <figcaption className="text-sm text-dim max-w-[48ch]">
          How the Google ADK work lands: a branch off main, reviewed, merged
          back by pull request
        </figcaption>
      </figure>
    </div>
  );
}
