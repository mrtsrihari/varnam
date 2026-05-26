"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export function ExploreCard({ region, index }: { region: any, index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className={`relative p-8 rounded-3xl ${region.color} overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300`}
    >
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10 rotate-45 translate-x-8 -translate-y-8 pointer-events-none group-hover:rotate-90 transition-transform duration-700">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 0 L100 50 L50 100 L0 50 Z" />
        </svg>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-maroon/60 mb-4 font-medium text-sm">
          <MapPin className="w-4 h-4" />
          <span>India</span>
        </div>
        <h3 className="text-2xl font-bold text-maroon mb-2">{region.state}</h3>
        <p className="text-sm font-medium text-foreground/80 mb-6">{region.craft}</p>
        
        <div className="inline-flex items-center text-maroon font-bold text-sm bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm group-hover:bg-white/80 transition-colors">
          Explore Region
        </div>
      </div>
    </motion.div>
  );
}
