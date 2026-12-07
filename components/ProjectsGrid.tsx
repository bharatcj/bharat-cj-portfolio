"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useId, useMemo, useState } from "react";
import { projectFilters, projects, type Project, type ProjectCategory } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import { TiltCard } from "./motion";
import { ArrowUpRightIcon, GitHubIcon, PlayStoreIcon } from "./icons";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

function StatusBadge({ status }: { status: NonNullable<Project["status"]> }) {
  const dot =
    status === "Live"
      ? "bg-emerald-300 pulse-dot"
      : status === "Soft launch"
        ? "bg-emerald-300/50 ring-1 ring-emerald-300/70"
        : "ring-1 ring-emerald-300/70";
  return (
    <span className="mono inline-flex items-center gap-1.5 text-[0.66rem] tracking-[0.14em] text-emerald-200/90 uppercase">
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const [open, setOpen] = useState(false);
  const descId = useId();
  const isGitHub = p.link?.includes("github.com");

  return (
    <TiltCard max={3} className="h-full">
      <article className="panel spot group flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="mono text-[0.7rem] tracking-[0.14em] text-ink-faint uppercase">
            {String(index + 1).padStart(2, "0")} · {p.surface}
          </span>
          {p.status && <StatusBadge status={p.status} />}
        </div>

        <h3 className="mt-5 font-display text-[1.55rem] leading-tight font-semibold text-ink transition-colors duration-300 group-hover:text-emerald-100">
          {p.name}
        </h3>
        <p className="mt-2 text-[0.95rem] leading-snug text-ink-soft">{p.tagline}</p>

        {p.badge && (
          <span className="mt-4 w-fit rounded-full border border-emerald-300/25 bg-emerald-400/[0.07] px-2.5 py-1 text-[0.7rem] font-medium text-emerald-200">
            {p.badge}
          </span>
        )}

        <div className="relative mt-4">
          <p
            id={descId}
            className={`text-[0.88rem] leading-relaxed text-ink-muted ${open ? "" : "line-clamp-4"}`}
          >
            {p.description}
          </p>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={descId}
            onClick={() => setOpen((v) => !v)}
            className="mono mt-2 text-[0.72rem] tracking-wide text-emerald-300/90 transition-colors hover:text-emerald-200"
          >
            {open ? "Show less" : "Read more"}
            <span className="sr-only"> about {p.name}</span>
          </button>
        </div>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <li key={t}>
              <span className="chip">{t}</span>
            </li>
          ))}
        </ul>

        {(p.link || p.playStore) && (
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
            {p.link && (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200"
              >
                {isGitHub && <GitHubIcon className="h-4 w-4" />}
                {p.linkLabel ?? "Visit"}
                <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                <span className="sr-only">: {p.name} (opens in a new tab)</span>
              </a>
            )}
            {p.playStore && (
              <a
                href={p.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
              >
                <PlayStoreIcon className="h-4 w-4" />
                Google Play
                <span className="sr-only">: {p.name} (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </article>
    </TiltCard>
  );
}

export default function ProjectsGrid() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const f of projectFilters) {
      map.set(f, f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length);
    }
    return map;
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter]
  );

  return (
    <section id="work" aria-labelledby="work-title" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          id="work-title"
          index="03"
          eyebrow="Selected Work"
          title="Production systems,"
          accent="not weekend demos."
          description="Platforms, AI products, mobile apps and infrastructure with real stakes. Filter by what they are, and open any card for the full story."
        />

        <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {projectFilters.map((f) => {
            const selected = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f)}
                className={`relative inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[0.84rem] font-medium transition-colors duration-300 ${
                  selected ? "text-emerald-100" : "text-ink-muted hover:text-ink"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="filter-pill"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute inset-0 rounded-full border border-emerald-300/30 bg-emerald-400/10"
                  />
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 rounded-full border border-line" />
                )}
                <span className="relative">{f}</span>
                <span className="mono relative text-[0.68rem] text-ink-faint">{counts.get(f)}</span>
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>

        <LayoutGroup>
          <motion.ul
            layout={!reduce}
            initial={{ opacity: 0, y: reduce ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: reduce ? 0.2 : 0.8, ease }}
            className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((p, i) => (
                <motion.li
                  key={p.name}
                  layout={!reduce}
                  initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 0.96, transition: { duration: reduce ? 0 : 0.2 } }}
                  transition={{ duration: reduce ? 0 : 0.5, ease }}
                  className="h-full"
                >
                  <ProjectCard p={p} index={i} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
