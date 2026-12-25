"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";

const navItems = [
  { label: "ABOUT", href: "#services" },
  { label: "PROJECTS", href: "#projects" },
  { label: "LEADERSHIP", href: "#awards" },
  { label: "SKILLS", href: "#skills" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "ARCHIVE", href: "#gallery" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 30);

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 280;

      // If at top, highlight hero
      if (window.scrollY < 200) {
        setActiveSection("hero");
        return;
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Floating Centered Header Navbar Pill */}
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 md:px-8 py-3 sm:py-5 pointer-events-none transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          
          {/* Header Outer Pill Box */}
          <div
            className={`w-full flex items-center justify-between rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 transition-all duration-300 ${
              hasScrolled
                ? "bg-bio-dark/95 backdrop-blur-2xl border border-graphite/90 shadow-[0_12px_40px_rgba(0,0,0,0.98)]"
                : "bg-bio-dark/80 backdrop-blur-xl border border-graphite/60 shadow-[0_10px_35px_rgba(0,0,0,0.9)]"
            }`}
          >
            
            {/* Left Brand Identifier */}
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, "#hero")}
              data-cursor="HOME"
              className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan rounded-full p-1 -m-1 min-w-0"
            >
              <div className="w-7 h-7 rounded-full bg-deep-blue/50 border border-venom-cyan/70 flex items-center justify-center text-symbiote-white shadow-[0_0_12px_rgba(0,168,214,0.4)] group-hover:shadow-[0_0_18px_rgba(0,168,214,0.7)] group-hover:border-venom-cyan transition-all shrink-0">
                <Terminal className="w-3.5 h-3.5 text-venom-cyan" />
              </div>
              <div className="flex items-center gap-2 truncate">
                <span className="font-display tracking-widest text-xs sm:text-sm text-symbiote-white font-bold uppercase group-hover:text-venom-cyan transition-colors truncate">
                  SAI KUMAR CHUKKA
                </span>
                <span className="text-symbiote-white/30 text-xs font-mono hidden sm:inline-block">/</span>
                <span className="font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-wider hidden sm:inline-block whitespace-nowrap">
                  SENIOR BUSINESS ANALYST
                </span>
              </div>
            </a>

            {/* Desktop Navigation Section Links */}
            <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    data-cursor="NAV"
                    className={`relative px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase transition-all rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
                      isActive
                        ? "text-symbiote-white"
                        : "text-text-secondary hover:text-symbiote-white hover:bg-white/5"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-card-dark border border-venom-cyan/80 shadow-[0_0_15px_rgba(0,168,214,0.5)] z-0"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-full bg-card-dark border border-graphite text-symbiote-white hover:border-venom-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[45] lg:hidden bg-obsidian/95 backdrop-blur-2xl pt-24 sm:pt-28 px-4 sm:px-6 pb-24 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              <p className="font-mono text-xs text-venom-cyan tracking-widest uppercase font-bold">
                PORTFOLIO MATRIX
              </p>
              <div className="flex flex-col gap-3">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => scrollToSection(e, item.href)}
                      className={`flex items-center justify-between p-4 rounded-2xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-venom-cyan ${
                        isActive
                          ? "bg-card-dark border-venom-cyan text-symbiote-white font-bold shadow-lg"
                          : "bg-card-dark/60 border-graphite text-text-secondary hover:text-symbiote-white"
                      }`}
                    >
                      <span className="font-display text-2xl tracking-wider">{item.label}</span>
                      <span className="font-mono text-xs text-venom-cyan">0{idx + 1}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-8 text-center">
              <p className="font-mono text-xs text-text-muted uppercase">
                SAI KUMAR CHUKKA — SENIOR BUSINESS ANALYST
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
