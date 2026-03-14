"use client";

import Image from "next/image";
import { Mail, Linkedin } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { AvailabilityBadge } from "@/components/availability-badge";
import { cn } from "@/lib/utils";

export function HeroCard() {
  return (
    <Card className="overflow-hidden border-border/50 p-0">
      <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:gap-12 md:p-10">
        <div className="flex flex-col justify-center gap-6">
          {siteConfig.available && <AvailabilityBadge />}

          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {siteConfig.greeting}
            </p>
            <h1 className="mt-2 text-5xl font-bold tracking-tight md:text-7xl">
              {siteConfig.displayName}
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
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
          </div>

          <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
            {siteConfig.tagline}
          </p>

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
        </div>

        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl md:w-64 lg:w-72">
          <Image
            src="/images/profile.svg"
            alt={`${siteConfig.name} — ${siteConfig.role}`}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </Card>
  );
}
