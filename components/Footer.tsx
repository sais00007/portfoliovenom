"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Terminal, Shield } from "lucide-react";

export default function Footer() {
  const [time, setTime] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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
    <footer className="bg-obsidian border-t border-graphite py-16 pb-28 text-text-secondary relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-graphite pb-12">
          {/* Brand Left */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-venom-cyan" />
              <span className="font-display text-2xl text-symbiote-white tracking-wide font-bold">
                SAI KUMAR CHUKKA
              </span>
            </div>
            <p className="font-mono text-xs text-text-muted">
              ASSOCIATE PROJECT MANAGER • BUSINESS ANALYST | PRODUCT & TECH
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
            <a href="#services" className="hover:text-venom-cyan transition-colors">Services</a>
            <a href="#projects" className="hover:text-venom-cyan transition-colors">Projects</a>
            <a href="#awards" className="hover:text-venom-cyan transition-colors">Leadership</a>
            <a href="#skills" className="hover:text-venom-cyan transition-colors">Skills</a>
            <a href="#experience" className="hover:text-venom-cyan transition-colors">Experience</a>
            <a href="#contact" className="hover:text-venom-cyan transition-colors">Contact</a>
          </div>

          {/* Back To Top Button */}
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="flex items-center gap-2 p-3 rounded-xl bg-card-dark border border-graphite text-symbiote-white hover:border-venom-cyan hover:text-venom-cyan transition-colors self-start md:self-auto font-mono text-xs"
          >
            <span>TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Technical Footer Details */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-text-muted">
          <div>
            © 2026 SAI KUMAR CHUKKA. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-venom-cyan" suppressHydrationWarning>
              <span className="w-2 h-2 rounded-full bg-venom-cyan animate-pulse" />
              SYS.TIME: {mounted && time ? time : "LIVE"}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-venom-cyan" />
              VERCEL READY
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
