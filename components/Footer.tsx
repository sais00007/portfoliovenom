"use client";

import { useEffect, useState } from "react";
import { personalInfo } from "@/data/portfolioData";
import { ArrowUp, Terminal, Shield } from "lucide-react";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZoneName: "short",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-obsidian border-t border-white/10 py-16 pb-28 text-text-secondary relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/10 pb-12">
          {/* Brand Left */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-accent-bright" />
              <span className="font-display text-2xl text-text-primary tracking-wide">
                SAI KUMAR CHUKKA
              </span>
            </div>
            <p className="font-mono text-xs text-text-muted">
              ASSOCIATE PROJECT MANAGER • BUSINESS ANALYST | PRODUCT & TECH
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
            <a href="#about" className="hover:text-accent-bright transition-colors">About</a>
            <a href="#expertise" className="hover:text-accent-bright transition-colors">Expertise</a>
            <a href="#projects" className="hover:text-accent-bright transition-colors">Projects</a>
            <a href="#experience" className="hover:text-accent-bright transition-colors">Experience</a>
            <a href="#contact" className="hover:text-accent-bright transition-colors">Contact</a>
          </div>

          {/* Back To Top Button */}
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="flex items-center gap-2 p-3 rounded-xl bg-card-dark border border-white/10 text-text-primary hover:border-accent-bright hover:text-accent-bright transition-colors self-start md:self-auto font-mono text-xs"
          >
            <span>TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Technical Footer Details */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-text-muted">
          <div>
            © {new Date().getFullYear()} SAI KUMAR CHUKKA. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-accent-bright">
              <span className="w-2 h-2 rounded-full bg-accent-bright animate-ping" />
              SYS.TIME: {time || "16:42:28 IST"}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-accent-bright" />
              VERCEL READY
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
