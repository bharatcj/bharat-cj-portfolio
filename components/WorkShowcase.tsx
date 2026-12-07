"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { workIntro, workPillars } from "@/data/work";
import SectionHeading from "./SectionHeading";
import { CountUp } from "./motion";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export default function WorkShowcase() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(workPillars[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id.replace("pillar-", ""));
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    for (const p of workPillars) {
      const el = document.getElementById(`pillar-${p.id}`);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const activeIndex = workPillars.findIndex((p) => p.id === active);

  return (
    <section id="case-study" aria-labelledby="case-study-title" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div aria-hidden="true" className="section-glow pointer-events-none absolute inset-x-0 top-0 h-[40rem]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          id="case-study-title"
          index="04"
          eyebrow="Capabilities"
          title={workIntro.title}
          accent={workIntro.accent}
          description={workIntro.description}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-14">
          <nav aria-label="Capabilities" className="hidden lg:block">
            <div className="sticky top-32">
              <ol className="relative grid gap-1 border-l border-line">
                <motion.span
                  aria-hidden="true"
                  className="absolute -left-px w-px bg-gradient-to-b from-emerald-300 to-teal-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]"
                  animate={{
                    top: `${(activeIndex / workPillars.length) * 100}%`,
                    height: `${100 / workPillars.length}%`,
                  }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 32 }}
                />
                {workPillars.map((p) => {
                  const isActive = p.id === active;
                  return (
                    <li key={p.id}>
                      <a
                        href={`#pillar-${p.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`group flex items-baseline gap-4 py-3 pl-6 transition-colors duration-300 ${
                          isActive ? "text-ink" : "text-ink-faint hover:text-ink-soft"
                        }`}
                      >
                        <span className={`mono text-xs ${isActive ? "text-emerald-300" : ""}`}>{p.index}</span>
                        <span className="font-display text-[1.05rem] leading-snug font-medium">{p.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </nav>

          <div className="grid grid-cols-1 gap-6 sm:gap-8">
            {workPillars.map((p) => (
              <motion.article
                key={p.id}
                id={`pillar-${p.id}`}
                initial={{ opacity: 0, y: reduce ? 0 : 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: reduce ? 0.2 : 0.8, ease }}
                className="panel spot scroll-mt-28 overflow-hidden p-6 sm:p-9"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 -right-2 font-display text-[9rem] leading-none font-bold text-transparent select-none sm:text-[11rem]"
                  style={{ WebkitTextStroke: "1px rgba(110, 231, 183, 0.1)" }}
                >
                  {p.index}
                </span>
                <div className="relative">
                  <p className="mono text-[0.72rem] tracking-[0.2em] text-emerald-300/80 uppercase">{p.tagline}</p>
                  <h3 className="mt-3 max-w-xl font-display text-[1.7rem] leading-tight font-semibold text-ink sm:text-[2.1rem]">
                    {p.title}
                  </h3>
                  <p className="mt-5 max-w-3xl text-[0.95rem] leading-relaxed text-ink-muted sm:text-base">{p.blurb}</p>

                  <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-6 sm:gap-6">
                    {p.stats.map((s) => (
                      <div key={s.label} className="flex flex-col">
                        <dt className="order-2 mt-2 text-[0.72rem] leading-snug text-ink-faint sm:text-[0.8rem]">{s.label}</dt>
                        <dd className="order-1 font-display text-[1.7rem] leading-none font-semibold sm:text-[2.4rem]">
                          <span className="text-gradient">
                            {reduce ? `${s.value}${s.suffix ?? ""}` : <CountUp value={s.value} suffix={s.suffix ?? ""} />}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ul className="mt-7 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t}>
                        <span className="chip">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
