import Section from "../common/Section";

const Education = () => {
  return (
    <Section id="education" className="scroll-mt-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            Education
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Academic background
          </h2>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">
            Bachelor of Information Technology (BIT)
          </h3>

          <p className="mt-3 text-sm font-medium text-muted-foreground">
            Tribhuvan University · Final-year student
          </p>

          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            Focused on software development, databases, web application development,
            and backend systems.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Education;