"use client";

import { useState, useCallback } from "react";
import VenomScrollCanvas from "@/components/VenomScrollCanvas";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ServicesPhilosophy from "@/components/ServicesPhilosophy";
import Projects from "@/components/Projects";
import LeadershipAwards from "@/components/LeadershipAwards";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import SocialDock from "@/components/SocialDock";
import Footer from "@/components/Footer";

export default function Home() {
  const [loadedFrames, setLoadedFrames] = useState(0);
  const [totalFrames, setTotalFrames] = useState(300);
  const [isReady, setIsReady] = useState(false);

  const handleProgress = useCallback((loaded: number, total: number) => {
    setLoadedFrames(loaded);
    setTotalFrames(total);
  }, []);

  const handleReady = useCallback(() => {
    setIsReady(true);
  }, []);

  return (
    <main className="relative min-h-screen bg-obsidian text-text-primary overflow-x-hidden selection:bg-accent-blue selection:text-white xl:pl-16 2xl:pl-0">
      {/* Dynamic Custom Symbiote Cursor */}
      <CustomCursor />

      {/* 300-Frame Scroll-Synchronized Canvas Background */}
      <VenomScrollCanvas
        onProgress={handleProgress}
        onReady={handleReady}
      />

      {/* Loading Screen Overlay with Real Progress */}
      <LoadingScreen
        loadedFrames={loadedFrames}
        totalFrames={totalFrames}
        isReady={isReady}
      />

      {/* Sticky Header Navigation Pill */}
      <Navigation />

      {/* Page Sections (Reference Composition Flow) */}
      <Hero />
      <ServicesPhilosophy />
      <Projects />
      <LeadershipAwards />
      <Skills />
      <Experience />
      <Gallery />
      <Contact />

      {/* Floating Bottom Social Dock & Minimal Footer */}
      <SocialDock />
      <Footer />
    </main>
  );
}
