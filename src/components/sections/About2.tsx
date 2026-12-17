import Section from "../common/Section";

const focusAreas = [
  {
    title: "Backend Development",
    text: "Laravel, PHP, REST APIs, authentication, and server-side application logic.",
  },
  {
    title: "Database Design",
    text: "Practical schema design, relationships, validation, and data handling.",
  },
  {
    title: "Modern Frontend",
    text: "React, Inertia, and Tailwind when a project needs a clean interface.",
  },
];

const About = () => {
  return (
    <Section id="about" className="scroll-mt-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        {/* Left */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            About
          </p>

          <h2 className="max-w-xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Practical systems.
            <br />
            Thoughtful implementation.
          </h2>
        </div>

        {/* Right */}
        <div className="space-y-8">
          <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
            I am a backend-focused web developer building useful applications
            with Laravel and PHP. I care about clean architecture, reliable
            APIs, authentication, database design, and maintainable code. I also
            use React, Inertia, and Tailwind when a project needs a modern
            frontend.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {focusAreas.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary"
              >
                <h3 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Role Direction
            </p>
            <p className="mt-3 text-sm leading-7 text-foreground">
              Backend web development · Junior roles · Internships · Freelance
              work
            </p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Open to product-focused teams and practical real-world projects.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;