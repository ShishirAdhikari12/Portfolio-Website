import Section from "../common/Section";

const learningSteps = [
  {
    step: "01",
    title: "Backend foundations",
    text: "Deepening Laravel, PHP, authentication, policies, service container, and clean application structure.",
  },
  {
    step: "02",
    title: "Building real projects",
    text: "Improving with practical apps, APIs, database design, file handling, and product-oriented features.",
  },
  {
    step: "03",
    title: "Modern web workflow",
    text: "Getting more comfortable with React, Inertia, Tailwind, testing, and better deployment habits.",
  },
  {
    step: "04",
    title: "Next role readiness",
    text: "Preparing for junior backend roles, internship-level work, collaboration, and production-minded development.",
  },
];

const LearningPath = () => {
  return (
    <Section id="learning-path" className="scroll-mt-28">
      <div className="space-y-10">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            Learning Path
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Always building. Always improving.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            A short view of what I am actively focusing on right now and the
            direction I want to keep growing in.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {learningSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                {item.step}
              </p>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-foreground">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default LearningPath;