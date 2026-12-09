"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/experience";
import SectionHeading from "./SectionHeading";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export default function ExperienceTimeline() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="experience-title"
            index="05"
            eyebrow="Experience"
            title="Eight years,"
            accent="four chapters."
            description="From enterprise portals to leading a four-surface booking platform, to building NEET.info as CTO and engineering its sister platforms."
          />
        </div>

        <ol ref={listRef} className="relative">
          <span aria-hidden="true" className="timeline-rail absolute top-2 bottom-2 left-[7px] w-px" />
          <motion.span
            aria-hidden="true"
            style={reduce ? { scaleY: 1 } : { scaleY: fill }}
            className="timeline-fill absolute top-2 bottom-2 left-[7px] w-px origin-top"
          />
          {experience.map((job, i) => (
            <motion.li
              key={job.company}
              initial={{ opacity: 0, y: reduce ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: reduce ? 0.2 : 0.8, delay: reduce ? 0 : 0.05, ease }}
              className={`relative pl-10 sm:pl-14 ${i < experience.length - 1 ? "pb-14 sm:pb-16" : ""}`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-1.5 left-0 grid h-[15px] w-[15px] place-items-center rounded-full border ${
                  job.current ? "border-emerald-300 bg-emerald-400/20" : "border-emerald-400/40 bg-canvas"
                }`}
              >
                <span className={`h-[7px] w-[7px] rounded-full ${job.current ? "pulse-dot bg-emerald-300" : "bg-emerald-400/70"}`} />
              </span>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="mono text-[0.75rem] tracking-wide text-emerald-300/90">{job.period}</span>
                {job.current && (
                  <span className="mono rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2 py-0.5 text-[0.62rem] tracking-[0.18em] text-emerald-200 uppercase">
                    Now
                  </span>
                )}
              </div>
              <h3 className="mt-2.5 font-display text-[1.65rem] leading-tight font-semibold text-ink sm:text-[1.9rem]">
                {job.role}
              </h3>
              <p className="mt-1 text-[0.98rem] text-ink-soft">
                <span className={job.current ? "text-gradient font-semibold" : "font-semibold text-ink"}>{job.company}</span>
                <span className="text-ink-faint"> · {job.location}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{job.summary}</p>
              <ul className="mt-5 grid gap-3">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[0.93rem] leading-relaxed text-ink-soft">
                    <span aria-hidden="true" className="mt-[0.6rem] h-1 w-3 shrink-0 rounded-full bg-gradient-to-r from-emerald-300 to-teal-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
