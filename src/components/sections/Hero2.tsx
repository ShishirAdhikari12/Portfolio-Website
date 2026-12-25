import MainButton from "../common/MainButton";
import Section from "../common/Section";

const technologies = [
  "Laravel",
  "PHP",
  "React",
  "TypeScript",
  "Inertia",
  "MySQL",
  "PostgreSQL",
  "Docker",
  "Git",
];

const currentFocus = [
  "Laravel",
  "REST APIs",
  "Database Design",
  "Authentication",
  "Clean Architecture",
  "Deployment",
];

const Hero = () => {
  return (
    <Section id="hero">
      <div className="mx-auto flex min-h-[85vh] max-w-5xl flex-col items-center justify-center text-center">
        {/* Role */}
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
          Full-Stack Developer
        </p>

        {/* Heading */}
        <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Building reliable{" "}
          <span className="text-primary">full-stack applications</span>
          <br />
          with Laravel and React.
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
          I&apos;m{" "}
          <span className="font-semibold text-foreground">Shishir Adhikari</span>
          , a final-year BIT student focused on full-stack development with Laravel
          and React. I build scalable web applications, design APIs, and write clean,
          maintainable code.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#projects">
            <MainButton className="px-7 py-4">View Projects</MainButton>
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border bg-background px-7 py-4 text-sm font-medium transition-all hover:border-primary hover:text-primary"
          >
            Download Resume
          </a>
        </div>

        {/* Technologies */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="my-14 h-px w-full max-w-3xl bg-border" />

        {/* Current focus */}
        <div className="w-full max-w-4xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Currently Building
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {currentFocus.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-card px-4 py-4 text-left transition-colors hover:border-primary"
              >
                <span className="mr-2 text-primary">●</span>
                <span className="text-sm font-medium text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;