import { Section } from "@/components/layout/section";
import { AboutCard } from "@/components/about-card";
import { GalleryGrid } from "@/components/gallery-grid";
import { AnimatedReveal } from "@/components/animated-reveal";
import { experience } from "@/lib/experience";
import { galleryImages } from "@/lib/gallery";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
  return (
    <main>
      <Section>
        <AnimatedReveal>
          <AboutCard />
        </AnimatedReveal>
      </Section>

      <Section>
        <AnimatedReveal>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Experience
          </h2>
        </AnimatedReveal>
        <div className="mt-8 flex flex-col gap-6">
          {experience.map((exp, i) => (
            <AnimatedReveal key={exp.company} delay={i * 0.1}>
              <div className="flex flex-col gap-1 border-l-2 border-border/50 pl-6">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold">
                    {exp.url ? (
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-foreground"
                      >
                        {exp.company}
                      </a>
                    ) : (
                      exp.company
                    )}
                  </h3>
                  {exp.current && (
                    <Badge variant="outline" className="text-xs">
                      Current
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {exp.role} · {exp.type}
                </p>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </Section>

      <Section>
        <AnimatedReveal>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Gallery
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Sneak peek into when I was just playing with Photoshop and
            Illustrator
          </p>
        </AnimatedReveal>
        <div className="mt-8">
          <GalleryGrid images={galleryImages} />
        </div>
      </Section>
    </main>
  );
}
