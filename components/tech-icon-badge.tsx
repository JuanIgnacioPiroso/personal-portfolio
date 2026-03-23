"use client";

import { Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getTechColor, getTechIcon } from "@/lib/tech-icons";

interface TechIconBadgeProps {
  tech: string;
  className?: string;
}

export function TechIconBadge({ tech, className }: TechIconBadgeProps) {
  const Icon = getTechIcon(tech);
  const iconColor = getTechColor(tech);

  return (
    <Badge
      variant="outline"
      className={`rounded px-2 py-1 text-xs uppercase tracking-wider ${className ?? ""}`}
    >
      {Icon ? (
        <Icon className="mr-1.5 size-3.5 shrink-0" style={iconColor ? { color: iconColor } : undefined} />
      ) : (
        <Code2 className="mr-1.5 size-3.5 shrink-0" />
      )}
      {tech}
    </Badge>
  );
}
