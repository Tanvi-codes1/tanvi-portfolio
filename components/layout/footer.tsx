"use client";

import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-border/50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 md:px-8">
        <p className="text-sm text-muted-foreground">
          {siteConfig.name} — {siteConfig.role}
        </p>
        <a
          href="#hero"
          aria-label="Back to top"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
        >
          Back to Top <ArrowUp className="ml-1 size-4" />
        </a>
      </div>
    </footer>
  );
}
