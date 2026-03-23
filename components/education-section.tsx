"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/lib/language-context"

export function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  return (
    <section id="education" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.span
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 block text-xs uppercase tracking-widest text-muted-foreground"
        >
          {t.education.sectionLabel}
        </motion.span>

        <div className="max-w-3xl">
          {t.education.entries.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-8"
            >
              {/* Timeline line */}
              <div className="absolute top-2 left-0 h-full w-px bg-border" />
              {/* Timeline dot */}
              <div className="absolute top-2 left-0 h-2 w-2 -translate-x-[3px] rounded-full bg-accent" />

              <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider">{edu.institution}</h3>
                <span className="hidden text-xs text-muted-foreground sm:inline">·</span>
                <span className="text-xs text-accent">{edu.period}</span>
              </div>

              <p className="mb-4 text-sm text-muted-foreground">{edu.degree}</p>

              <div className="mb-2">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {t.education.relevantCoursework}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {edu.coursework.join(", ")}
              </p>
            </motion.div>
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
