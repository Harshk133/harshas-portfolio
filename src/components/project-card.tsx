/* eslint-disable @next/next/no-img-element */
"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import Markdown from "react-markdown";

function ProjectImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) return null;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={cn("h-full w-full object-cover object-top", className)}
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  /** a hairline figure that explains the project when there is no screenshot */
  figure?: ReactNode;
  /** the lead project: a wide strip screenshot shown at its own ratio */
  lead?: boolean;
  /** spans the full row: picture on the left, text on the right */
  wide?: boolean;
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  figure,
  lead,
  wide,
  className,
}: Props) {
  const hasLink = Boolean(href && href !== "#");

  const media = video ? (
    <video
      src={video}
      autoPlay
      loop
      muted
      playsInline
      className="h-full w-full object-cover"
    />
  ) : image ? (
    <ProjectImage src={image} alt={`${title}, screenshot`} />
  ) : figure ? (
    <div className="figure-hairline flex h-full items-center justify-center">
      <div className="h-full aspect-5/4 max-w-full">{figure}</div>
    </div>
  ) : null;

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-[10px] border border-rule bg-paper-2",
        wide && "md:flex-row",
        className
      )}
    >
      {media && (
        <div
          className={cn(
            "relative shrink-0 overflow-hidden border-b border-rule bg-paper-3",
            lead ? "aspect-1300/220" : "aspect-2/1",
            wide && "md:w-1/2 md:border-b-0 md:border-r md:aspect-auto md:min-h-80"
          )}
        >
          {hasLink && !figure ? (
            <Link
              href={href!}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="block h-full"
            >
              {media}
            </Link>
          ) : (
            media
          )}
        </div>
      )}

      <div
        className={cn(
          "flex flex-1 flex-col gap-4 p-6 sm:p-8",
          lead && "lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-4"
        )}
      >
        <div className={cn("flex flex-col gap-1", lead && "lg:col-span-4")}>
          <h3 className="text-title text-ink">
            {hasLink ? (
              <Link
                href={href!}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-(--dur-micro) hover:text-signal-text"
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </h3>
          <time className="measured text-sm text-cool">{dates}</time>
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col gap-4",
            lead && "lg:col-span-8"
          )}
        >
          <div className="max-w-[65ch] text-ink-2 leading-relaxed [&_p]:m-0">
            <Markdown>{description}</Markdown>
          </div>

          {tags && tags.length > 0 && (
            <ul
              aria-label="Built with"
              className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-dim"
            >
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}

          {links && links.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {links.map((link) => (
                <Link
                  key={link.href + link.type}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm [&_svg]:size-3.5"
                >
                  {link.icon}
                  {link.type}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
