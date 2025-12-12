import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [, setLocation] = useLocation();

  const categories = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];

  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />

      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif">The Collection</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Discover our curated selection of fine jewelry, designed to be worn and cherished every day.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16 border-b border-border pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "text-sm uppercase tracking-widest transition-colors py-2 px-4 rounded-sm hover:bg-secondary",
                activeCategory === category
                  ? "bg-foreground text-background font-medium hover:bg-foreground"
                  : "text-muted-foreground"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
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
          <div className="text-center py-20 text-muted-foreground">
            No products found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
