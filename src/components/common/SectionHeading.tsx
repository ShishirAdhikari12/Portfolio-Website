import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  className?: string;
}

export default function SectionHeading({
  children,
  className = "",
}: SectionHeadingProps) {
  return (
    <h2
      className={`text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl ${className}`}
    >
      {children}
    </h2>
  );
}