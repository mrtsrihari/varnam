"use client";

import { useState } from "react";
import { Sparkles, Upload, IndianRupee, Tag, CheckCircle2, ChevronRight, BarChart3, Package, Users } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SellerDashboard() {
  const [productName, setProductName] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedData, setGeneratedData] = useState<any>(null);

  const handleGenerate = async () => {
    if (!productName) return;
    setIsGenerating(true);
    
    try {
      const res = await fetch("/api/generate-listing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productName })
      });
      const data = await res.json();
      setGeneratedData(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-sandal/5 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-maroon/10 hidden md:flex flex-col">
        <div className="p-6 border-b border-maroon/10">
          <Link href="/" className="flex items-center gap-2 group">
            <Sparkles className="text-turmeric w-5 h-5" />
            <span className="text-xl font-bold text-maroon">Varnam</span>
          </Link>
          <div className="text-xs text-foreground/50 mt-1 uppercase font-bold tracking-wider">Seller Hub</div>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="flex items-center gap-3 px-4 py-3 bg-maroon/5 text-maroon font-medium rounded-xl">
            <Package className="w-5 h-5" /> Products
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-foreground/60 hover:bg-sandal/20 font-medium rounded-xl transition-colors">
            <BarChart3 className="w-5 h-5" /> Analytics
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-foreground/60 hover:bg-sandal/20 font-medium rounded-xl transition-colors">
            <Users className="w-5 h-5" /> Customers
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Add New Product</h1>
            <p className="text-foreground/60 mt-1">Let AI help you write the perfect listing in multiple languages.</p>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-maroon/10 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-turmeric/20 text-maroon flex items-center justify-center font-bold">
              L
            </div>
            <span className="font-medium text-sm">Lakshmi Crafts</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload & Input Section */}
          <div className="bg-white p-6 rounded-3xl border border-maroon/10 shadow-sm">
            <h2 className="text-xl font-bold mb-6 text-maroon flex items-center gap-2">
              1. Product Details
            </h2>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground/80 mb-2">Product Photo</label>
              <div className="border-2 border-dashed border-maroon/20 rounded-2xl p-8 text-center hover:bg-sandal/10 transition-colors cursor-pointer group">
                <div className="w-16 h-16 bg-maroon/5 text-maroon rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8" />
                </div>
                <p className="font-medium text-maroon mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-foreground/50">PNG, JPG up to 10MB</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs text-turmeric font-medium bg-turmeric/10 px-3 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" /> AI Image Enhancement active
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground/80 mb-2">What are you selling?</label>
              <input 
                type="text" 
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Clay Diya, Handwoven Saree..."
                className="w-full px-4 py-3 rounded-xl border border-maroon/20 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon transition-all"
              />
            </div>

            <button 
              onClick={handleGenerate}
              disabled={isGenerating || !productName}
              className="w-full py-4 bg-maroon text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-maroon/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-maroon/20 hover:-translate-y-0.5"
            >
              {isGenerating ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Magic...
                </div>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-turmeric" /> Generate Listing with AI
                </>
              )}
            </button>
          </div>

          {/* AI Output Section */}
          <div className="bg-gradient-to-br from-maroon/5 to-turmeric/5 p-6 rounded-3xl border border-maroon/10 shadow-sm relative overflow-hidden">
            <h2 className="text-xl font-bold mb-6 text-maroon flex items-center gap-2 relative z-10">
              2. AI Generated Result
            </h2>

            {!generatedData && !isGenerating && (
              <div className="h-64 flex flex-col items-center justify-center text-foreground/40 text-center relative z-10">
                <Sparkles className="w-12 h-12 mb-4 opacity-50" />
                <p>Provide product details and let<br/>Varnam AI create the perfect listing.</p>
              </div>
            )}

            {isGenerating && (
              <div className="space-y-4 animate-pulse relative z-10">
                <div className="h-8 bg-maroon/10 rounded-lg w-3/4"></div>
                <div className="h-4 bg-maroon/10 rounded-lg w-full mt-4"></div>
                <div className="h-4 bg-maroon/10 rounded-lg w-full"></div>
                <div className="h-4 bg-maroon/10 rounded-lg w-5/6"></div>
              </div>
            )}

            {generatedData && !isGenerating && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 relative z-10"
              >
                <div>
                  <label className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-1 block">Optimized Title</label>
                  <div className="font-bold text-lg text-foreground bg-white/60 p-3 rounded-lg border border-maroon/5">{generatedData.title}</div>
                </div>

                <div>
                  <label className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-1 block">Description</label>
                  <div className="text-sm text-foreground/80 leading-relaxed bg-white/60 p-3 rounded-lg border border-maroon/5">
                    {generatedData.description}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-1 block text-terracotta flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> The Heritage Story (Generates emotional buying)
                  </label>
                  <div className="text-sm italic text-maroon bg-terracotta/5 p-4 rounded-lg border-l-4 border-terracotta">
                    "{generatedData.story}"
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-1 block">Pricing Suggestion</label>
                    <div className="flex items-center gap-2 font-bold text-peacock bg-peacock/5 p-3 rounded-lg">
                      <IndianRupee className="w-4 h-4" /> {generatedData.suggestedPrice}
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-1 block">Tags</label>
                    <div className="flex flex-wrap gap-1 text-xs">
                      {generatedData.hashtags.map((tag: string) => (
                        <span key={tag} className="bg-white px-2 py-1 rounded border border-maroon/10 text-maroon">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-2 block flex items-center gap-2">
                    Auto-Translations <span className="bg-turmeric/20 text-maroon text-[10px] px-2 py-0.5 rounded-full">Regional reach</span>
                  </label>
                  <div className="space-y-2 text-sm bg-white/60 p-3 rounded-lg border border-maroon/5">
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-maroon min-w-[24px]">HI</span>
                      <span className="text-foreground/80">{generatedData.translations.hi}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-maroon min-w-[24px]">TA</span>
                      <span className="text-foreground/80">{generatedData.translations.ta}</span>
                    </div>
                  </div>
                </div>

                <button className="w-full py-4 bg-terracotta text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-terracotta/90 transition-all shadow-md shadow-terracotta/20 mt-4">
                  <CheckCircle2 className="w-5 h-5" /> Publish Listing
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
