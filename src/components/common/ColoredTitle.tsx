import type { ReactNode } from "react";

interface ColoredTitleProps {
  children: ReactNode;
  className?: string;
}

export default function ColoredTitle({
  children,
  className = "",
}: ColoredTitleProps) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.35em] text-primary ${className}`}
    >
      {children}
    </p>
  );
}