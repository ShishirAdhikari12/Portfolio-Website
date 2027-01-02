import { Dialog } from "@base-ui/react/dialog";
import { cn } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/types/project";
import {
  FaGithub as Github,
  FaExternalLinkAlt as ExternalLinkAlt,
} from "react-icons/fa";
import { Shield } from "lucide-react";

const statusStyles: Record<ProjectStatus, string> = {
  Live: "border-sky-500/25 bg-sky-500/10 text-sky-400",
  Completed: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
  "In Progress": "border-amber-500/25 bg-amber-500/10 text-amber-400",
  "Team Project": "border-violet-500/25 bg-violet-500/10 text-violet-400",
};

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card";

const outlineButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card";

interface CardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({
  project,
  className,
}: CardProps) {
  return (
    <Dialog.Root>
      <article
        className={cn(
          "group flex h-full min-h-88 flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg sm:p-6",
          className
        )}
      >
        <span
          className={cn(
            "self-start rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
            statusStyles[project.status]
          )}
        >
          {project.status}
        </span>

        <div className="mt-4">
          <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
            {project.description}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 5).map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Dialog.Trigger className={primaryButton}>
            Project Details
          </Dialog.Trigger>

          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className={outlineButton}
          >
            <Github className="size-4" />
            GitHub
          </a>

          {project.links.liveDemo && (
            <a
              href={project.links.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View the live demo of ${project.title}`}
              className={outlineButton}
            >
              <ExternalLinkAlt className="size-3.5" />
              Live Demo
            </a>
          )}

          {project.links.admin && (
            <a
              href={project.links.admin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View the admin panel of ${project.title}`}
              className={outlineButton}
            >
              <Shield className="size-3.5" />
              Admin Panel
            </a>
          )}
        </div>
      </article>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70 opacity-100 backdrop-blur-sm transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 flex max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto rounded-2xl border border-border bg-card p-5 text-foreground shadow-2xl transition-[opacity,scale] duration-200 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <Dialog.Title className="text-2xl font-bold tracking-tight sm:text-3xl">
                {project.title}
              </Dialog.Title>
              <span
                className={cn(
                  "mt-3 inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
                  statusStyles[project.status]
                )}
              >
                {project.status}
              </span>
            </div>
            <Dialog.Close
              aria-label="Close project details"
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              Close
            </Dialog.Close>
          </div>

          <section className="mt-6">
            <h4 className="text-sm font-semibold text-foreground">Overview</h4>
            <Dialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
              {project.description}
            </Dialog.Description>
          </section>

          <section className="mt-5">
            <h4 className="text-sm font-semibold text-foreground">Technology stack</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h4 className="text-sm font-semibold text-foreground">Key features</h4>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground sm:grid-cols-2">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-5">
            <h4 className="text-sm font-semibold text-foreground">Purpose</h4>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {project.purpose}
            </p>
          </section>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className={outlineButton}
            >
              <Github className="size-4" />
              GitHub
            </a>

            {project.links.liveDemo && (
              <a
                href={project.links.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View the live demo of ${project.title}`}
                className={primaryButton}
              >
                <ExternalLinkAlt className="size-3.5" />
                Live Demo
              </a>
            )}
          </div>

          {/* contribotors and their roles and link to github with github icon */}
          {project.contributors?.length ? (
            <section className="mt-6">
              <h4 className="text-sm font-semibold text-foreground">
                Contributors
              </h4>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {project.contributors.map((contributor) => {
                  const cardClasses =
                    "group flex items-center justify-between rounded-xl border border-border bg-background p-4 transition-colors";

                  const content = (
                    <>
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
                          <Github className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">
                            {contributor.name}
                          </p>

                          <p className="text-xs text-muted-foreground">
                            {contributor.role}
                          </p>
                        </div>
                      </div>

                      {contributor.github && (
                        <Github className="size-4 shrink-0 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      )}
                    </>
                  );

                  return contributor.github ? (
                    <a
                      key={contributor.github}
                      href={contributor.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${contributor.name}'s GitHub profile`}
                      className={`${cardClasses} hover:border-primary`}
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={contributor.name}
                      className={cardClasses}
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}