import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";

const FLOW = [
  "Frontend",
  "Backend APIs",
  "Workflow Engine",
  "Messaging Engine",
  "WhatsApp",
  "Webhook Events",
  "Real-time Updates",
];

const TAGS = [
  "Next.js",
  "TypeScript",
  "Flask",
  "Python",
  "PostgreSQL",
  "WhatsApp Business API",
  "Twilio",
  "Webhooks",
  "WebSockets",
  "Razorpay",
];

const CASE = [
  {
    label: "Problem",
    body: "Business conversations, workflow decisions and payments were spread across disconnected tools, with no single system to route messages, react to events and keep everyone looking at the same state.",
  },
  {
    label: "Solution",
    body: "A full-stack platform where messaging, workflow execution and integrations run as one product: conversations enter through the WhatsApp Business API, workflows decide what happens next, and the interface reflects it in real time.",
  },
  {
    label: "Architecture",
    body: "A Next.js and TypeScript frontend over Flask REST APIs, PostgreSQL for state, webhook endpoints for inbound events, and background workers plus cron jobs for asynchronous processing.",
  },
  {
    label: "Engineering",
    body: "Event-driven flows with webhook verification, dynamic routing logic for outbound messaging, authentication and session handling, and real-time delivery over WebSockets / Supabase Realtime.",
  },
  {
    label: "Integrations",
    body: "Meta WhatsApp Business API and Twilio for messaging, Razorpay for payment workflows and payment webhook verification, with Postman and Ngrok used through development.",
  },
];

function FlowDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });

  return (
    <div ref={ref} className="glass rounded-2xl p-6 md:p-10">
      <p className="mono-label">Event path</p>
      <ol className="mt-7 space-y-0">
        {FLOW.map((step, i) => {
          const start = i / FLOW.length;
          const opacity = useTransform(scrollYProgress, [start, start + 0.14], [0.28, 1]);
          const x = useTransform(scrollYProgress, [start, start + 0.14], [-10, 0]);
          const scaleY = useTransform(scrollYProgress, [start, start + 0.14], [0, 1]);
          return (
            <li key={step}>
              <motion.div
                style={{ opacity, x }}
                className="flex items-center gap-4 rounded-xl border border-hairline bg-surface px-5 py-4"
              >
                <span className="mono-label text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-base md:text-lg">{step}</span>
              </motion.div>
              {i < FLOW.length - 1 ? (
                <motion.div
                  style={{ scaleY }}
                  className="ml-9 h-6 w-px origin-top bg-primary/60"
                  aria-hidden
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function FeaturedProject() {
  return (
    <section id="projects" className="relative border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="Project 01"
          eyebrow="Featured case study"
          title="WhatsApp Automation Platform"
        >
          <p>
            A full-stack automation platform built around real-time messaging, workflow execution,
            API integrations and event-driven communication.
          </p>
        </SectionHeading>

        <Reveal delay={0.1}>
          <ul className="mt-8 flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <li
                key={t}
                className="rounded-full border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] tracking-wide text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div className="space-y-4">
            {CASE.map((block, i) => (
              <Reveal key={block.label} delay={i * 0.05}>
                <article className="group rounded-2xl border border-hairline bg-surface/60 p-6 transition-all hover:border-primary/35 hover:bg-surface-2">
                  <h3 className="mono-label text-foreground">{block.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {block.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <FlowDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
