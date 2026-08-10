import { Reveal, SectionHeading } from "./Reveal";

const CERTS = [
  { title: "Data Analytics — ISDC–IOA Associate Programme", meta: "2025" },
  {
    title: "Advanced Web & UI/UX Design Programme",
    meta: "Magic Bus India Foundation · Sponsored by Accenture · 2025",
  },
  { title: "Git & GitHub Bootcamp", meta: "LetsUpgrade · 2025" },
];

export function Education() {
  return (
    <section className="border-b border-hairline py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" eyebrow="Education & certifications" title="Foundation." />

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="border-l border-primary/50 pl-6">
              <p className="mono-label">2021 — 2024 · 79%</p>
              <h3 className="mt-4 text-2xl leading-snug">
                Bachelor of Computer Application (BCA) with Data Analytics
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Bharath Institute of Higher Education and Research, Chennai
              </p>
              <p className="mt-6 text-sm text-muted-foreground">
                Relevant coursework: Data Analytics · Database Systems · Programming
              </p>
            </div>
          </Reveal>

          <ul className="divide-y divide-hairline border-y border-hairline">
            {CERTS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <li className="group flex flex-col gap-1 py-6 transition-colors">
                  <span className="text-base text-foreground transition-colors group-hover:text-primary">
                    {c.title}
                  </span>
                  <span className="mono-label normal-case tracking-normal">{c.meta}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
