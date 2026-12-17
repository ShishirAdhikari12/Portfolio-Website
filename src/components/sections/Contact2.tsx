import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";

import Section from "../common/Section";
import { contacts } from "@/data/Contacts";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const links = [
    {
      label: "GitHub",
      href: contacts.github,
      description: "Source code and project history.",
    },
    {
      label: "LinkedIn",
      href: contacts.linkedIn,
      description: "Professional profile and updates.",
    },
  ];

  return (
    <Section id="contact" className="scroll-mt-28">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        {/* Left */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            Contact
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Need a backend developer?
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">
            For internships, junior Laravel roles, collaborations, freelance
            work, or project enquiries, reach out by email.
          </p>

          <div className="mt-8 rounded-2xl border border-border bg-card p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Email
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contacts.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <span>{contacts.email}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href="/resume.pdf"
              download="Shishir_Adhikari_Resume.pdf"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                  Availability
                </p>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">
                  Open to junior backend opportunities
                </h3>
              </div>

              <Mail className="h-5 w-5 text-muted-foreground" />
            </div>

            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Available for internship roles, junior Laravel positions,
              product-focused teams, and practical web development work.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                      {item.label}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>

                <p className="mt-6 truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                  {item.href}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;