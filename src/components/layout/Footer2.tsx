import SmallText from "../common/SmallText";

export default function Footer() {
  const links = [
    { label: "GitHub", href: "https://github.com/ShishirAdhikari12" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shishir--adhikari/" },
    { label: "Email", href: "mailto:shishiradhikari1829@example.com" },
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
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label === "Email" ? undefined : "_blank"}
                rel={link.label === "Email" ? undefined : "noopener noreferrer"}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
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