import type { ReactNode } from "react";

import Footer from "./Footer2";
import FloatingActions from "./FloatingActions";
import Navbar from "./Navbar2";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground">
        <div className="w-full max-w-screen-2xl mx-auto">
          <Navbar />
          <main className="pt-14 sm:pt-16">
            {children}
            </main>
          <Footer />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}