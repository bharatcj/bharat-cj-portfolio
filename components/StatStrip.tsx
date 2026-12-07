"use client";

import { motion, useReducedMotion } from "framer-motion";
import { headlineMetrics } from "@/data/metrics";
import { CountUp } from "./motion";

export default function StatStrip() {
  const reduce = useReducedMotion();
  return (
    <section id="highlights" aria-label="Career highlights" className="relative px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="panel overflow-hidden">
          <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
          <dl className="relative grid grid-cols-2 lg:grid-cols-4">
            {headlineMetrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: reduce ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: reduce ? 0.2 : 0.7, delay: reduce ? 0 : i * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                className={`group relative flex flex-col gap-2 p-6 sm:p-8 lg:p-10 ${
                  i % 2 === 1 ? "border-l border-line" : ""
                } ${i >= 2 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <dt className="order-2 text-sm font-medium text-ink-soft sm:text-[0.95rem]">{m.label}</dt>
                <dd className="order-1 font-display text-[clamp(2.6rem,6vw,4.4rem)] leading-none font-semibold tracking-tight">
                  <span className="text-gradient">
                    {reduce ? (
                      `${m.value.toLocaleString("en-IN")}${m.suffix}`
                    ) : (
                      <CountUp value={m.value} suffix={m.suffix} />
                    )}
                  </span>
                </dd>
                <dd className="order-3 max-w-[16rem] text-[0.8rem] leading-relaxed text-ink-faint">{m.detail}</dd>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-emerald-300 to-transparent transition-transform duration-700 group-hover:scale-x-100 sm:inset-x-8 lg:inset-x-10"
                />
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
