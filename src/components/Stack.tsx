import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "./Reveal";

type Tech = { name: string; category: string; note: string };

const TECH: Tech[] = [
  { name: "Next.js", category: "Frontend", note: "App routing, rendering and production frontends." },
  { name: "React", category: "Frontend", note: "Component-driven interfaces and shared UI state." },
  { name: "TypeScript", category: "Frontend", note: "Typed contracts between UI and API layers." },
  { name: "JavaScript", category: "Frontend", note: "Core language across browser and tooling." },
  { name: "Tailwind CSS", category: "Frontend", note: "Utility styling with a consistent design scale." },
  { name: "Python", category: "Backend", note: "Backend services, scripting and processing logic." },
  { name: "Flask", category: "Backend", note: "REST API services and request handling." },
  { name: "REST APIs", category: "Backend", note: "Clear resource design and predictable responses." },
  { name: "PostgreSQL", category: "Database", note: "Relational schema design and querying." },
  { name: "Supabase", category: "Database", note: "Managed Postgres with auth and realtime." },
  { name: "Webhooks", category: "Architecture", note: "Inbound event ingestion and verification." },
  { name: "Event-driven systems", category: "Architecture", note: "Asynchronous flows triggered by events." },
  { name: "WebSockets", category: "Realtime", note: "Persistent channels for live updates." },
  { name: "Supabase Realtime", category: "Realtime", note: "Database-driven realtime subscriptions." },
  { name: "Meta WhatsApp Business API", category: "Integrations", note: "Business messaging and templates." },
  { name: "Twilio", category: "Integrations", note: "Programmable messaging APIs." },
  { name: "Razorpay", category: "Integrations", note: "Payment workflows and webhook verification." },
  { name: "Git", category: "Tools", note: "Version control and collaboration." },
  { name: "Postman", category: "Tools", note: "API testing and request collections." },
  { name: "Ngrok", category: "Tools", note: "Local tunnelling for webhook development." },
];

const CATEGORIES = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Architecture",
  "Realtime",
  "Integrations",
  "Tools",
];

export function Stack() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Tech | null>(null);
  const items = TECH.filter((t) => filter === "All" || t.category === filter);

  return (
    <section id="stack" className="border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="03" eyebrow="Stack" title="The tools behind the systems.">
          <p>Grouped by the role they play, not by an invented proficiency score.</p>
        </SectionHeading>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Technology categories">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`rounded-full border px-4 py-2 text-xs transition-colors ${
                  filter === c
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-hairline text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <ul className="flex flex-wrap gap-2.5 self-start">
            {items.map((t, i) => (
              <motion.li
                key={t.name}
                layout
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.02, 0.3) }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActive(t)}
                  onFocus={() => setActive(t)}
                  onClick={() => setActive(t)}
                  className={`rounded-lg border px-4 py-2.5 text-sm transition-all ${
                    active?.name === t.name
                      ? "-translate-y-0.5 border-primary/50 bg-primary/10 text-foreground"
                      : "border-hairline bg-surface text-muted-foreground hover:-translate-y-0.5 hover:text-foreground"
                  }`}
                >
                  {t.name}
                </button>
              </motion.li>
            ))}
          </ul>

          <div className="glass min-h-[180px] rounded-2xl p-7 lg:sticky lg:top-28 lg:self-start">
            {active ? (
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <p className="mono-label text-primary">{active.category}</p>
                <h3 className="mt-4 text-2xl">{active.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{active.note}</p>
              </motion.div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Hover or select a technology to see where it sits in the system.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
