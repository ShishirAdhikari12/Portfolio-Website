import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

interface CardProps {
  project: Project;
  index: number;
  className?: string;
}

export default function ProjectCard({ project, index, className }: CardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60",
        className
      )}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-semibold tracking-[0.3em] text-primary">
          0{index + 1}
        </p>

        <span className="rounded-full border border-border bg-background px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          {project.status}
        </span>
      </div>

      {/* Title and description */}
      <div className="mt-6 space-y-4">
        <h3 className="text-2xl font-bold tracking-tight text-foreground">
          {project.title}
        </h3>

        <p className="text-sm leading-7 text-muted-foreground">
          {project.description}
        </p>
      </div>

      {/* Stack */}
      <div className="mt-8 border-t border-border pt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Stack
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Key features */}
      <div className="mt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Key Features
        </p>

        <ul className="mt-4 space-y-3">
          {project.keyFeatures.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-sm leading-6 text-muted-foreground"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Purpose */}
      <div className="mt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Purpose / Outcome
        </p>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          {project.purpose}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          GitHub
        </a>

        {project.links.liveDemo ? (
          <a
            href={project.links.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Live Demo
          </a>
        ) : null}
      </div>
    </article>
  );
}