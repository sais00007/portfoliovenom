"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { Mail, Linkedin, Github, Instagram, FileText, Send } from "lucide-react";

const dockLinks = [
  { label: "Email", href: personalInfo.socialLinks.email, icon: Mail },
  { label: "LinkedIn", href: personalInfo.socialLinks.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", href: personalInfo.socialLinks.github, icon: Github, external: true },
  { label: "Instagram", href: personalInfo.socialLinks.instagram, icon: Instagram, external: true },
  { label: "Request CV", href: `${personalInfo.socialLinks.email}?subject=Resume%20Request`, icon: FileText },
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
    <div className="fixed inset-x-0 bottom-3 sm:bottom-4 z-40 flex justify-center pointer-events-none xl:inset-x-auto xl:bottom-auto xl:left-4 2xl:left-6 xl:top-1/2 xl:-translate-y-1/2">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="pointer-events-auto max-w-[calc(100vw-1.5rem)]"
      >
        <div className="flex flex-row xl:flex-col items-center gap-1.5 sm:gap-2.5 xl:gap-3 bg-card-dark/90 xl:bg-card-dark/85 backdrop-blur-2xl border border-white/15 px-2.5 py-2 sm:px-3.5 sm:py-2.5 xl:px-2.5 xl:py-4 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.85)] hover:border-venom-cyan/50 transition-all duration-300">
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
                className="relative group p-2 sm:p-2.5 rounded-full bg-elevated-dark border border-white/10 text-text-primary hover:text-venom-cyan hover:border-venom-cyan/70 hover:bg-deep-blue/40 transition-all duration-200 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <IconComponent className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-200 group-hover:scale-110" />

                {/* Hover Tooltip (Desktop rail only so mobile taps don't clip off-screen) */}
                <span className="hidden xl:block absolute left-full ml-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-obsidian border border-venom-cyan/40 font-mono text-[10px] text-text-primary font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-xl">
                  {link.label}
                </span>
              </a>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
