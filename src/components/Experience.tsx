import { Reveal, SectionHeading } from "./Reveal";

const ROLES = [
  {
    title: "Full Stack Developer",
    period: "Aug 2025 — Present",
    company: "Softclinch Consulting Services Pvt Ltd",
    current: true,
    points: [
      "Built frontend interfaces using Next.js and TypeScript for messaging workflows and chat systems",
      "Designed REST APIs using Flask",
      "Integrated frontend applications with backend APIs",
      "Built webhook-based architectures",
      "Implemented real-time updates using WebSockets / Supabase Realtime",
      "Designed dynamic routing logic for outbound messaging workflows",
      "Implemented authentication and session handling",
      "Built background processing using cron jobs and worker processes",
      "Integrated Razorpay payment workflows and webhook verification",
    ],
  },
  {
    title: "Trainee Developer",
    period: "May 2025 — Aug 2025",
    company: "Softclinch Consulting Services Pvt Ltd",
    current: false,
    points: [
      "React.js frontend development",
      "HTML / CSS / Bootstrap",
      "Backend API development",
      "Third-party integrations",
      "Debugging and testing",
      "Application stability improvements",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="02" eyebrow="Experience" title="Where the systems get built.">
          <p>Softclinch Consulting Services Pvt Ltd — from trainee to full stack developer.</p>
        </SectionHeading>

        <div className="mt-16 space-y-4">
          {ROLES.map((role, i) => (
            <Reveal key={role.title} delay={i * 0.08}>
              <article className="glass group grid gap-8 rounded-2xl p-6 transition-colors hover:border-primary/30 md:grid-cols-[240px_1fr] md:p-9">
                <header>
                  <p className="mono-label flex items-center gap-2">
                    {role.period}
                    {role.current ? (
                      <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                    ) : null}
                  </p>
                  <h3 className="mt-3 text-xl">{role.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{role.company}</p>
                </header>
                <ul className="space-y-3">
                  {role.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" aria-hidden />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
