"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CustomCursor } from "@/components/custom-cursor";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/lib/language-context";
import { projectDetails, type ProjectSlug } from "@/lib/project-details";
import { Button } from "@/components/ui/button";
import { TechIconBadge } from "@/components/tech-icon-badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function ProjectDetailContent({ slug }: { slug: string }) {
  const { t, language } = useLanguage();

  const validSlugs: ProjectSlug[] = ["fitness-app", "portfolio"];
  if (!validSlugs.includes(slug as ProjectSlug)) {
    notFound();
  }

  const details = projectDetails[language][slug as ProjectSlug];
  const labels = t.projectDetail;
  const hasVideo = Boolean(details.videoUrl?.trim());

  return (
    <>
      <CustomCursor />
      <Navigation />
      <main className="min-h-screen pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-6">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <Button
              variant="ghost"
              asChild
              className="h-auto p-0 text-xs uppercase tracking-widest text-muted-foreground hover:text-accent hover:bg-transparent"
            >
              <Link href="/#projects">
                <ArrowLeft className="mr-2 size-3" />
                {labels.back}
              </Link>
            </Button>
          </motion.div>

          {/* Project Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-mono text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight mb-12"
          >
            {details.title}
          </motion.h1>

          {/* Video Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-20 overflow-hidden rounded-xl border-2 border-accent"
          >
            {hasVideo ? (
              <video
                controls
                className="w-full aspect-video bg-secondary"
                poster=""
              >
                <source src={details.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="flex aspect-video items-center justify-center bg-secondary px-6 text-center">
                <p className="text-sm uppercase tracking-widest text-muted-foreground">
                  {labels.comingVideo}
                </p>
              </div>
            )}
          </motion.div>

          {/* Architecture Decisions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-2xl font-semibold uppercase tracking-wider mb-8">
              {labels.architecture}
            </h2>

            {/* Tech Stack (always visible) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-4">
                {details.techStack.label}
              </h3>
              <div className="flex flex-wrap gap-3 mb-4">
                {details.techStack.technologies.map((tech: string) => (
                  <TechIconBadge
                    key={tech}
                    tech={tech}
                    className="border-accent px-3 py-1.5 text-accent"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {details.techStack.description}
              </p>
            </motion.div>

            {/* Accordion for other sections */}
            <Accordion
              type="multiple"
              className="w-full"
              defaultValue={["key-decisions", "challenges", "what-different"]}
            >
              <AccordionItem value="key-decisions" className="border-border">
                <AccordionTrigger className="font-mono text-xs uppercase tracking-[0.3em] text-accent hover:no-underline">
                  {details.keyDecisions.label}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {details.keyDecisions.content}
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="challenges" className="border-border">
                <AccordionTrigger className="font-mono text-xs uppercase tracking-[0.3em] text-accent hover:no-underline">
                  {details.challenges.label}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {details.challenges.content}
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="what-different" className="border-border">
                <AccordionTrigger className="font-mono text-xs uppercase tracking-[0.3em] text-accent hover:no-underline">
                  {details.whatDifferent.label}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {details.whatDifferent.content}
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>

          {/* Horizontal rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="h-px w-full origin-left bg-border mt-12"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  return <ProjectDetailContent slug={resolvedParams.slug} />;
}
