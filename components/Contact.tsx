"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { Magnetic } from "./motion";
import { CheckIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  function copyEmail() {
    if (!navigator.clipboard) {
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    navigator.clipboard
      .writeText(profile.email)
      .then(() => {
        setCopied(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2200);
      })
      .catch(() => {
        window.location.href = `mailto:${profile.email}`;
      });
  }

  const swap = { duration: reduce ? 0 : 0.32, ease };
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: reduce ? 0.2 : 0.8, delay: reduce ? 0 : delay, ease },
  });

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden px-5 pt-32 pb-40 sm:px-8 sm:pt-40">
      <div aria-hidden="true" className="floor-wrap pointer-events-none absolute inset-x-0 bottom-0 h-[46%] overflow-hidden">
        <div className="floor" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(16, 185, 129, 0.16), transparent)" }}
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.p {...rise(0)} className="eyebrow mb-6">
          Contact
        </motion.p>
        <motion.h2
          {...rise(0.08)}
          id="contact-title"
          className="font-display text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.98] font-semibold text-ink"
        >
          Let&apos;s build something{" "}
          <span className="font-accent text-gradient-live pr-[0.05em]">worth shipping.</span>
        </motion.h2>
        <motion.p {...rise(0.16)} className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
          Open to collaborations in AI, automation and platform engineering, and to
          conversations about leading teams that deliver.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-11 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Magnetic>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={`Copy email address ${profile.email}`}
              className="btn-primary cursor-pointer"
            >
              <span aria-hidden="true" className="grid overflow-hidden">
                <motion.span
                  className="col-start-1 row-start-1 flex items-center justify-center gap-2"
                  animate={{ y: copied ? "-130%" : "0%" }}
                  transition={swap}
                >
                  <MailIcon className="h-4 w-4" />
                  {profile.email}
                </motion.span>
                <motion.span
                  className="col-start-1 row-start-1 flex items-center justify-center gap-2"
                  animate={{ y: copied ? "0%" : "130%" }}
                  transition={swap}
                >
                  <CheckIcon className="h-4 w-4" />
                  Copied to clipboard
                </motion.span>
              </span>
            </button>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <LinkedInIcon className="h-4 w-4 text-mint" />
              LinkedIn
            </a>
          </Magnetic>
          <Magnetic strength={0.2}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <GitHubIcon className="h-4 w-4 text-mint" />
              GitHub
            </a>
          </Magnetic>
        </motion.div>
        <span aria-live="polite" className="sr-only">
          {copied ? "Email address copied" : ""}
        </span>
        <motion.a
          {...rise(0.3)}
          href={`mailto:${profile.email}`}
          className="link-underline mt-6 inline-block text-sm text-ink-faint transition-colors hover:text-ink-soft"
        >
          or open your mail app
        </motion.a>
      </div>
    </section>
  );
}
