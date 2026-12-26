import MainButton from "../common/MainButton";
import Section from "../common/Section";

import { ArrowRight, Download, Code2 } from "lucide-react";
import {
  FaGithub,
  FaLaravel,
  FaPhp,
  FaReact,
  FaDocker,
} from "react-icons/fa";
import { SiMysql, SiPostman } from "react-icons/si";

const technologies = [
  {
    name: "Laravel",
    icon: FaLaravel,
    color: "#FF2D20",
  },
  {
    name: "PHP",
    icon: FaPhp,
    color: "#777BB4",
  },
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#4479A1",
  },
  {
    name: "REST APIs",
    icon: SiPostman,
    color: "#FF6C37",
  },
  {
    name: "Docker",
    icon: FaDocker,
    color: "#2496ED",
  },
];

const Hero = () => {
  return (
    <Section id="hero" className="md:pt-8">
      <div className="grid min-h-[calc(100vh-96px)] items-center gap-10 lg:grid-cols-[1fr_420px]">

        {/* Image */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative flex items-center justify-center p-8 sm:p-10">

            {/* Outer ring */}
            <div className="pointer-events-none absolute inset-0 rounded-full border border-primary/30 shadow-[0_0_40px_hsl(var(--primary)/0.15)]" />

            {/* Inner ring */}
            <div className="pointer-events-none absolute inset-5 rounded-full border border-primary/20" />


            {/* Laravel badge */}
            <div className="absolute left-5 top-8 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card/90 shadow-lg backdrop-blur-sm lg:h-24 lg:w-24">
              <FaLaravel className="h-6 w-6 lg:h-10 lg:w-10 text-[#FF2D20]" />
            </div>


            {/* React badge */}
            <div className="absolute bottom-10 left-5 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card/90 shadow-lg backdrop-blur-sm lg:h-24 lg:w-24">
              <FaReact className="h-6 w-6 lg:h-10 lg:w-10 text-[#61DAFB]" />
            </div>


            {/* Code badge */}
            <div className="absolute right-3 top-12 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card/90 shadow-lg backdrop-blur-sm lg:h-24 lg:w-24">
              <Code2 className="h-6 w-6 lg:h-10 lg:w-10 text-primary" />
            </div>


            {/* Profile image */}
            <div className="relative aspect-square w-56 overflow-hidden rounded-full border border-border bg-card shadow-[0_0_60px_hsl(var(--primary)/0.25)] sm:w-72 lg:w-sm xl:w-lg">
              <img
                src="/profile2.png"
                alt="Shishir Adhikari"
                className="h-full w-full object-cover object-center"
              />
            </div>

          </div>
        </div>


        {/* Content */}
        <div className="order-2 max-w-2xl lg:order-1">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Full-Stack Developer
          </p>


          <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Shishir{" "}
            <span className="text-primary">
              Adhikari
            </span>
          </h1>


          <h2 className="mt-7 text-2xl font-bold leading-snug text-foreground sm:text-3xl">
            Building web applications with{" "}
            <span className="text-primary">
              Laravel
            </span>{" "}
            and{" "}
            <span className="text-primary">
              React
            </span>
            .
          </h2>


          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Final-year BIT student focused on building{" "}
            <span className="font-medium text-foreground">
              full-stack web applications
            </span>
            . I work with Laravel, React, databases, and modern technologies to create
            maintainable software solutions.
          </p>


          <div className="mt-8 flex flex-wrap gap-4">

            <a href="#projects">
              <MainButton className="inline-flex items-center gap-2 px-7 py-4">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </MainButton>
            </a>


            <a
              href="https://github.com/ShishirAdhikari12"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-7 py-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>


            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-7 py-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>

          </div>


          <div className="mt-10 flex flex-wrap gap-3">
            {technologies.map(({ name, icon: Icon, color }) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <Icon
                  className="h-5 w-5"
                  color={color}
                />
                {name}
              </span>
            ))}
          </div>

        </div>

      </div>
    </Section>
  );
};

export default Hero;