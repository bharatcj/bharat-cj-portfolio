"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/data/profile";
import HeroCanvas from "./HeroCanvas";
import VisitorCount from "./VisitorCount";
import { Magnetic } from "./motion";
import { GitHubIcon, LinkedInIcon, ArrowIcon, DownloadIcon } from "./icons";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={reduce ? { opacity: 0 } : { y: "105%" }}
        animate={reduce ? { opacity: 1 } : { y: "0%" }}
        transition={{ duration: reduce ? 0.3 : 1, delay: reduce ? 0 : delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Rise({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.3 : 0.9, delay: reduce ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const contentOpacity = useTransform(scrollYProgress, [0.35, 0.85], [1, 0]);
  const hudOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden lg:items-center"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[100svh] min-h-[600px]">
        <div aria-hidden="true" className="hero-aura absolute inset-0" />
        <HeroCanvas progress={scrollYProgress} zone={sectionRef} />
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0" />
      </div>

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-7xl px-5 pt-[40svh] pb-16 sm:px-8 sm:pb-20 lg:pt-28 lg:pb-24"
      >
        <div className="max-w-[46rem]">
          <Rise delay={0.05} className="mb-7 flex flex-wrap items-center gap-2.5">
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.8rem] text-ink-soft">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Team Lead · {profile.location}
            </span>
            <VisitorCount />
          </Rise>

          <h1 className="font-display text-[clamp(2.3rem,11.5vw,6.2rem)] leading-[0.94] font-semibold text-ink">
            <Line delay={0.15}>I build &amp; lead</Line>
            <Line delay={0.27}>teams that ship</Line>
            <Line delay={0.39}>
              <span className="font-accent text-gradient-live pr-[0.06em]">entire platforms.</span>
            </Line>
          </h1>

          <Rise delay={0.6}>
            <p className="mt-7 max-w-[38rem] text-[1.02rem] leading-relaxed text-ink-soft sm:text-lg">
              {profile.intro}
            </p>
          </Rise>

          <Rise delay={0.75} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <Magnetic>
              <a href="#flagship" className="btn-primary">
                Explore the work
                <ArrowIcon className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a href={profile.resumePath} download className="btn-ghost">
                <DownloadIcon className="h-4 w-4 text-mint" />
                Resume
              </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid h-11 w-11 place-items-center rounded-full text-ink-muted transition-colors hover:bg-white/5 hover:text-ink"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-11 w-11 place-items-center rounded-full text-ink-muted transition-colors hover:bg-white/5 hover:text-ink"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </Rise>
        </div>
      </motion.div>

      <motion.aside
        aria-label="At a glance"
        style={reduce ? undefined : { opacity: hudOpacity }}
        className="pointer-events-none absolute right-8 bottom-10 hidden xl:block"
      >
        <Rise delay={1.1}>
          <dl className="mono grid gap-2.5 text-[0.7rem] tracking-wide text-ink-muted">
            {profile.hud.map((row) => (
              <div key={row.label} className="flex items-center justify-end gap-3">
                <dt className="flex items-center gap-3 text-ink-faint uppercase">
                  {row.label}
                  <span aria-hidden="true" className="hud-line h-px w-8 rotate-180" />
                </dt>
                <dd className="text-ink-soft">{row.value}</dd>
              </div>
            ))}
          </dl>
          {!reduce && (
            <p className="mono mt-5 text-right text-[0.68rem] tracking-wide text-ink-faint">
              Click anywhere on the field to send a pulse
            </p>
          )}
        </Rise>
      </motion.aside>

      <motion.a
        href="#highlights"
        aria-label="Scroll to highlights"
        style={reduce ? undefined : { opacity: hudOpacity }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint transition-colors hover:text-ink-soft lg:flex"
      >
        <span className="mono text-[0.62rem] tracking-[0.3em] uppercase">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent to-emerald-300"
            animate={reduce ? undefined : { y: ["-100%", "250%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
