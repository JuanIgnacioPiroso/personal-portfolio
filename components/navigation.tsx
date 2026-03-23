"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/lib/language-context";
import { useTheme } from "@/lib/theme-context";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.work, href: "#work" },
    { label: t.nav.education, href: "#education" },
    { label: t.nav.projects, href: "#projects" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-sm border-b border-border"
          : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors"
          >
            Portfolio — Juan Ignacio Piroso
          </Link>
          <div className="flex items-center gap-6">
            <NavigationMenu className="hidden sm:flex" viewport={false}>
              <NavigationMenuList className="gap-6">
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink
                      href={item.href}
                      className="bg-transparent text-xs uppercase tracking-widest text-muted-foreground hover:text-accent hover:bg-transparent focus:bg-transparent p-0"
                    >
                      {item.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Language Toggle */}
            <ToggleGroup
              type="single"
              value={language}
              onValueChange={(value) =>
                value && setLanguage(value as "en" | "es")
              }
              className="h-auto gap-0 rounded-none bg-transparent"
            >
              <ToggleGroupItem
                value="en"
                className="h-auto px-1.5 py-0 text-xs uppercase tracking-widest rounded-none bg-transparent hover:bg-transparent data-[state=on]:bg-transparent data-[state=on]:text-accent data-[state=on]:border-b data-[state=on]:border-accent text-muted-foreground"
              >
                EN
              </ToggleGroupItem>
              <span className="text-muted-foreground text-xs px-1">|</span>
              <ToggleGroupItem
                value="es"
                className="h-auto px-1.5 py-0 text-xs uppercase tracking-widest rounded-none bg-transparent hover:bg-transparent data-[state=on]:bg-transparent data-[state=on]:text-accent data-[state=on]:border-b data-[state=on]:border-accent text-muted-foreground"
              >
                ES
              </ToggleGroupItem>
            </ToggleGroup>

            {/* Theme Toggle */}
            <Switch
              checked={theme === "dark"}
              onCheckedChange={toggleTheme}
              className="data-[state=checked]:bg-accent data-[state=unchecked]:bg-border"
              aria-label="Toggle theme"
            />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
