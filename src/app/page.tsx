import Link from "next/link";
import { ShoppingBag, Sparkles } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ProductCard } from "@/components/ProductCard";
import { ExploreCard } from "@/components/ExploreCard";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-maroon selection:text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-maroon/10 shadow-sm transition-all">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-maroon/10 p-2 rounded-xl group-hover:bg-maroon/20 transition-colors">
              <Sparkles className="text-turmeric w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-maroon tracking-tight">Varnam</span>
          </Link>
          <nav className="hidden md:flex gap-10 text-sm font-bold text-foreground/80">
            <Link href="#collections" className="hover:text-terracotta transition-colors">Collections</Link>
            <Link href="#explore" className="hover:text-terracotta transition-colors">Explore India</Link>
            <Link href="#artisans" className="hover:text-terracotta transition-colors">Artisans</Link>
          </nav>
          <div className="flex items-center gap-6">
            <Link href="/seller" className="text-sm font-bold text-maroon hover:text-terracotta transition-colors hidden sm:block">
              Seller Hub
            </Link>
            <button className="bg-maroon text-white p-3 rounded-full hover:bg-terracotta shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
              <ShoppingBag className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main>
        <HeroSection />

        {/* Festival Collection */}
        <section id="collections" className="py-32 bg-white relative">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-white" />
          <div className="container mx-auto px-4 relative z-10">
            <AnimatedSection className="flex items-end justify-between mb-16">
              <div className="max-w-2xl">
                <div className="text-turmeric font-bold text-sm tracking-widest uppercase mb-3">Curated For You</div>
                <h2 className="text-4xl md:text-5xl font-bold text-maroon mb-4">Festival Collection</h2>
                <p className="text-foreground/70 text-lg">Handpicked traditional items for upcoming celebrations, directly from local artisans.</p>
              </div>
              <Link href="/collections" className="text-terracotta font-bold hover:underline hidden sm:block">
                View all collection &rarr;
              </Link>
            </AnimatedSection>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: "Brass Diyas Set", artisan: "Ramesh Crafts", location: "Moradabad, UP", price: "₹1,200", tag: "Diwali" },
                { name: "Terracotta Pots", artisan: "Lakshmi Pottery", location: "Kumbakonam, TN", price: "₹450", tag: "Pongal" },
                { name: "Handwoven Saree", artisan: "Weavers Coop", location: "Kanchipuram, TN", price: "₹4,500", tag: "Festive" },
                { name: "Block Print Table Cloth", artisan: "Jaipur Prints", location: "Jaipur, RJ", price: "₹899", tag: "Home" }
              ].map((item, i) => (
                <ProductCard key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Explore India */}
        <section id="explore" className="py-32 bg-sandal/10 relative overflow-hidden">
          <div className="absolute -right-64 -top-64 w-128 h-128 bg-turmeric/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-64 -bottom-64 w-128 h-128 bg-peacock/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="container mx-auto px-4 relative z-10">
            <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
              <div className="text-peacock font-bold text-sm tracking-widest uppercase mb-3">Heritage Map</div>
              <h2 className="text-4xl md:text-5xl font-bold text-maroon mb-6">Explore India</h2>
              <p className="text-foreground/70 text-lg leading-relaxed">
                Discover unique crafts from every corner of the country. Each state has a story to tell, woven into its fabrics and molded into its pottery.
              </p>
            </AnimatedSection>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { state: "Rajasthan", craft: "Block Prints & Pottery", color: "bg-terracotta/10 border border-terracotta/20" },
                { state: "Tamil Nadu", craft: "Tanjore Paintings", color: "bg-turmeric/10 border border-turmeric/20" },
                { state: "Kashmir", craft: "Pashmina & Wood Carving", color: "bg-peacock/10 border border-peacock/20" },
                { state: "West Bengal", craft: "Terracotta & Silk", color: "bg-maroon/10 border border-maroon/20" }
              ].map((region, i) => (
                <ExploreCard key={i} region={region} index={i} />
              ))}
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-maroon text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="text-turmeric w-6 h-6" />
            <span className="text-3xl font-bold tracking-tight">Varnam</span>
          </div>
          <p className="text-white/60 mb-8 max-w-md mx-auto">Colors of India, Crafted for the World. Preserving heritage through digital commerce.</p>
          <div className="pt-8 border-t border-white/10 text-white/40 text-sm">
            © {new Date().getFullYear()} Varnam Marketplace. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
