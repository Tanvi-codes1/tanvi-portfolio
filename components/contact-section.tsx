"use client";

import { Mail, FileDown } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { SocialIcon } from "@/components/social-icon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ContactSection() {
  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
        {siteConfig.footerCta}
      </h1>

      <p className="mt-4 max-w-lg text-base text-muted-foreground">
        I&apos;m currently available for new opportunities. Whether you have a
        role, a project, or just want to say hi — I&apos;d love to hear from
        you.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href={`mailto:${siteConfig.email}`}
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "gap-2 text-base"
          )}
        >
          <Mail className="size-5" />
          Send an Email
        </a>
        <a
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "gap-2 text-base"
          )}
        >
          <FileDown className="size-5" />
          Download Resume
        </a>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-2">
        <SocialIcon platform="linkedin" href={siteConfig.socials.linkedin} />
        <SocialIcon platform="twitter" href={siteConfig.socials.twitter} />
        <SocialIcon platform="dribbble" href={siteConfig.socials.dribbble} />
        <SocialIcon platform="instagram" href={siteConfig.socials.instagram} />
        <SocialIcon platform="email" href={`mailto:${siteConfig.email}`} />
      </div>
    </div>
  );
}
