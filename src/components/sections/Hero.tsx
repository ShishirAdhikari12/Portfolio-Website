import MainButton from "../common/MainButton";
import Section from "../common/Section";

import { ArrowRight, Code2, Download } from "lucide-react";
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
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "PHP",
    icon: FaPhp,
    color: "#777BB4",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#4479A1",
  },
  {
    name: "Docker",
    icon: FaDocker,
    color: "#2496ED",
  },
  {
    name: "REST APIs",
    icon: SiPostman,
    color: "#FF6C37",
  },
];

const Hero = () => {
  return (
    <Section
      id="hero"
      className="relative overflow-hidden md:pt-8"
    >
      <div className="relative z-10 grid min-h-[calc(100vh-96px)] items-center gap-12 lg:grid-cols-[1fr_440px]">
        {/* Image with Concentric Rings & Floating Badges */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative flex items-center justify-center p-8 sm:p-12">
            {/* Outer subtle ring */}
            <div className="pointer-events-none absolute inset-0 rounded-full border border-orange-500/20" />
            {/* Middle ring */}
            <div className="pointer-events-none absolute inset-4 rounded-full border border-orange-500/35" />

            {/* Floating Laravel Badge (Top-Left) */}
            <div className="absolute left-6 top-6 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-[#131B2E]/90 shadow-lg backdrop-blur-sm sm:h-14 sm:w-14">
              <FaLaravel className="h-6 w-6 text-[#FF2D20]" />
            </div>

            {/* Floating Code Badge (Top-Right) */}
            <div className="absolute right-4 top-10 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-[#131B2E]/90 shadow-lg backdrop-blur-sm sm:h-14 sm:w-14">
              <Code2 className="h-6 w-6 text-[#61DAFB]" />
            </div>

            {/* Floating React Badge (Bottom-Left) */}
            <div className="absolute bottom-8 left-4 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-[#131B2E]/90 shadow-lg backdrop-blur-sm sm:h-14 sm:w-14">
              <FaReact className="h-6 w-6 text-[#61DAFB]" />
            </div>

            {/* Main Glowing Profile Ring */}
            <div className="relative aspect-square w-60 overflow-hidden rounded-full border-4 border-orange-500 bg-[#0F172A] shadow-[0_0_50px_rgba(249,115,22,0.35)] sm:w-72 lg:w-80">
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
          {/* Role Pill Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-orange-400">
            <Code2 className="h-3.5 w-3.5" />
            Full-Stack Developer
          </div>

          <h1 className="text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Shishir{" "}
            <span className="text-[#F47C48]">Adhikari</span>
          </h1>

          <h2 className="mt-6 text-2xl font-bold leading-snug text-white sm:text-3xl">
            Building web applications with{" "}
            <span className="text-[#F47C48]">Laravel</span> and{" "}
            <span className="text-[#F47C48]">React</span>.
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
            Final-year BIT student focused on building{" "}
            <span className="font-medium text-white">
              full-stack web applications
            </span>
            . I work with Laravel, React, databases, and modern technologies to
            create maintainable software solutions.
          </p>

          {/* Action Buttons */}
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
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/50 px-7 py-4 text-sm font-medium text-slate-200 transition-colors hover:border-[#F47C48] hover:text-[#F47C48]"
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/50 px-7 py-4 text-sm font-medium text-slate-200 transition-colors hover:border-[#F47C48] hover:text-[#F47C48]"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
          </div>

          {/* Tech Stack Pills */}
          <div className="mt-9 flex max-w-lg flex-wrap gap-3">
            {technologies.map(({ name, icon: Icon, color }) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-[#131B2E]/90 px-4 py-2 text-sm text-slate-200 backdrop-blur-sm transition-colors hover:border-[#F47C48] hover:text-white"
              >
                <Icon className="h-4 w-4" color={color} />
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