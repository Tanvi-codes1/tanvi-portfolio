"use client";

import Image from "next/image";
import { ExternalLink, Lock } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/tag";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/projects";

const accentBorderMap: Record<string, string> = {
  "vibrant-coral": "border-vibrant-coral/30 hover:border-vibrant-coral/60",
  "vibrant-violet": "border-vibrant-violet/30 hover:border-vibrant-violet/60",
  "vibrant-teal": "border-vibrant-teal/30 hover:border-vibrant-teal/60",
  "vibrant-amber": "border-vibrant-amber/30 hover:border-vibrant-amber/60",
  "vibrant-rose": "border-vibrant-rose/30 hover:border-vibrant-rose/60",
};

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const borderClass =
    accentBorderMap[project.accentColor] ?? "border-border/50";

  const Wrapper = project.link ? "a" : "div";
  const wrapperProps = project.link
    ? {
        href: project.link,
        target: "_blank" as const,
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <motion.div
      whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className="h-full"
    >
      <Card
        className={cn(
          "group h-full overflow-hidden border-2 p-0 transition-shadow duration-250 hover:shadow-lg",
          borderClass,
          project.link && "cursor-pointer"
        )}
      >
        <Wrapper {...wrapperProps} className="flex h-full flex-col">
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-250 group-hover:scale-105"
            />
          </div>

          <div className="flex flex-1 flex-col gap-3 p-5">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>

            <h3 className="text-lg font-semibold leading-snug tracking-tight">
              {project.title}
            </h3>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-auto pt-2">
              {project.nda ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="size-3" />
                  Under NDA — Contact for details
                </span>
              ) : project.link ? (
                <span
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "gap-1.5 px-0 text-xs"
                  )}
                >
                  View Case Study <ExternalLink className="size-3" />
                </span>
              ) : null}
            </div>
          </div>
        </Wrapper>
      </Card>
    </motion.div>
  );
}
