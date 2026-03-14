import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { HeroCard } from "@/components/hero-card";
import { ProjectCard } from "@/components/project-card";
import { LinkButton } from "@/components/link-button";
import { AnimatedReveal } from "@/components/animated-reveal";
import { projects } from "@/lib/projects";

const featuredProjects = projects.filter((p) => p.featured);

export default function Home() {
  return (
    <main>
      <Section>
        <HeroCard />
      </Section>

      <Section>
        <AnimatedReveal>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Featured Projects
            </h2>
            <LinkButton
              href="/projects"
              variant="ghost"
              size="sm"
              className="gap-1.5"
            >
              View All <ArrowRight className="size-4" />
            </LinkButton>
          </div>
        </AnimatedReveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <AnimatedReveal key={project.id} delay={i * 0.1}>
              <ProjectCard project={project} index={i} />
            </AnimatedReveal>
          ))}
        </div>
      </Section>
    </main>
  );
}
