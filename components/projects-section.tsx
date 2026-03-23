"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { TechIconBadge } from "@/components/tech-icon-badge"

interface Project {
  slug: string
  name: string
  description: string
  technologies: string[]
  github: string | null
  live: string | null
  comingSoon?: boolean
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const { t } = useLanguage()

  const cardContent = (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -4 }}
    >
      <Card className={`group bg-card border-border rounded-none shadow-none transition-colors duration-300 hover:border-accent py-6 ${
        project.comingSoon ? "opacity-60" : ""
      }`}>
        <CardHeader className="px-6 pb-0">
          <CardTitle className="text-lg font-semibold uppercase tracking-wider">
            {project.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="px-6 pt-3 pb-0">
          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechIconBadge
                key={tech}
                tech={tech}
                className="border-border text-muted-foreground group-hover:border-accent/30 group-hover:text-accent transition-colors"
              />
            ))}
          </div>
        </CardContent>

        {!project.comingSoon && (
          <CardFooter className="px-6 pt-6 pb-0 flex items-center gap-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
              >
                {t.projects.github}
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
              >
                {t.projects.live}
              </a>
            )}
            <span className="ml-auto text-xs uppercase tracking-widest text-accent">
              {t.projects.viewDetails} →
            </span>
          </CardFooter>
        )}
      </Card>
    </motion.div>
  )

  if (project.comingSoon) {
    return cardContent
  }

  return (
    <Link href={`/projects/${project.slug}`}>
      {cardContent}
    </Link>
  )
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.span
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 block text-xs uppercase tracking-widest text-muted-foreground"
        >
          {t.projects.sectionLabel}
        </motion.span>

        <div className="grid gap-6 md:grid-cols-2">
          {t.projects.list.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
