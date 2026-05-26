"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-32 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-turmeric/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-terracotta/10 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />
      <div className="absolute inset-0 bg-maroon/[0.02] -z-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sandal/30 border border-turmeric/30 text-maroon font-medium text-sm mb-4"
          >
            <Sparkles className="w-4 h-4 text-turmeric" />
            <span>Discover the AI-Powered Heritage Marketplace</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-maroon leading-tight"
          >
            Discover India <br/> 
            <span className="text-terracotta relative inline-block">
              Through Craft
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-turmeric/60" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-foreground/80 md:px-12 leading-relaxed"
          >
            Where Indian Culture Meets Smart Commerce. Empowering local artisans and bringing authentic, handcrafted stories directly to your home.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <button className="w-full sm:w-auto px-8 py-4 bg-maroon text-white rounded-full font-medium hover:bg-maroon/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-maroon/20 hover:shadow-xl hover:shadow-maroon/30 hover:-translate-y-1">
              Explore Collections <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white/80 backdrop-blur text-maroon border-2 border-maroon/10 rounded-full font-medium hover:border-maroon/30 hover:bg-sandal/20 transition-all">
              Meet the Artisans
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
