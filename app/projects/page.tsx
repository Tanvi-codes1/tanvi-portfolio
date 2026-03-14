import { Section } from "@/components/layout/section";
import { ProjectCard } from "@/components/project-card";
import { AnimatedReveal } from "@/components/animated-reveal";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main>
      <Section>
        <AnimatedReveal>
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
            Projects
          </h1>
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
    </main>
  );
}
