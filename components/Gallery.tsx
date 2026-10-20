"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { galleryItems, GalleryItem } from "@/data/portfolioData";
import Lightbox from "./Lightbox";
import { Maximize2, ArrowRight } from "lucide-react";

const archiveStats = [
  { value: "48+", label: "PROJECTS DELIVERED" },
  { value: "12+", label: "INDUSTRIES SERVED" },
  { value: "7+", label: "YEARS OF EXPERIENCE" },
  { value: "100%", label: "COMMITMENT TO IMPACT" },
];

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = ["ALL", "Dashboard", "Process", "Wireframe", "Architecture", "Certificate"];

  const filteredItems = activeCategory === "ALL"
    ? galleryItems
    : galleryItems.filter((i) => i.category === activeCategory);

  return (
    <section id="gallery" className="py-28 relative z-10 bg-obsidian/15 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
          <span>08 // WORK ARCHIVE</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="space-y-2">
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-symbiote-white tracking-tight uppercase leading-[0.85]">
              48 PROJECTS.<br />
              MANY PROBLEMS.<br />
              ONE APPROACH.
            </h2>
            <p className="font-sans text-xs text-text-secondary max-w-xl">
              Solving complex problems with clarity, structure and the right mindset across 48 enterprise initiatives at HiddenBrains.
            </p>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold text-venom-cyan hover:text-symbiote-white uppercase tracking-widest transition-colors self-start md:self-auto"
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Metric Boxes Row (Matching Reference media_1787585083895.jpg) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {archiveStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-card-dark/95 border border-graphite space-y-1 text-center hover:border-venom-cyan/70 hover:shadow-[0_10px_30px_rgba(0,168,214,0.2)] hover:-translate-y-1 transition-all duration-300 shadow-xl"
            >
              <div className="font-display text-4xl sm:text-5xl text-symbiote-white font-extrabold tracking-wide">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] text-venom-cyan font-bold uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-cursor="FILTER"
              className={`px-4 py-2 rounded-xl font-mono text-xs font-bold tracking-wider transition-all border ${
                activeCategory === cat
                  ? "bg-card-dark border-venom-cyan text-symbiote-white shadow-[0_0_15px_rgba(0,168,214,0.6)]"
                  : "bg-card-dark/60 border-graphite text-text-secondary hover:border-venom-cyan/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Image Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onClick={() => setSelectedItem(item)}
              data-cursor="ZOOM"
              className="group relative rounded-2xl bg-card-dark/90 border border-graphite overflow-hidden cursor-pointer hover:border-venom-cyan/80 transition-all duration-400 shadow-xl flex flex-col justify-between"
            >
              {/* Image Frame */}
              <div className={`relative w-full ${item.aspect} bg-obsidian overflow-hidden`}>
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1200px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent opacity-80" />

                {/* Hover Zoom Icon */}
                <div className="absolute inset-0 flex items-center justify-center bg-obsidian/60 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-3.5 rounded-full bg-deep-blue text-symbiote-white shadow-2xl border border-venom-cyan">
                    <Maximize2 className="w-5 h-5 text-venom-cyan" />
                  </div>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-5 space-y-1.5 bg-card-dark relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-venom-cyan font-bold uppercase tracking-widest bg-deep-blue/40 border border-venom-cyan/40 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>
                <h3 className="font-display text-xl text-symbiote-white group-hover:text-venom-cyan transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-[11px] text-text-secondary line-clamp-1">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal Overlay */}
      <Lightbox
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onNavigate={(newItem) => setSelectedItem(newItem)}
      />
    </section>
  );
}
