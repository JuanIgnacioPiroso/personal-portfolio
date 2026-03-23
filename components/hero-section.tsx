"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/lib/language-context";
import profilePhoto from "@/public/fotoPerfil.jpg";

const letterVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

const AnimatedName = ({ text }: { text: string }) => {
  return (
    <span className="inline-block">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={letterVariants}
          initial="hidden"
          animate="visible"
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative min-h-screen pt-32 pb-20">
      {/* Diagonal lines background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-5">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="diagonal-lines"
              patternUnits="userSpaceOnUse"
              width="40"
              height="40"
              patternTransform="rotate(45)"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="40"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diagonal-lines)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 block text-xs uppercase tracking-widest text-muted-foreground"
        >
          {t.hero.sectionLabel}
        </motion.span>

        {/* 2-column layout: content left, photo right */}
        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          {/* Left column: Name, role, bio, links */}
          <div>
            <div className="mb-12">
              <h1 className="font-serif text-6xl leading-none tracking-tight sm:text-8xl md:text-7xl lg:text-8xl">
                <AnimatedName text="Juan Ignacio" />
              </h1>
              <h1 className="mt-2 font-serif text-6xl leading-none tracking-tight sm:text-8xl md:text-7xl lg:text-8xl">
                <AnimatedName text="Piroso" />
              </h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="mb-12"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-accent whitespace-pre-line">
                {t.hero.role}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mb-16 max-w-xl"
            >
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.hero.bio}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="flex items-center gap-8"
            >
              <a
                href="https://github.com/JuanIgnacioPiroso"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
              >
                {t.hero.github}
              </a>
              <a
                href="https://www.linkedin.com/in/juanignaciopiroso/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
              >
                {t.hero.linkedin}
              </a>
            </motion.div>
          </div>

          {/* Right column: Profile photo (mobile: centered above name) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="order-first flex justify-center md:order-last md:justify-end"
          >
            <div className="profile-grain relative h-64 w-64 overflow-hidden rounded-2xl border-2 border-accent sm:h-80 sm:w-80">
              <Image
                src={profilePhoto}
                alt="Juan Rodríguez profile photo"
                fill
                draggable={false}
                className="select-none object-cover object-[50%_25%]"
                onDragStart={(e) => e.preventDefault()}
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* Horizontal rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.6, duration: 0.8, ease: "easeInOut" }}
          className="mt-20 h-px w-full origin-left bg-border"
        />
      </div>
    </section>
  );
}
