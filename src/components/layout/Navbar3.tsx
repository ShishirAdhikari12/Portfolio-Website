import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4 sm:px-6 lg:px-8">
      <nav
        className={[
          "relative mx-auto max-w-5xl rounded-2xl border px-4 py-3 sm:px-5",
          "transition-all duration-300",
          scrolled
            ? "border-border/70 bg-background/90 shadow-lg backdrop-blur-xl"
            : "border-border/40 bg-background/60 backdrop-blur-md",
        ].join(" ")}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="/"
            className="shrink-0 text-sm font-semibold tracking-tight text-foreground sm:text-base"
            onClick={() => setMobileOpen(false)}
          >
            Shishir Adhikari
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-7 md:flex">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/ShishirAdhikari12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:border-primary hover:text-primary md:inline-flex"
            >
              <FaGithub className="h-5 w-5" />
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Let’s talk
            </a>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-primary md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <span className="sr-only">Toggle menu</span>
              <span className="relative block h-4 w-5">
                <span
                  className={[
                    "absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300",
                    mobileOpen ? "translate-y-2 rotate-45" : "",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-opacity duration-300",
                    mobileOpen ? "opacity-0" : "opacity-100",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-3 h-0.5 w-5 rounded-full bg-current transition-transform duration-300",
                    mobileOpen ? "-translate-y-2 -rotate-45" : "",
                  ].join(" ")}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={[
            "md:hidden overflow-hidden transition-all duration-300",
            mobileOpen ? "mt-4 max-h-64 opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;