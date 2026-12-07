"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { neet } from "@/data/neet";
import SectionHeading from "./SectionHeading";
import { CountUp, TiltCard } from "./motion";
import { ArrowUpRightIcon } from "./icons";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export default function Flagship() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: reduce ? 0.2 : 0.8, delay: reduce ? 0 : delay, ease },
  });

  return (
    <section id="flagship" aria-labelledby="flagship-title" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div aria-hidden="true" className="section-glow pointer-events-none absolute inset-x-0 top-0 h-[44rem]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="flagship-title"
            index="02"
            eyebrow="Flagship · Co-founded"
            title={neet.title}
            accent={neet.accent}
            description={neet.description}
          />
          <motion.div {...rise(0.2)} className="mb-14 flex flex-wrap items-center gap-3 sm:mb-16 lg:justify-end">
            <a href={neet.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Visit neet.info
              <ArrowUpRightIcon className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(0)} className="panel overflow-hidden p-5 sm:p-8">
          <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="mono text-[0.7rem] tracking-[0.2em] text-ink-faint uppercase">How the platform works</p>
            <span className="mono inline-flex items-center gap-2 text-[0.7rem] tracking-[0.16em] text-emerald-200 uppercase">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Live at neet.info
            </span>
          </div>
          <ol className="relative grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-0">
            {neet.pipeline.map((stage, si) => (
              <Fragment key={stage.stage}>
                <li className="flex flex-col gap-2.5">
                  <p className="mono flex items-center gap-2 text-[0.68rem] tracking-[0.2em] text-emerald-300/80 uppercase">
                    <span className="text-ink-faint">0{si + 1}</span>
                    {stage.stage}
                  </p>
                  <ul className="grid gap-2.5">
                    {stage.nodes.map((n) => (
                      <li
                        key={n.title}
                        className="rounded-2xl border border-line bg-[rgba(10,18,14,0.75)] px-4 py-3 transition-colors duration-300 hover:border-emerald-300/40"
                      >
                        <p className="text-[0.9rem] leading-snug font-medium text-ink">{n.title}</p>
                        <p className="mt-1 text-[0.78rem] leading-snug text-ink-faint">{n.detail}</p>
                      </li>
                    ))}
                  </ul>
                </li>
                {si < neet.pipeline.length - 1 && (
                  <li aria-hidden="true" className="flex items-center justify-center py-1 lg:px-3 lg:py-0">
                    <span className="beam beam-v lg:hidden" />
                    <span className="beam beam-h hidden lg:block" />
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </motion.div>

        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {neet.stats.map((s, i) => (
            <motion.li key={s.label} {...rise(0.05 * (i % 4))} className="h-full">
              <TiltCard max={5} className="h-full">
                <div className="panel spot flex h-full flex-col p-5 sm:p-6">
                  <p className="font-display text-[clamp(1.9rem,4vw,2.9rem)] leading-none font-semibold whitespace-nowrap">
                    <span className="text-gradient">
                      {s.prefix ?? ""}
                      {reduce ? `${s.value.toLocaleString("en-IN")}${s.suffix ?? ""}` : <CountUp value={s.value} suffix={s.suffix ?? ""} />}
                    </span>
                  </p>
                  <p className="mt-3 text-[0.85rem] leading-snug font-medium text-ink-soft">{s.label}</p>
                  <p className="mt-2 text-[0.76rem] leading-relaxed text-ink-faint">{s.detail}</p>
                </div>
              </TiltCard>
            </motion.li>
          ))}
        </ul>

        <div className="mt-5 grid gap-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {neet.modules.map((m, i) => (
            <motion.article key={m.title} {...rise(0.04 * i)} className="panel spot p-6 sm:p-7">
              <p className="mono text-[0.68rem] tracking-[0.2em] text-emerald-300/80 uppercase">{m.kicker}</p>
              <h3 className="mt-3 font-display text-[1.3rem] leading-snug font-semibold text-ink">{m.title}</h3>
              <p className="mt-3 text-[0.88rem] leading-relaxed text-ink-muted">{m.body}</p>
            </motion.article>
          ))}
        </div>

        <motion.ul {...rise(0.1)} className="mt-8 flex flex-wrap gap-2">
          {neet.tech.map((t) => (
            <li key={t}>
              <span className="chip">{t}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
