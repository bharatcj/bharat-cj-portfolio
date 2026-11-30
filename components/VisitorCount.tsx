"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { CountUp } from "./motion";

const ENDPOINT = "https://views.bharatcj.tech/v1/visits";
const ID_KEY = "bcj.visitor";
const SEEN_KEY = "bcj.counted";
const TIMEOUT_MS = 8000;

type State =
  | { status: "loading" }
  | { status: "ready"; total: number }
  | { status: "failed" };

function read(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function visitorId() {
  const stored = read(ID_KEY);
  if (stored) return stored;
  const fresh =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;
  write(ID_KEY, fresh);
  return fresh;
}

export default function VisitorCount() {
  const reduce = useReducedMotion();
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    let timedOut = false;
    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, TIMEOUT_MS);
    const seen = read(SEEN_KEY) === "1";
    const init: RequestInit = seen
      ? { cache: "no-store", signal: controller.signal }
      : {
          method: "POST",
          cache: "no-store",
          signal: controller.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cid: visitorId() }),
        };
    fetch(ENDPOINT, init)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { total?: unknown; known?: unknown }) => {
        if (typeof data.total !== "number" || !Number.isFinite(data.total)) {
          throw new Error("invalid payload");
        }
        if (!seen && data.known === true) write(SEEN_KEY, "1");
        setState({ status: "ready", total: data.total });
      })
      .catch((err: unknown) => {
        if (!timedOut && err instanceof DOMException && err.name === "AbortError") return;
        setState({ status: "failed" });
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const failed = state.status === "failed";
  const total = state.status === "ready" ? state.total : null;
  const width = total === null ? 3 : total.toLocaleString("en-IN").length;

  return (
    <span
      className={`glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-zinc-300${failed ? " invisible" : ""}`}
      title="Unique visitors, each device counted once"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4 text-emerald-400"
        aria-hidden="true"
      >
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="3" />
      </svg>
      <span
        aria-hidden="true"
        className="mono inline-block text-right font-semibold text-white"
        style={{ minWidth: `${width}ch` }}
      >
        {total === null ? (
          <span className="inline-block h-3 w-[3ch] rounded bg-white/10 align-middle motion-safe:animate-pulse" />
        ) : reduce ? (
          total.toLocaleString("en-IN")
        ) : (
          <CountUp value={total} from={0} />
        )}
      </span>
      <span aria-hidden="true">visitors</span>
      <span className="sr-only">
        {total === null
          ? "Loading visitor count"
          : `${total.toLocaleString("en-IN")} unique visitors`}
      </span>
    </span>
  );
}
