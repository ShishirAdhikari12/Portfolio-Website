import SmallText from "../common/SmallText";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  const links = [
    {
      label: "GitHub",
      href: "https://github.com/ShishirAdhikari12",
      icon: FaGithub,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shishir--adhikari/",
      icon: FaLinkedin,
    },
    {
      label: "Email",
      href: "mailto:shishiradhikari1829@example.com",
      icon: MdEmail,
    },
  ];

  return (
    <footer className="border-t border-border bg-background px-4 pb-10 pt-14 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-lg font-semibold text-foreground">
              Shishir Adhikari
            </p>
            <SmallText>Backend Developer focused on Laravel and modern web applications.</SmallText>
          </div>

          <div className="flex flex-wrap gap-4">
            {links.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === "Email" ? undefined : "_blank"}
                  rel={link.label === "Email" ? undefined : "noopener noreferrer"}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <SmallText>© 2026 Shishir Adhikari</SmallText>
          <SmallText>Built with Laravel, React, and Tailwind CSS.</SmallText>
        </div>
      </div>
    </footer>
  );
}