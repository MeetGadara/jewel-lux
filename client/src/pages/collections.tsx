import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

import ringsBg from "@assets/generated_images/gold_diamond_ring_on_marble.png";
import necklacesBg from "@assets/generated_images/gold_pendant_necklace_on_silk.png";
import earringsBg from "@assets/generated_images/pearl_drop_earrings_on_stone.png";
import braceletsBg from "@assets/generated_images/gold_chain_bracelet_on_wrist.png";

// Map collections to images
const collectionImages: Record<string, string> = {
    "Rings": ringsBg,
    "Necklaces": necklacesBg,
    "Earrings": earringsBg,
    "Bracelets": braceletsBg
};


export default function Collections() {
  const [activeCategory, setActiveCategory] = useState<string>("Rings");
  const [, setLocation] = useLocation();

  const categories = ["Rings", "Necklaces", "Earrings", "Bracelets"];

  const filteredProducts = products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-20 lg:pt-0 min-h-screen flex flex-col lg:flex-row">
          
          {/* Left Side - Visual & Navigation */}
          <div className="w-full lg:w-1/2 relative h-[50vh] lg:h-screen lg:fixed lg:left-0 top-0 overflow-hidden">
             <div className="absolute inset-0 bg-black/20 z-10" />
             <img 
                src={collectionImages[activeCategory] || ringsBg} 
                alt={activeCategory} 
                className="w-full h-full object-cover transition-opacity duration-700"
             />
             
             <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white p-8 text-center">
                <span className="text-sm uppercase tracking-[0.3em] mb-4 font-medium opacity-80">Collection</span>
                <h1 className="text-5xl md:text-7xl font-serif mb-8">{activeCategory}</h1>
                
                <div className="flex gap-6 mt-4">
                    {categories.map(cat => (
                        <button 
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "text-sm uppercase tracking-widest pb-1 border-b transition-all duration-300",
                                activeCategory === cat 
                                    ? "border-white text-white" 
                                    : "border-transparent text-white/60 hover:text-white"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
             </div>
          </div>

          {/* Right Side - Products Grid */}
          <div className="w-full lg:w-1/2 lg:ml-auto bg-background min-h-screen">
             <div className="p-8 md:p-16 lg:pt-32">
                <div className="mb-12">
                   <p className="text-muted-foreground leading-relaxed font-light text-lg">
                      Explore our handcrafted {activeCategory.toLowerCase()} collection. Each piece is designed to be a modern heirloom, blending timeless elegance with contemporary minimalism.
                   </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-12">
                    {filteredProducts.map((product) => (
                         <div key={product.id} onClick={() => setLocation(`/product/${product.id}`)}>
                            <ProductCard
                                id={product.id}
                                name={product.name}
                                price={product.price}
                                image={product.image}
                                category={product.category}
                            />
                        </div>
                    ))}
                </div>
                
                {filteredProducts.length === 0 && (
                    <div className="py-20 text-center text-muted-foreground">
                        No products found in this collection yet.
                    </div>
                )}
             </div>

             {/* Footer embedded for right side scrolling */}
              <footer className="bg-secondary/30 py-16 border-t border-border px-8 md:px-16">
                 <div className="text-center max-w-sm mx-auto">
                    <Star className="w-5 h-5 mx-auto mb-4 text-primary fill-primary" />
                    <h3 className="font-serif text-2xl mb-4">Stay in the Know</h3>
                    <p className="text-sm text-muted-foreground mb-6">
                        Sign up for exclusive access to new drops and events.
                    </p>
                    <div className="flex gap-2">
                        <input 
                        type="email" 
                        placeholder="Email address" 
                        className="flex-1 bg-background border border-border py-2 px-3 text-sm focus:outline-none focus:border-primary"
                        />
                        <Button className="rounded-none uppercase text-xs tracking-widest px-4">
                        Join
                        </Button>
                    </div>
                 </div>
                 <div className="mt-12 pt-8 border-t border-border/50 text-center text-[10px] text-muted-foreground uppercase tracking-widest">
                    © 2025 Lumière Jewelry
                 </div>
              </footer>
          </div>
      </div>
    </div>
  );
}
