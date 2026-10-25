"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Badge";

export function ProjectCard({ project, priority = false }) {
  const { id, title, subtitle, image, tags, liveLink, githubLink, accent } = project;
  return (
    <Card tilt className="flex h-full flex-col">
      <Link href={`/projects/${id}`} aria-label={`${title} - view project details`} className="relative block overflow-hidden" data-cursor>
        <Image
          src={image}
          alt={`${title} project screenshot`}
          placeholder="blur"
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-900">
            View details <FiArrowUpRight />
          </span>
        </span>
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5" style={{ background: accent }} />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-h3 font-bold">
          <Link href={`/projects/${id}`} className="link-underline">
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {tags.slice(0, 5).map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
          {tags.length > 5 && (
            <li>
              <Tag>+{tags.length - 5}</Tag>
            </li>
          )}
        </ul>

        <div className="mt-auto flex items-center gap-4 pt-6 text-sm font-semibold">
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary-text hover:underline"
            aria-label={`${title} live demo (opens in a new tab)`}
          >
            Live demo <FiArrowUpRight aria-hidden="true" />
          </a>
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted hover:text-fg"
              aria-label={`${title} source code on GitHub (opens in a new tab)`}
            >
              <FiGithub aria-hidden="true" /> Code
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
