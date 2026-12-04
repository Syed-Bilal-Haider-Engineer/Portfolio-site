"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projectMeta } from "@/data/shared";
import { useI18n } from "@/lib/i18n";

type ProjectFilter = "all" | "frontend" | "fullstack" | "ai";

const filters: ProjectFilter[] = ["all", "frontend", "fullstack", "ai"];

function getProjectImage(project: (typeof projectMeta)[number]) {
  if ("image" in project && project.image) return project.image;
  if (!project.href) return "";

  const repository = new URL(project.href).pathname.replace(/^\/|\/$/g, "");
  return `https://opengraph.githubassets.com/portfolio-${project.id}/${repository}`;
}

export default function Projects() {
  const { t } = useI18n();
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const visibleProjects =
    activeFilter === "all"
      ? projectMeta
      : projectMeta.filter((project) =>
          project.categories.includes(activeFilter as never)
        );

  return (
    <section className="scroll-mt-20 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-6 inline-block font-mono text-[11px] text-muted hover:text-ink dark:text-muted-2 dark:hover:text-paper"
        >
          ← {t.nav.backHome}
        </Link>
        <p className="mb-6 font-mono text-[11px] uppercase tracking-wide text-accent">
          {t.sections.projects}
        </p>

        <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label={t.projectFilters.label}>
          {filters.map((filter) => {
            const count =
              filter === "all"
                ? projectMeta.length
                : projectMeta.filter((project) =>
                    project.categories.includes(filter as never)
                  ).length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  activeFilter === filter
                    ? "border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-ink"
                    : "border-border text-muted hover:border-muted-2 hover:text-ink dark:border-white/15 dark:text-muted-2 dark:hover:text-paper"
                }`}
              >
                {t.projectFilters[filter]} · {count}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visibleProjects.map((project) => {
            const visibleTags = project.tags.slice(0, 5);
            const extra = project.tags.length - visibleTags.length;
            const image = getProjectImage(project);

            return (
              <article
                key={project.id}
                className="entry-card project-card flex h-full min-h-[390px] flex-col overflow-hidden"
              >
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block aspect-[16/9] overflow-hidden border-b border-border bg-black dark:border-white/10"
                  aria-label={`Open ${project.title}`}
                >
                  <Image
                    src={image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 640px) 100vw, 500px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.025]"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </a>

                <div className="project-card-body flex flex-1 flex-col">
                  <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.categories.map((category) => (
                      <span
                        key={category}
                        className="rounded-md border border-border px-2 py-[3px] font-mono text-[10px] text-muted dark:border-white/15 dark:text-muted-2"
                      >
                        {t.projectFilters[category]}
                      </span>
                    ))}
                  </div>
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 font-mono text-xs text-muted hover:text-ink dark:text-muted-2 dark:hover:text-paper"
                    >
                      {"linkLabel" in project ? project.linkLabel : "GitHub"} ↗
                    </a>
                  ) : (
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-muted-2 dark:text-muted">
                      {t.projectFilters.private}
                    </span>
                  )}
                </div>

                  <h3 className="mb-1.5 text-base font-semibold">{project.title}</h3>
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-wide text-muted-2 dark:text-muted">
                    {t.projectFilters.started} {project.started}
                  </p>
                  <p className="mb-4 line-clamp-4 text-sm leading-relaxed text-ink/80 dark:text-paper/80">
                    {project.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {visibleTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border px-2 py-[3px] font-mono text-[11px] text-muted dark:border-white/15 dark:text-muted-2"
                      >
                        {tag}
                      </span>
                    ))}
                    {extra > 0 && (
                      <span className="rounded-md border border-border px-2 py-[3px] font-mono text-[11px] text-muted-2 dark:border-white/15">
                        +{extra}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
