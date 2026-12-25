"use client";

import { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

function formatLocalSystemClock(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());

  const offsetTotalMinutes = -date.getTimezoneOffset();
  const sign = offsetTotalMinutes >= 0 ? "+" : "-";
  const absMinutes = Math.abs(offsetTotalMinutes);
  const offsetHours = pad(Math.floor(absMinutes / 60));
  const offsetMins = pad(absMinutes % 60);

  return {
    year: date.getFullYear(),
    timeString: `${hours}:${minutes}:${seconds} GMT${sign}${offsetHours}:${offsetMins}`,
  };
}

function FooterSystemTelemetry() {
  const [clock, setClock] = useState<{ year: number | null; timeString: string }>({
    year: null,
    timeString: "",
  });

  useEffect(() => {
    const tick = () => {
      setClock(formatLocalSystemClock(new Date()));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const displayYear = clock.year ?? new Date().getFullYear();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs text-text-muted">
      <div suppressHydrationWarning>
        © {displayYear} SAI KUMAR CHUKKA. ALL RIGHTS RESERVED.
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="flex items-center gap-1.5 text-venom-cyan" suppressHydrationWarning>
          <span className="w-2 h-2 rounded-full bg-venom-cyan animate-pulse" />
          SYS.TIME: {clock.timeString || "--:--:-- GMT"}
        </span>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-graphite py-12 sm:py-16 pb-24 sm:pb-28 xl:pb-16 text-text-secondary relative z-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-8 sm:space-y-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8 border-b border-graphite pb-8 sm:pb-12">
          {/* Brand Left */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-venom-cyan shrink-0" />
              <span className="font-display text-xl sm:text-2xl text-symbiote-white tracking-wide font-bold">
                SAI KUMAR CHUKKA
              </span>
            </div>
            <p className="font-mono text-[11px] sm:text-xs text-text-muted leading-relaxed">
              SENIOR BUSINESS ANALYST • BUSINESS ANALYSIS | PRODUCT THINKING | PROJECT DELIVERY
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs">
            <a href="#services" className="hover:text-venom-cyan transition-colors">About</a>
            <a href="#projects" className="hover:text-venom-cyan transition-colors">Projects</a>
            <a href="#awards" className="hover:text-venom-cyan transition-colors">Leadership</a>
            <a href="#skills" className="hover:text-venom-cyan transition-colors">Skills</a>
            <a href="#experience" className="hover:text-venom-cyan transition-colors">Experience</a>
            <a href="#gallery" className="hover:text-venom-cyan transition-colors">Archive</a>
            <a href="#contact" className="hover:text-venom-cyan transition-colors">Contact</a>
          </div>
        </div>

        {/* Dynamic Copyright & Isolated Live Local System Clock */}
        <FooterSystemTelemetry />
      </div>
    </footer>
  );
}
