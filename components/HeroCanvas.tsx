"use client";

import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "framer-motion";
import type { SignalCore } from "./three/signalCore";

type Status = "idle" | "ready" | "fallback";

function hasWebGL() {
  try {
    const probe = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (probe.getContext("webgl2") || probe.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function HeroCanvas({
  progress,
  zone,
}: {
  progress: MotionValue<number>;
  zone: React.RefObject<HTMLElement | null>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const area = zone.current;
    if (!wrap || !canvas || !area || !hasWebGL()) return;

    let engine: SignalCore | null = null;
    let disposed = false;
    let visible = true;
    const cleanups: Array<() => void> = [];

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lite =
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(pointer: coarse)").matches ||
      (navigator.hardwareConcurrency ?? 8) <= 4;

    const sync = () => {
      if (!engine) return;
      if (visible && document.visibilityState === "visible") engine.start();
      else engine.stop();
    };

    import("./three/signalCore")
      .then(({ SignalCore }) => {
        if (disposed) return;
        try {
          engine = new SignalCore({
            canvas,
            lite,
            still,
            onLost: () => setStatus("fallback"),
          });
        } catch {
          setStatus("fallback");
          return;
        }
        const current = engine;
        current.onFirstFrame(() => {
          if (!disposed) setStatus("ready");
        });

        const measure = () => {
          const r = wrap.getBoundingClientRect();
          current.resize(r.width, r.height);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(wrap);
        cleanups.push(() => ro.disconnect());

        current.setScroll(progress.get());
        cleanups.push(progress.on("change", (v) => current.setScroll(v)));

        const io = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            sync();
          },
          { threshold: 0 }
        );
        io.observe(wrap);
        cleanups.push(() => io.disconnect());

        const onVisibility = () => sync();
        document.addEventListener("visibilitychange", onVisibility);
        cleanups.push(() => document.removeEventListener("visibilitychange", onVisibility));

        if (!still) {
          const onMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const r = wrap.getBoundingClientRect();
            current.setPointer(
              ((e.clientX - r.left) / r.width) * 2 - 1,
              -(((e.clientY - r.top) / r.height) * 2 - 1)
            );
          };
          const onLeave = () => current.pointerLeave();
          const onDown = (e: PointerEvent) => {
            const target = e.target as HTMLElement | null;
            if (target?.closest("a, button, input, textarea, select, [role='button']")) return;
            current.pulse();
          };
          area.addEventListener("pointermove", onMove, { passive: true });
          area.addEventListener("pointerleave", onLeave);
          area.addEventListener("pointerdown", onDown);
          cleanups.push(() => {
            area.removeEventListener("pointermove", onMove);
            area.removeEventListener("pointerleave", onLeave);
            area.removeEventListener("pointerdown", onDown);
          });
        }

        sync();
      })
      .catch(() => {
        if (!disposed) setStatus("fallback");
      });

    return () => {
      disposed = true;
      for (const fn of cleanups) fn();
      engine?.dispose();
      engine = null;
    };
  }, [progress, zone]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="absolute inset-0">
      <div className={`hero-fallback ${status === "ready" ? "is-hidden" : ""}`}>
        <div className="hero-fallback-core" />
        <div className="hero-fallback-floor" />
      </div>
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-[1400ms] ease-out ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
