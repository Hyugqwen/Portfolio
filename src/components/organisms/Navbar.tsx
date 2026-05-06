"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if the page has scrolled past the hero section (or a sensible threshold)
      setIsScrolled(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-6 z-40 left-0 right-0 mx-auto w-full max-w-5xl px-6">
      <nav 
        className={`px-6 py-4 flex justify-between items-center rounded-full transition-all duration-300 ${
          isScrolled 
            ? "bg-background/95 border border-card-border shadow-lg backdrop-blur-none" 
            : "glass-panel"
        }`}
      >
        <Link href="/" className="text-xl font-bold font-outfit tracking-tight text-gradient hover:opacity-80 transition-opacity">
          Eugene.
        </Link>
        <div className="flex gap-6 items-center">
          <Link href="/" className="text-sm font-semibold hover:text-primary transition-colors relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/work" className="text-sm font-semibold hover:text-primary transition-colors relative group">
            Work
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/logs" className="text-sm font-semibold hover:text-primary transition-colors relative group">
            Logs
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
