import { cn } from "@/lib/utils";
import ColoredTitle from "./ColoredTitle";

interface CardProps {
  className?: string;
  skillTitle: string;
  skillHeading: string;
  skillList: string[];
}

export default function SkillCard({
  className,
  skillTitle,
  skillHeading,
  skillList,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary",
        className
      )}
    >
      <div className="mb-5">
        <ColoredTitle>{skillTitle}</ColoredTitle>
      </div>

      <h3 className="text-2xl font-bold tracking-tight text-foreground">
        {skillHeading}
      </h3>

      <ul className="mt-5 space-y-3">
        {skillList.map((eachSkill) => (
          <li
            key={eachSkill}
            className="flex items-start gap-2 text-sm leading-6 text-muted-foreground"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{eachSkill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}