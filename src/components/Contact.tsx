import { Reveal } from "./Reveal";
import { MagneticLink } from "./MagneticLink";

const EMAIL = "pradeep205.com@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/mr-v-pradeep";
const PORTFOLIO = "https://portfolio-fullstack-git-main-vippradeeps-projects.vercel.app/";
const PHONE = "+91-93441 72966";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      <div className="ambient-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mono-label">Contact</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-6 max-w-3xl text-balance text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Have a system to build?
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Whether it&apos;s a product, API, automation workflow, or full-stack application,
            let&apos;s build something useful.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticLink
              href={`mailto:${EMAIL}`}
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Email Me
            </MagneticLink>
            <MagneticLink
              href={LINKEDIN}
              className="rounded-full border border-input px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-2"
            >
              LinkedIn
            </MagneticLink>
          </div>
        </Reveal>
        <Reveal delay={0.24}>
          <dl className="mt-16 grid gap-8 border-t border-hairline pt-10 sm:grid-cols-3">
            <div>
              <dt className="mono-label">Email</dt>
              <dd className="mt-2 text-sm">
                <a className="hover:text-primary" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono-label">Phone</dt>
              <dd className="mt-2 text-sm">
                <a className="hover:text-primary" href={`tel:${PHONE.replace(/[^+\d]/g, "")}`}>
                  {PHONE}
                </a>
              </dd>
            </div>
            <div>
              <dt className="mono-label">Portfolio</dt>
              <dd className="mt-2 text-sm">
                <a
                  className="hover:text-primary"
                  href={PORTFOLIO}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  vippradeep.github.io/Portfolio
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-hairline py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-display text-sm font-semibold">PV</span>
          <p className="mt-1 text-sm text-muted-foreground">
            Full Stack Developer building real-world systems.
          </p>
        </div>
        <nav aria-label="Footer" className="flex items-center gap-6 text-sm text-muted-foreground">
          <a className="hover:text-foreground" href={LINKEDIN} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <a className="hover:text-foreground" href={`mailto:${EMAIL}`}>
            Email
          </a>
          <a
            className="hover:text-foreground"
            href="https://github.com/vippradeep"
            target="_blank"
            rel="noreferrer noopener"
          >
            GitHub
          </a>
        </nav>
        <p className="text-xs text-muted-foreground">© 2026 Pradeep V</p>
      </div>
    </footer>
  );
}
