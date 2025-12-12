import { useParams, useLocation } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { Minus, Plus, ChevronLeft, Star } from "lucide-react";
import { useState } from "react";
import NotFound from "./not-found";
import { ProductCard } from "@/components/ui/product-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ProductDetails() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return <NotFound />;
  }

  const handleAddToCart = () => {
    // Add the item `quantity` times
    for(let i=0; i<quantity; i++) {
        addToCart(product);
    }
  };

  // Get related products (same category, excluding current)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />

      <div className="container mx-auto px-6 py-8">
        <button 
          onClick={() => setLocation("/shop")}
          className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to Shop
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 mb-24">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-secondary overflow-hidden rounded-sm">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Thumbnail placeholders - In a real app, these would be extra images */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-secondary/50 cursor-pointer hover:opacity-80 transition-opacity rounded-sm overflow-hidden">
                   <img src={product.image} className="w-full h-full object-cover opacity-50" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">
              {product.category}
            </p>
            <h1 className="text-3xl md:text-4xl font-serif mb-4">{product.name}</h1>
            <p className="text-2xl font-medium mb-8">${product.price.toLocaleString()}</p>

            <p className="text-muted-foreground leading-relaxed mb-8 font-light">
              {product.description}
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-6">
                 <div className="flex items-center border border-border rounded-sm">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-secondary transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-secondary transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <Button 
                    onClick={handleAddToCart}
                    className="flex-1 h-12 uppercase tracking-widest rounded-none text-xs"
                  >
                    Add to Cart
                  </Button>
              </div>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="details">
                <AccordionTrigger className="font-serif text-lg">Product Details</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
                    {product.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping">
                <AccordionTrigger className="font-serif text-lg">Shipping & Returns</AccordionTrigger>
                <AccordionContent className="text-muted-foreground space-y-2">
                  <p>Free worldwide shipping on all orders over $500.</p>
                  <p>We accept returns within 30 days of delivery for a full refund.</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="care">
                <AccordionTrigger className="font-serif text-lg">Care Guide</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  To maintain the shine of your jewelry, scrub gently with a soft toothbrush and warm water with a drop of dish soap. Avoid contact with perfumes and lotions.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Related Products */}
        <div className="border-t border-border pt-16">
            <h2 className="text-2xl font-serif mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                {relatedProducts.length > 0 ? (
                    relatedProducts.map((product) => (
                        <div key={product.id} onClick={() => setLocation(`/product/${product.id}`)}>
                            <ProductCard
                                id={product.id}
                                name={product.name}
                                price={product.price}
                                image={product.image}
                                category={product.category}
                            />
                        </div>
                    ))
                ) : (
                    <div className="col-span-4 text-center text-muted-foreground py-8">
                        Explore our full collection for more unique pieces.
                    </div>
                )}
            </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="bg-background py-16 border-t border-border mt-12">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold">LUMIÈRE</h3>
            <p className="text-sm text-muted-foreground">
              Fine jewelry for the modern minimalist.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-sm uppercase tracking-widest mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer">All Jewelry</li>
              <li className="hover:text-foreground cursor-pointer">New Arrivals</li>
              <li className="hover:text-foreground cursor-pointer">Rings</li>
              <li className="hover:text-foreground cursor-pointer">Necklaces</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer">FAQ</li>
              <li className="hover:text-foreground cursor-pointer">Shipping & Returns</li>
              <li className="hover:text-foreground cursor-pointer">Care Guide</li>
              <li className="hover:text-foreground cursor-pointer">Contact Us</li>
            </ul>
          </div>

          <div className="space-y-6">
             <h4 className="font-medium text-sm uppercase tracking-widest mb-2">Join Our Newsletter</h4>
             <p className="text-sm text-muted-foreground">Subscribe for exclusive access.</p>
             <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="flex-1 bg-background border border-border py-2 px-3 text-sm focus:outline-none focus:border-primary"
                />
                <Button className="rounded-none uppercase text-xs tracking-widest px-4">
                  Join
                </Button>
             </div>
          </div>
        </div>
        <div className="container mx-auto px-6 pt-12 mt-12 border-t border-border text-center text-xs text-muted-foreground">
          © 2025 Lumière Jewelry. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
