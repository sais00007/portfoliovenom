"use client";

import Link from "next/link";
import { Terminal, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-obsidian text-text-primary flex flex-col items-center justify-center p-6 text-center space-y-6 relative overflow-hidden select-none">
      {/* Venom Glow */}
      <div className="absolute w-96 h-96 bg-accent-blue/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="space-y-4 relative z-10 max-w-md">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-card-dark border border-white/15 flex items-center justify-center text-accent-bright shadow-[0_0_30px_rgba(57,169,255,0.3)]">
          <Terminal className="w-8 h-8" />
        </div>

        <h1 className="font-display text-8xl text-transparent bg-clip-text bg-gradient-to-b from-white to-accent-bright">
          404
        </h1>

        <p className="font-mono text-sm text-accent-bright uppercase tracking-widest font-semibold">
          THE SYMBIOTE COULDN'T FIND THIS PAGE.
        </p>

        <p className="font-sans text-xs text-text-muted">
          The requested resource path does not exist or has been relocated within the portfolio system.
        </p>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-text-primary bg-gradient-to-r from-accent-blue to-accent-bright hover:brightness-110 transition-all shadow-[0_0_20px_rgba(22,119,255,0.4)] border border-accent-bright/50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN HOME</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
