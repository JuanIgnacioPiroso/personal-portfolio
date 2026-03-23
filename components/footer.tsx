"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/language-context"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function Footer() {
  const { t } = useLanguage()

  const socialLinks = [
    { href: "https://github.com/JuanIgnacioPiroso", label: t.footer.github, tooltip: "GitHub" },
    { href: "https://www.linkedin.com/in/juanignaciopiroso/", label: t.footer.linkedin, tooltip: "LinkedIn" },
    { href: "mailto:juanignaciopiroso@gmail.com", label: t.footer.email, tooltip: "Email" },
  ]

  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-between gap-4 sm:flex-row"
        >
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            {t.footer.copyright}
          </p>
          <div className="flex items-center gap-8">
            {socialLinks.map((link) => (
              <Tooltip key={link.href}>
                <TooltipTrigger asChild>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </TooltipTrigger>
                <TooltipContent className="bg-accent text-background">
                  {link.tooltip}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
