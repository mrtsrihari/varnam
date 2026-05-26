"use client";

import { MapPin, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export function ProductCard({ item, index }: { item: any, index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="aspect-[4/5] bg-sandal/20 rounded-2xl mb-4 overflow-hidden relative border border-maroon/5 group-hover:border-maroon/20 transition-colors">
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full text-maroon z-10 shadow-sm">
          {item.tag}
        </div>
        
        {/* Hover overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-maroon/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
        
        {/* Placeholder for image */}
        <div className="w-full h-full flex items-center justify-center text-maroon/20 bg-gradient-to-br from-sandal/10 to-turmeric/10">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ShoppingBag className="w-12 h-12" />
          </motion.div>
        </div>
      </div>
      
      <div className="px-1">
        <h3 className="font-bold text-lg mb-1 group-hover:text-terracotta transition-colors">{item.name}</h3>
        <div className="flex items-center text-sm text-foreground/60 mb-2 gap-1 font-medium">
          <MapPin className="w-3.5 h-3.5 text-peacock" /> {item.location} 
          <span className="mx-1">•</span>
          <span className="text-maroon/80">By {item.artisan}</span>
        </div>
        <p className="font-semibold text-maroon text-lg">{item.price}</p>
      </div>
    </motion.div>
  );
}
