"use client";

import Image from "next/image";
import { Mail, Linkedin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/config";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { AvailabilityBadge } from "@/components/availability-badge";
import { cn } from "@/lib/utils";

function Stagger({
  children,
  index,
  reduced,
}: {
  children: React.ReactNode;
  index: number;
  reduced: boolean | null;
}) {
  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.35,
        delay: reduced ? 0 : index * 0.08,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

export function HeroCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Card className="overflow-hidden border-border/50 p-0">
      <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:gap-12 md:p-10">
        <div className="flex flex-col justify-center gap-6">
          <Stagger index={0} reduced={prefersReducedMotion}>
            {siteConfig.available && <AvailabilityBadge />}
            <div className="mt-4">
              <p className="text-sm font-medium text-muted-foreground">
                {siteConfig.greeting}
              </p>
              <h1 className="mt-2 text-5xl font-bold tracking-tight md:text-7xl">
                {siteConfig.displayName}
              </h1>
            </div>
          </Stagger>

          <Stagger index={1} reduced={prefersReducedMotion}>
            <p className="text-lg text-muted-foreground">
              {siteConfig.role} at{" "}
              <a
                href={siteConfig.company.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline decoration-vibrant-violet underline-offset-4 transition-colors hover:text-vibrant-violet"
              >
                {siteConfig.company.name}
              </a>
            </p>
          </Stagger>

          <Stagger index={2} reduced={prefersReducedMotion}>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              {siteConfig.tagline}
            </p>
          </Stagger>

          <Stagger index={3} reduced={prefersReducedMotion}>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "gap-2"
                )}
              >
                <Mail className="size-4" />
                E-mail
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "gap-2"
                )}
              >
                <Linkedin className="size-4" />
                LinkedIn
              </a>
            </div>
          </Stagger>
        </div>

        <motion.div
          initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.4,
            delay: prefersReducedMotion ? 0 : 0.32,
            ease: "easeOut",
          }}
          className="relative aspect-square w-full overflow-hidden rounded-xl md:aspect-[3/4] md:w-64 lg:w-72"
        >
          <Image
            src="/images/profile.png"
            alt={`${siteConfig.name} — ${siteConfig.role}`}
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </div>
    </Card>
  );
}
