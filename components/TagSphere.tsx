"use client";

import { useEffect, useRef } from "react";

type Props = {
  tags: { label: string; group: number }[];
  activeGroup: number;
  onPick: (group: number) => void;
};

function fibonacciSphere(n: number) {
  const points: [number, number, number][] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    points.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return points;
}

export default function TagSphere({ tags, activeGroup, onPick }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points = fibonacciSphere(tags.length);
    const auto = { x: 0.0011, y: 0.0024 };
    const vel = { x: auto.x, y: auto.y };
    const target = { x: auto.x, y: auto.y };
    const angle = { x: -0.35, y: 0.4 };
    let radius = 200;
    let frame = 0;
    let visible = false;
    let dragging = false;
    let moved = 0;
    let last = { x: 0, y: 0 };

    const measure = () => {
      const r = stage.getBoundingClientRect();
      radius = Math.min(r.width, r.height) * 0.4;
    };

    const draw = () => {
      const cx = Math.cos(angle.x);
      const sx = Math.sin(angle.x);
      const cy = Math.cos(angle.y);
      const sy = Math.sin(angle.y);
      points.forEach(([px, py, pz], i) => {
        const el = itemRefs.current[i];
        if (!el) return;
        const x1 = px * cy + pz * sy;
        const z1 = -px * sy + pz * cy;
        const y2 = py * cx - z1 * sx;
        const z2 = py * sx + z1 * cx;
        const depth = (z2 + 1) / 2;
        el.style.transform = `translate3d(${(x1 * radius).toFixed(1)}px, ${(y2 * radius).toFixed(1)}px, ${(z2 * radius).toFixed(1)}px)`;
        el.style.opacity = (0.18 + depth * 0.82).toFixed(3);
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.filter = depth < 0.35 ? `blur(${((0.35 - depth) * 3).toFixed(2)}px)` : "none";
      });
    };

    const tick = () => {
      frame = 0;
      if (!dragging) {
        vel.x += (target.x - vel.x) * 0.04;
        vel.y += (target.y - vel.y) * 0.04;
      }
      angle.x += vel.x;
      angle.y += vel.y;
      angle.x = Math.max(-1.2, Math.min(1.2, angle.x));
      draw();
      if (visible && !reduce) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && !reduce) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      if (dragging) {
        const dx = e.clientX - last.x;
        const dy = e.clientY - last.y;
        moved += Math.abs(dx) + Math.abs(dy);
        last = { x: e.clientX, y: e.clientY };
        vel.y = dx * 0.006;
        vel.x = -dy * 0.006;
        if (reduce) {
          angle.x += vel.x;
          angle.y += vel.y;
          angle.x = Math.max(-1.2, Math.min(1.2, angle.x));
          draw();
        }
        return;
      }
      if (e.pointerType !== "mouse" || reduce) return;
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      target.y = nx * 0.02;
      target.x = -ny * 0.014;
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      last = { x: e.clientX, y: e.clientY };
    };

    const onUp = () => {
      dragging = false;
    };

    const onLeave = () => {
      target.x = auto.x;
      target.y = auto.y;
    };

    measure();
    draw();
    const ro = new ResizeObserver(() => {
      measure();
      draw();
    });
    ro.observe(stage);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(stage);

    const onClickCapture = (e: MouseEvent) => {
      if (moved > 8) {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("click", onClickCapture, true);

    return () => {
      ro.disconnect();
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("click", onClickCapture, true);
    };
  }, [tags]);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="sphere-stage relative aspect-square w-full max-w-[560px] cursor-grab select-none active:cursor-grabbing"
    >
      <div
        className="pointer-events-none absolute inset-[12%] rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(16, 185, 129, 0.16), rgba(16, 185, 129, 0.04) 60%, transparent 75%)",
        }}
      />
      <div className="pointer-events-none absolute inset-[9%] rounded-full border border-emerald-300/10" />
      <div className="pointer-events-none absolute inset-[9%] rounded-full border border-emerald-300/5 [transform:rotateX(72deg)]" />
      <div className="sphere-world">
        {tags.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            type="button"
            tabIndex={-1}
            onClick={() => t.group >= 0 && onPick(t.group)}
            className="sphere-item"
          >
            <span
              className={`mono rounded-full px-2.5 py-1 text-[0.72rem] tracking-wide transition-colors duration-300 sm:text-[0.8rem] ${
                t.group === activeGroup
                  ? "border border-emerald-300/40 bg-emerald-400/15 text-emerald-100 shadow-[0_0_18px_-4px_rgba(52,211,153,0.7)]"
                  : "border border-transparent text-ink-soft hover:text-emerald-200"
              }`}
            >
              {t.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
