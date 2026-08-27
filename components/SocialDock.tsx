"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { Mail, Linkedin, Github, Instagram, FileText, Send } from "lucide-react";

const dockLinks = [
  { label: "Email", href: personalInfo.socialLinks.email, icon: Mail },
  { label: "LinkedIn", href: personalInfo.socialLinks.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", href: personalInfo.socialLinks.github, icon: Github, external: true },
  { label: "Instagram", href: personalInfo.socialLinks.instagram, icon: Instagram, external: true },
  { label: "Resume", href: personalInfo.socialLinks.resume, icon: FileText, external: true },
  { label: "Contact", href: "#contact", icon: Send },
];

export default function SocialDock() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.getElementById(href.substring(1))?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
    >
      <div className="flex items-center gap-2 md:gap-3 bg-card-dark/85 backdrop-blur-2xl border border-white/15 px-4 py-2.5 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.8)] hover:border-accent-bright/50 transition-all">
        {dockLinks.map((link) => {
          const IconComponent = link.icon;
          return (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              onClick={(e) => scrollToContact(e, link.href)}
              aria-label={link.label}
              className="relative group p-2.5 rounded-full bg-elevated-dark border border-white/10 text-text-primary hover:text-accent-bright hover:border-accent-bright/50 hover:bg-accent-blue/20 transition-all shadow-md"
            >
              <IconComponent className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:scale-110" />

              {/* Hover Tooltip */}
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-obsidian border border-accent-bright/40 font-mono text-[10px] text-text-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg">
                {link.label}
              </span>
            </a>
          );
        })}
      </div>
    </motion.div>
  );
}
