"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "./icons";

const links = [
  { href: "#flagship", label: "NEET.info" },
  { href: "#work", label: "Work" },
  { href: "#case-study", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const visible = new Set<string>();
    const pick = () => {
      let best: string | null = null;
      let bestTop = Infinity;
      for (const id of visible) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = Math.abs(el.getBoundingClientRect().top);
        if (top < bestTop) {
          bestTop = top;
          best = id;
        }
      }
      setActive(best);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        pick();
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        setActive(ids[ids.length - 1]);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => buttonRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("a, button")
      );
      const all = [buttonRef.current, ...items].filter(Boolean) as HTMLElement[];
      const index = all.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && index <= 0) {
        e.preventDefault();
        all[all.length - 1].focus();
      } else if (!e.shiftKey && index === all.length - 1) {
        e.preventDefault();
        all[0].focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) close(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const spring = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 36 };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[padding] duration-300 sm:px-8 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <a
          href="#top"
          aria-label="Bharat CJ, back to top"
          className={`group relative z-[60] flex items-center gap-2.5 rounded-full py-1.5 pr-3 pl-1.5 transition-colors duration-300 ${
            scrolled && !open ? "glass" : ""
          }`}
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-500 font-display text-[0.8rem] font-bold text-emerald-950 shadow-[0_0_24px_-4px_rgba(52,211,153,0.7)] transition-transform duration-500 group-hover:rotate-[360deg]">
            BC
          </span>
          <span className="font-display text-[1.05rem] font-semibold tracking-tight text-ink">
            bharat<span className="text-gradient">.cj</span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className={`absolute left-1/2 hidden -translate-x-1/2 rounded-full p-1.5 transition-all duration-300 lg:block ${
            scrolled ? "glass shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)]" : "border border-transparent"
          }`}
        >
          <ul className="flex items-center">
            {links.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <li key={l.href} className="relative">
                  <a
                    href={l.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative z-10 block rounded-full px-4 py-2 text-[0.84rem] font-medium transition-colors duration-300 ${
                      isActive ? "text-emerald-200" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {l.label}
                  </a>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={spring}
                      className="absolute inset-0 rounded-full border border-emerald-300/20 bg-emerald-400/10 shadow-[0_0_20px_-6px_rgba(52,211,153,0.6)]"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-[60] flex items-center gap-2">
          <a
            href={profile.resumePath}
            download
            className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-[0.84rem] font-medium transition-all duration-300 sm:inline-flex ${
              scrolled
                ? "glass border-emerald-300/25 text-emerald-200 hover:border-emerald-300/60"
                : "border-emerald-300/25 bg-emerald-400/5 text-emerald-200 hover:border-emerald-300/60 hover:bg-emerald-400/10"
            }`}
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="glass relative grid h-11 w-11 place-items-center rounded-full text-ink lg:hidden"
          >
            <span
              aria-hidden="true"
              className={`absolute h-[1.5px] w-[18px] rounded bg-current transition-transform duration-300 ${
                open ? "rotate-45" : "-translate-y-[4px]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-[1.5px] w-[18px] rounded bg-current transition-transform duration-300 ${
                open ? "-rotate-45" : "translate-y-[4px]"
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            className="fixed inset-0 z-[55] overflow-y-auto bg-[rgba(5,8,7,0.96)] backdrop-blur-xl lg:hidden"
          >
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative flex min-h-full flex-col px-6 pt-28 pb-10">
              <ul className="flex flex-col gap-1">
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.05 + i * 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
                  >
                    <a
                      href={l.href}
                      onClick={() => close(false)}
                      className="group flex items-baseline gap-4 py-2.5"
                    >
                      <span className="mono text-xs text-emerald-400/70">0{i + 1}</span>
                      <span className="font-display text-[2.1rem] leading-tight font-semibold text-ink transition-colors group-hover:text-emerald-200">
                        {l.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
                <a href={profile.resumePath} download onClick={() => close(false)} className="btn-primary">
                  <DownloadIcon className="h-4 w-4" />
                  Download resume
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="glass grid h-12 w-12 place-items-center rounded-full text-ink-soft"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="glass grid h-12 w-12 place-items-center rounded-full text-ink-soft"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
