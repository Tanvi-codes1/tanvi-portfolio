"use client";

import { Linkedin, Mail, Twitter, Dribbble, Instagram } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const icons = {
  linkedin: Linkedin,
  email: Mail,
  twitter: Twitter,
  dribbble: Dribbble,
  instagram: Instagram,
} as const;

const labels = {
  linkedin: "LinkedIn",
  email: "Email",
  twitter: "Twitter",
  dribbble: "Dribbble",
  instagram: "Instagram",
} as const;

export type SocialPlatform = keyof typeof icons;

export function SocialIcon({
  platform,
  href,
}: {
  platform: SocialPlatform;
  href: string;
}) {
  const Icon = icons[platform];
  const label = labels[platform];

  return (
    <a
      href={href}
      target={platform === "email" ? undefined : "_blank"}
      rel={platform === "email" ? undefined : "noopener noreferrer"}
      aria-label={label}
      title={label}
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "text-muted-foreground transition-colors hover:text-foreground"
      )}
    >
      <Icon className="size-5" />
    </a>
  );
}
