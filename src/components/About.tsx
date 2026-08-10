import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";

const PIPELINE = [
  { label: "User", note: "Interaction" },
  { label: "Frontend", note: "Next.js · React · TypeScript" },
  { label: "API", note: "REST endpoints" },
  { label: "Business Logic", note: "Flask · Python" },
  { label: "Database", note: "PostgreSQL · Supabase" },
  { label: "External Services", note: "WhatsApp · Twilio · Razorpay" },
];

const CAPABILITIES = [
  "Full-stack application development",
  "REST APIs",
  "Webhooks",
  "Real-time systems",
  "Messaging workflows",
  "Third-party integrations",
  "Background processing",
  "Payment workflows",
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 40%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="about" className="border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" eyebrow="About" title="I build systems, not just interfaces.">
          <p>
            I work across the whole path a request travels — the interface a person touches, the
            APIs behind it, the business logic that decides what happens, the database that keeps
            state, and the external services that carry the result out into the world.
          </p>
          <p className="mt-4">
            Most of my work lives in real-time and event-driven territory: messaging workflows,
            webhook processing, background jobs and third-party integrations that have to keep
            working when traffic is not polite.
          </p>
        </SectionHeading>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div ref={ref} className="relative pl-8">
            <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-border" />
            <motion.div
              style={{ height }}
              className="absolute left-[7px] top-2 w-px bg-primary"
            />
            {PIPELINE.map((step, i) => (
              <Reveal key={step.label} delay={i * 0.06} className="relative pb-8 last:pb-0">
                <span className="absolute -left-8 top-1.5 size-[15px] rounded-full border border-border bg-background">
                  <span className="absolute inset-[3px] rounded-full bg-primary/70" />
                </span>
                <p className="font-display text-lg">{step.label}</p>
                <p className="mono-label mt-1 normal-case tracking-normal">{step.note}</p>
              </Reveal>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c} delay={i * 0.04}>
                <div className="glass h-full rounded-xl p-5 transition-colors hover:border-primary/40">
                  <span className="mono-label text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-foreground">{c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
