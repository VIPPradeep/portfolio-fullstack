import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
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
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  children,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <p className="mono-label flex items-center gap-3">
          {index ? <span className="text-primary">{index}</span> : null}
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 text-balance text-3xl leading-[1.08] sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {children ? (
        <Reveal delay={0.12}>
          <div className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {children}
          </div>
        </Reveal>
      ) : null}
    </div>
  );
}
