"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { SocialIcon } from "@/components/social-icon";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <h2 className="text-2xl font-bold tracking-tight md:text-4xl">
          {siteConfig.footerCta}
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <SocialIcon platform="email" href={`mailto:${siteConfig.email}`} />
          <SocialIcon
            platform="linkedin"
            href={siteConfig.socials.linkedin}
          />
          <SocialIcon
            platform="twitter"
            href={siteConfig.socials.twitter}
          />
          <SocialIcon
            platform="dribbble"
            href={siteConfig.socials.dribbble}
          />
          <SocialIcon
            platform="instagram"
            href={siteConfig.socials.instagram}
          />
        </div>

        <div className="mt-6">
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Download Resume
          </a>
        </div>

        <Separator className="my-8" />

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {siteConfig.name} — {siteConfig.role}
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Back to Top <ArrowUp className="ml-1 size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
