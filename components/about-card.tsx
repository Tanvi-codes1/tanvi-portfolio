"use client";

import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { Card } from "@/components/ui/card";

export function AboutCard() {
  return (
    <Card className="overflow-hidden border-border/50 p-0">
      <div className="grid gap-8 p-6 md:grid-cols-[1fr_auto] md:gap-12 md:p-10">
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Hii, {siteConfig.displayName} here
          </h2>

          <div className="flex flex-col gap-4">
            {siteConfig.bio.map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-2">
            <p className="mb-2 text-sm font-medium text-foreground">
              When I&apos;m not designing:
            </p>
            <div className="flex flex-wrap gap-2">
              {siteConfig.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-border/50 px-3 py-1 text-sm text-muted-foreground"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-xl md:w-56 lg:w-64">
          <Image
            src="/images/profile.svg"
            alt={siteConfig.name}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </Card>
  );
}
