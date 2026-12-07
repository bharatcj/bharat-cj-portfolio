"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { marqueeTech, skillGroups } from "@/data/skills";
import SectionHeading from "./SectionHeading";
import TagSphere from "./TagSphere";

export default function SkillsGrid() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tags = useMemo(
    () =>
      marqueeTech.map((label) => {
        const needle = label.toLowerCase();
        const group = skillGroups.findIndex((g) =>
          g.skills.some((s) => s.toLowerCase().includes(needle))
        );
        return { label, group };
      }),
    []
  );

  function onKey(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: skillGroups.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (keys[e.key] + skillGroups.length) % skillGroups.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <div aria-hidden="true" className="section-glow pointer-events-none absolute inset-x-0 top-0 h-[40rem]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          id="skills-title"
          index="06"
          eyebrow="Skills"
          title="The toolkit behind"
          accent="the systems."
          description="Spin the sphere, or pick a tag to jump to its group. Nine groups, from leadership and backend to store releases, SEO and testing."
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="mx-auto w-full max-w-[520px]">
            <TagSphere tags={tags} activeGroup={active} onPick={setActive} />
          </div>

          <div>
            <div
              role="tablist"
              aria-label="Skill groups"
              aria-orientation="horizontal"
              className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {skillGroups.map((g, i) => {
                const selected = i === active;
                return (
                  <button
                    key={g.title}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`skill-panel-${i}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-[0.82rem] font-medium transition-colors duration-300 ${
                      selected ? "text-emerald-100" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="skill-pill"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                        className="absolute inset-0 rounded-full border border-emerald-300/30 bg-emerald-400/10"
                      />
                    )}
                    {!selected && <span aria-hidden="true" className="absolute inset-0 rounded-full border border-line" />}
                    <span className="relative">{g.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="panel spot mt-6 min-h-[19rem] p-6 sm:p-8">
              {skillGroups.map((g, i) => (
                <div
                  key={g.title}
                  role="tabpanel"
                  id={`skill-panel-${i}`}
                  aria-labelledby={`skill-tab-${i}`}
                  hidden={i !== active}
                  tabIndex={0}
                >
                  <div className="mb-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold text-ink">{g.title}</h3>
                    <span className="mono text-xs text-ink-faint">
                      {String(g.skills.length).padStart(2, "0")} skills
                    </span>
                  </div>
                  {i === active ? (
                    <motion.ul
                      key={g.title}
                      className="flex flex-wrap gap-2"
                      initial="hidden"
                      animate="show"
                      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.025 } } }}
                    >
                      {g.skills.map((s) => (
                        <motion.li
                          key={s}
                          variants={{
                            hidden: { opacity: 0, y: reduce ? 0 : 10, scale: reduce ? 1 : 0.96 },
                            show: { opacity: 1, y: 0, scale: 1, transition: { duration: reduce ? 0 : 0.35 } },
                          }}
                        >
                          <span className="chip text-[0.76rem]">{s}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  ) : (
                    <ul className="flex flex-wrap gap-2">
                      {g.skills.map((s) => (
                        <li key={s}>
                          <span className="chip text-[0.76rem]">{s}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
