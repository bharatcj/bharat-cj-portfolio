"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  id,
}: {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}) {
  const reduce = useReducedMotion();
  const center = align === "center";
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: reduce ? 0.2 : 0.8, delay: reduce ? 0 : delay, ease },
  });

  return (
    <div className={`mb-14 sm:mb-16 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <motion.div {...rise(0)} className={`mb-5 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="mono text-[0.72rem] text-ink-faint">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-emerald-400/70 to-transparent" />
        <span className="eyebrow">{eyebrow}</span>
      </motion.div>
      <motion.h2
        {...rise(0.08)}
        id={id}
        className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1] font-semibold text-ink"
      >
        {title}
        {accent && (
          <>
            {" "}
            <span className="font-accent text-gradient pr-[0.05em]">{accent}</span>
          </>
        )}
      </motion.h2>
      {description && (
        <motion.p
          {...rise(0.16)}
          className={`mt-6 text-base leading-relaxed text-ink-muted sm:text-[1.05rem] ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
