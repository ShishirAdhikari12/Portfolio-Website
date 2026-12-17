import ProjectCard from "../common/ProjectCard";
import Section from "../common/Section";
import { projects } from "@/data/projects";

const Projects = () => {
  return (
    <Section id="projects" className="scroll-mt-28">
      <div className="space-y-10">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            Featured Projects
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            The work behind the skills.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            A small selection of projects that show how I think about backend
            systems, data flow, authentication, and practical implementation.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title ?? index} project={project} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Projects;