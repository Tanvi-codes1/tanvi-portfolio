import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { HeroCard } from "@/components/hero-card";
import { ProjectCard } from "@/components/project-card";
import { LinkButton } from "@/components/link-button";
import { projects } from "@/lib/projects";

const featuredProjects = projects.filter((p) => p.featured);

export default function Home() {
  return (
    <main>
      <Section>
        <HeroCard />
      </Section>

      <Section>
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Featured Projects
          </h2>
          <LinkButton href="/projects" variant="ghost" size="sm" className="gap-1.5">
            View All <ArrowRight className="size-4" />
          </LinkButton>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>
    </main>
  );
}
