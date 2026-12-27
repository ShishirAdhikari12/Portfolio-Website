import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-screen-2xl">

          <nav
            className={[
              "flex h-20 items-center justify-between rounded-md border",
              "bg-card/80 text-card-foreground backdrop-blur-xl",
              "px-5 lg:px-8 transition-default",
              scrolled && "shadow-lg",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {/* Logo */}

            <a
              href="/"
              className="group flex items-center gap-4 shrink-0"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-semibold">
                SA
              </div>

              <div className="">
                <p className="font-semibold text-xl md:text-2xl leading-none">
                  Shishir Adhikari
                </p>
              </div>
            </a>

            {/* Desktop */}

            <div className="hidden lg:flex items-center gap-2 rounded-md border bg-background p-1">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="
                    rounded-md
                    px-5
                    py-2.5
                    text-sm
                    font-medium
                    text-muted-foreground
                    transition-default
                    hover:bg-accent
                    hover:text-accent-foreground
                  "
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Actions */}

            <div className="hidden lg:flex items-center gap-3">

              <a
                href="https://github.com/ShishirAdhikari12"
                target="_blank"
                rel="noreferrer"
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-md
                  border
                  bg-background
                  text-muted-foreground
                  transition-default
                  hover:bg-accent
                  hover:text-accent-foreground
                "
              >
                <Github size={18} />
              </a>

              <a
                href="#contact"
                className="
                  rounded-md
                  bg-primary
                  px-5
                  py-2.5
                  text-sm
                  font-medium
                  text-primary-foreground
                  transition-default
                  hover:opacity-90
                "
              >
                Let's Talk
              </a>
            </div>

            {/* Mobile */}
            <div className="lg:hidden flex items-center gap-2">
            <div>
              <a
                href="https://github.com/ShishirAdhikari12"
                target="_blank"
                rel="noreferrer"
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-md
                  border
                  bg-background
                  text-muted-foreground
                  transition-default
                  hover:bg-accent
                  hover:text-accent-foreground
                "
              >
                <Github size={18} />
              </a>
            </div>
            <button
              onClick={() => setOpen((v) => !v)}
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                border
                bg-background
                lg:hidden
              "
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}

      <div
        className={[
          "fixed left-4 right-4 top-28 z-40 overflow-hidden rounded-3xl border bg-popover text-popover-foreground transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto max-h-96 opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        ].join(" ")}
      >
        <div className="space-y-2 p-4">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="
                block
                rounded-xl
                px-4
                py-3
                text-muted-foreground
                transition-default
                hover:bg-accent
                hover:text-accent-foreground
              "
            >
              {item.label}
            </a>
          ))}

          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <a
              href="https://github.com/ShishirAdhikari12"
              target="_blank"
              rel="noreferrer"
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                border
                bg-background
              "
            >
              <Github size={18} />
            </a>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="
                rounded-xl
                bg-primary
                px-5
                py-2.5
                text-primary-foreground
              "
            >
              Let's Talk
            </a>
          </div>
        </div>
      </div>
    </>
  );
}