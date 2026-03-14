import { Section } from "@/components/layout/section";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main>
      <Section>
        <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
          Projects
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground">
          Here&apos;s proof. I solve real problems across different domains.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>
    </main>
  );
}
