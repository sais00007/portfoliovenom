"use client";

import AboutNarrative from "./AboutNarrative";
import CoreExpertise from "./CoreExpertise";
import HowIWork from "./HowIWork";

export default function ServicesPhilosophy() {
  return (
    <section
      id="services"
      className="relative z-10 scroll-mt-20 sm:scroll-mt-24"
    >
      <AboutNarrative />
      <CoreExpertise />
      <HowIWork />
    </section>
  );
}
