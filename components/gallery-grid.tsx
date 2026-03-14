"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@/lib/gallery";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <div>
      <div
        ref={ref}
        className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
      >
        {images.map((image, i) => (
          <motion.div
            key={image.src}
            initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.9 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1 }
                : prefersReducedMotion
                  ? {}
                  : { opacity: 0, scale: 0.9 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.35,
              delay: prefersReducedMotion ? 0 : i * 0.05,
              ease: "easeOut",
            }}
            className="group relative overflow-hidden rounded-lg"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-auto w-full object-cover transition-transform duration-250 group-hover:scale-105"
            />
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={siteConfig.socials.dribbble}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          More on Dribbble
        </a>
        <a
          href={siteConfig.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          Design drills on Instagram
        </a>
      </div>
    </div>
  );
}
