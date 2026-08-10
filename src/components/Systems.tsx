import { Reveal, SectionHeading } from "./Reveal";

const PRINCIPLES = [
  { n: "01", title: "API First", body: "Design clear and maintainable REST APIs." },
  { n: "02", title: "Event Driven", body: "Use webhooks and asynchronous workflows to process events." },
  { n: "03", title: "Real Time", body: "Build systems that respond to events immediately." },
  { n: "04", title: "Integration Ready", body: "Connect third-party services into a unified product." },
  {
    n: "05",
    title: "Reliable",
    body: "Think about validation, authentication, background processing and failure handling.",
  },
];

export function Systems() {
  return (
    <section className="border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="04" eyebrow="Principles" title="How I think about systems." />

        <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.06} className={i === 0 ? "lg:col-span-2" : ""}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-hairline bg-surface/60 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary/35">
                <div className="ambient-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <p className="mono-label relative text-primary">{p.n}</p>
                <h3 className="relative mt-6 text-2xl">{p.title}</h3>
                <p className="relative mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const EARLIER = [
  "Meesho Landing Page Clone",
  "Registration Form with Validation",
  "To-Do List",
  "Analog Clock",
  "Calculator",
  "Testimonial Carousel",
];

export function EarlierExperiments() {
  return (
    <section className="border-b border-hairline py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mono-label">Earlier experiments</p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground">
            Early practice builds from learning frontend fundamentals. Kept for context, not as a
            reflection of current work.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-hairline pt-8">
            {EARLIER.map((p) => (
              <li key={p} className="text-sm text-muted-foreground/80">
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
