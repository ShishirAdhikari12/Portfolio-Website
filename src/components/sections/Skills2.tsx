import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import SkillCard from "../common/SkillCard";
import { skills } from "@/data/skills";

const Skills = () => {
  return (
    <Section id="skills" className="scroll-mt-28">
      <div className="space-y-10">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            Skills
          </p>

          <SectionHeading>
            A focused technical toolkit.
          </SectionHeading>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            The stack below reflects the direction I actually want to grow in:
            backend development, APIs, databases, and modern web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              skillTitle={skill.title}
              skillHeading={skill.heading}
              skillList={skill.skillList}
            />
          ))}
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Working Style
          </p>

          <p className="mt-4 text-sm leading-7 text-foreground">
            Clear communication, ownership, adaptability, attention to detail,
            consistency, learning agility, collaboration, and problem solving.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Skills;