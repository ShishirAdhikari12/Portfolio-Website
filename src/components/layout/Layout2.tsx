import type { ReactNode } from "react";

import Footer from "./Footer2";
import FloatingActions from "./FloatingActions";
import Navbar from "./Navbar2";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-10 sm:pt-12">
        {children}
      </main>

      <Footer />

      <FloatingActions />
    </div>
  );
}