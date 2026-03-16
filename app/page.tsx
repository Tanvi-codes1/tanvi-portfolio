import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { HeroCard } from "@/components/hero-card";
import { ProjectCard } from "@/components/project-card";
import { AboutCard } from "@/components/about-card";
import { GalleryGrid } from "@/components/gallery-grid";
import { ContactSection } from "@/components/contact-section";
import { AnimatedReveal } from "@/components/animated-reveal";
import { projects } from "@/lib/projects";
import { experience } from "@/lib/experience";
import { galleryImages } from "@/lib/gallery";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <Section id="hero">
        <HeroCard />
      </Section>

      {/* Projects */}
      <Section id="projects">
        <AnimatedReveal>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Projects
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Here&apos;s proof. I solve real problems across different domains.
          </p>
        </AnimatedReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <AnimatedReveal key={project.id} delay={i * 0.1}>
              <ProjectCard project={project} index={i} />
            </AnimatedReveal>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about">
        <AnimatedReveal>
          <AboutCard />
        </AnimatedReveal>

        <div className="mt-16">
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
        </div>

        <div className="mt-16">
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
        </div>
      </Section>

      {/* Contact */}
      <Section
        id="contact"
        className="flex min-h-[60vh] items-center justify-center"
      >
        <AnimatedReveal>
          <ContactSection />
        </AnimatedReveal>
      </Section>
    </main>
  );
}
