"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/lib/language-context"

interface WorkEntry {
  company: string
  role: string
  period: string
  description: string[]
  technologies: string[]
}

function WorkEntryComponent({ work, index }: { work: WorkEntry; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute top-2 left-0 h-full w-px bg-border" />
      {/* Timeline dot */}
      <div className="absolute top-2 left-0 h-2 w-2 -translate-x-[3px] rounded-full bg-accent" />

      <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider">{work.company}</h3>
        <span className="hidden text-xs text-muted-foreground sm:inline">·</span>
        <span className="text-xs text-muted-foreground">{work.role}</span>
        <span className="hidden text-xs text-muted-foreground sm:inline">·</span>
        <span className="text-xs text-accent">{work.period}</span>
      </div>

      <ul className="mb-4 space-y-1">
        {work.description.map((item, i) => (
          <li key={i} className="text-sm leading-relaxed text-muted-foreground">
            — {item}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {work.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded border border-accent/30 px-2 py-1 text-xs uppercase tracking-wider text-accent"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export function WorkSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  return (
    <section id="work" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.span
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 block text-xs uppercase tracking-widest text-muted-foreground"
        >
          {t.work.sectionLabel}
        </motion.span>

        <div className="max-w-3xl">
          {t.work.history.map((work, index) => (
            <WorkEntryComponent key={work.company} work={work} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="mt-20 h-px w-full origin-left bg-border"
        />
      </div>
    </section>
  )
}
