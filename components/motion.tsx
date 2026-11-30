"use client";

import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

export function FadeIn({
  children,
  delay = 0,
  className,
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  staggerDelay = 0.08,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({
  value,
  from,
  suffix = "",
  className,
}: {
  value: number;
  from?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(from ?? 0);
  const spring = useSpring(motionValue, { duration: 1800, bounce: 0 });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(() => {
    const unsub = spring.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent =
          Math.round(latest).toLocaleString("en-IN") + suffix;
      }
    });
    return unsub;
  }, [spring, suffix]);

  return (
    <span ref={ref} className={className}>
      {(from ?? value).toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function TiltCard({
  children,
  className,
  max = 6,
  glare = false,
  depth = false,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
  depth?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const go = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });
  const sgo = useSpring(go, { stiffness: 160, damping: 24 });
  const glareBg = useMotionTemplate`radial-gradient(460px at ${gx}% ${gy}%, rgba(110, 231, 183, 0.11), transparent 70%)`;

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
    gx.set((px + 0.5) * 100);
    gy.set((py + 0.5) * 100);
    go.set(1);
  }

  function onLeave() {
    rx.set(0);
    ry.set(0);
    go.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: srx,
        rotateY: sry,
        transformPerspective: 1000,
        ...(depth && !reduce ? { transformStyle: "preserve-3d" as const } : {}),
      }}
      className={className}
    >
      {children}
      {glare && !reduce && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg, opacity: sgo }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}
    </motion.div>
  );
}

export function DepthRise({
  children,
  className,
  angle = -56,
  y = 24,
  duration = 0.7,
  stagger,
  nested = false,
}: {
  children: ReactNode;
  className?: string;
  angle?: number;
  y?: number;
  duration?: number;
  stagger?: number;
  nested?: boolean;
}) {
  const reduce = useReducedMotion();
  const staggerProps = stagger
    ? { when: "beforeChildren" as const, staggerChildren: stagger, delayChildren: 0.2 }
    : {};
  const variants: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.4, ...staggerProps } },
      }
    : {
        hidden: { opacity: 0, rotateX: angle, y },
        visible: {
          opacity: 1,
          rotateX: 0,
          y: 0,
          transition: { duration, ease: [0.21, 0.47, 0.32, 0.98], ...staggerProps },
        },
      };
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 900, transformOrigin: "50% 100%" }}
      variants={variants}
      {...(nested
        ? {}
        : {
            initial: "hidden" as const,
            whileInView: "visible" as const,
            viewport: { once: true, margin: "-80px" },
          })}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({
  children,
  className,
  strength = 0.3,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 15, mass: 0.4 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({
  text,
  delay = 0,
  stagger = 0.06,
  innerClassName,
}: {
  text: string;
  delay?: number;
  stagger?: number;
  innerClassName?: string;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className={`inline-block ${innerClassName ?? ""}`}
              initial={{ y: "115%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.75,
                delay: delay + i * stagger,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

export function GlowOrb({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  if (useReducedMotion()) {
    return <div className={className} />;
  }
  return (
    <motion.div
      className={className}
      animate={{
        x: [0, 24, -16, 0],
        y: [0, -18, 12, 0],
        scale: [1, 1.06, 0.96, 1],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}
