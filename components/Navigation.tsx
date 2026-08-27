"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";

const navItems = [
  { label: "SERVICES", href: "#services" },
  { label: "PROJECTS", href: "#projects" },
  { label: "AWARDS", href: "#awards" },
  { label: "SKILLS", href: "#skills" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "GALLERY", href: "#gallery" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      <header className="fixed top-0 left-0 right-0 z-40 px-4 md:px-8 py-5 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto">
          
          {/* Header Outer Pill Box */}
          <div className="w-full flex items-center justify-between bg-bio-dark/90 backdrop-blur-2xl border border-graphite rounded-full px-5 py-2.5 shadow-[0_10px_35px_rgba(0,0,0,0.95)]">
            
            {/* Left Brand Identifier */}
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, "#hero")}
              data-cursor="HOME"
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-deep-blue/50 border border-venom-cyan/70 flex items-center justify-center text-symbiote-white shadow-[0_0_12px_rgba(0,168,214,0.4)]">
                <Terminal className="w-3.5 h-3.5 text-venom-cyan" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-display tracking-widest text-sm text-symbiote-white font-bold uppercase group-hover:text-venom-cyan transition-colors">
                  SAI KUMAR CHUKKA
                </span>
                <span className="text-symbiote-white/30 text-xs font-mono">/</span>
                <span className="font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-wider hidden sm:inline-block">
                  ASSOCIATE PM & BA
                </span>
              </div>
            </a>

            {/* Desktop Navigation Section Links */}
            <nav className="hidden lg:flex items-center gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    data-cursor="NAV"
                    className={`relative px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-widest uppercase transition-all rounded-full ${
                      isActive
                        ? "text-symbiote-white bg-card-dark border border-venom-cyan/80 shadow-[0_0_15px_rgba(0,168,214,0.6)]"
                        : "text-text-secondary hover:text-symbiote-white hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden p-2 rounded-full bg-card-dark border border-graphite text-symbiote-white hover:border-venom-cyan transition-colors"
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
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 lg:hidden bg-obsidian/95 backdrop-blur-2xl pt-28 px-6 pb-12 flex flex-col justify-between overflow-y-auto border-b border-graphite"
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
                      className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                        isActive
                          ? "bg-card-dark border-venom-cyan text-symbiote-white font-bold shadow-lg"
                          : "bg-card-dark/60 border-graphite text-text-secondary"
                      }`}
                    >
                      <span className="font-display text-2xl tracking-wider">{item.label}</span>
                      <span className="font-mono text-xs text-venom-cyan">0{idx + 1}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-8 border-t border-graphite text-center">
              <p className="font-mono text-xs text-text-muted uppercase">
                SAI KUMAR CHUKKA — HYDERABAD / REMOTE
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
