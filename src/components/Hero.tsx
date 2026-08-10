import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SYSTEM_NODES, SYSTEM_EDGES } from "./system-graph";
import { MagneticLink } from "./MagneticLink";

const SystemScene = lazy(() => import("./SystemScene"));

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

function FallbackDiagram() {
  const pos = Object.fromEntries(
    SYSTEM_NODES.map((n) => [n.id, { x: 50 + n.position[0] * 13, y: 50 - n.position[1] * 13 }]),
  );
  return (
    <svg
      viewBox="0 0 100 100"
      className="h-full w-full"
      role="img"
      aria-label="Diagram of a connected system: frontend, APIs, backend, database, messaging integrations"
    >
      {SYSTEM_EDGES.map(([a, b]) => {
        const p = pos[a];
        const q = pos[b];
        if (!p || !q) return null;
        return (
          <line
            key={`${a}-${b}`}
            x1={p.x}
            y1={p.y}
            x2={q.x}
            y2={q.y}
            stroke="currentColor"
            strokeWidth={0.25}
            className="text-muted-foreground/40"
          />
        );
      })}
      {SYSTEM_NODES.map((n) => {
        const p = pos[n.id];
        if (!p) return null;
        return (
          <g key={n.id}>
            <circle cx={p.x} cy={p.y} r={1.5} className="fill-primary" />
            <text
              x={p.x + 2.6}
              y={p.y + 1}
              className="fill-muted-foreground"
              style={{ fontSize: 2.5 }}
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function SystemVisual() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"idle" | "3d" | "2d">("idle");

  useEffect(() => {
    const smallScreen = window.matchMedia("(max-width: 767px)").matches;
    setMode(!smallScreen && supportsWebGL() ? "3d" : "2d");
  }, []);

  return (
    <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[620px]">
      <div className="ambient-glow pointer-events-none absolute inset-0" aria-hidden />
      {mode === "3d" ? (
        <Suspense fallback={<div className="h-full w-full" />}>
          <SystemScene reduced={Boolean(reduce)} />
        </Suspense>
      ) : mode === "2d" ? (
        <div className="absolute inset-0 p-6">
          <FallbackDiagram />
        </div>
      ) : null}
    </div>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-hairline pt-32 pb-16 md:pt-40 md:pb-24"
    >
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        <div>
          <motion.p
            className="mono-label"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
          >
            Hi, I&apos;m Pradeep V.
          </motion.p>
          <motion.h1
            className="mt-6 text-balance text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.25rem]"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease }}
          >
            Full Stack Developer
            <span className="block text-muted-foreground">building real-world systems.</span>
          </motion.h1>
          <motion.p
            className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
          >
            I build real-time, API-driven applications, messaging systems, integrations and
            automation platforms.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
          >
            <MagneticLink
              href="#projects"
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View My Work
            </MagneticLink>
            <MagneticLink
              href="/Pradeep-V-Resume.pdf"
              download
              className="rounded-full border border-input px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
            >
              Download Resume
            </MagneticLink>
            <a
              href="#contact"
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Let&apos;s Connect →
            </a>
          </motion.div>
          <motion.p
            className="mono-label mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Softclinch Consulting Services Pvt Ltd · Chennai
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.1 }}
        >
          <SystemVisual />
        </motion.div>
      </div>
    </section>
  );
}
