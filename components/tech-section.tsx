"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/language-context";
import { TechIconBadge } from "@/components/tech-icon-badge";

const coreTech = [
  "Java",
  "Spring Boot",
  "Python",
  "PostgreSQL",
  "SQL Server",
  "Docker",
  "Kafka",
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind",
];

export function TechSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section id="stack" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.span
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 block text-xs uppercase tracking-widest text-muted-foreground"
        >
          {t.stack.sectionLabel}
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 max-w-2xl text-sm leading-relaxed text-muted-foreground"
        >
          {t.stack.description}
        </motion.p>

        <div className="flex flex-wrap gap-2.5">
          {coreTech.map((tech) => (
            <TechIconBadge
              key={tech}
              tech={tech}
              className="border-border text-muted-foreground hover:border-accent/40 hover:text-accent transition-colors"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
