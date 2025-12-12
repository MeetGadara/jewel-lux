import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { ProductCard } from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { Link, useLocation } from "wouter";

// Import generated assets
import heroImage from "@assets/generated_images/elegant_woman_wearing_gold_jewelry_in_soft_light.png";
import ringImage from "@assets/generated_images/gold_diamond_ring_on_marble.png";
import necklaceImage from "@assets/generated_images/gold_pendant_necklace_on_silk.png";
import earringsImage from "@assets/generated_images/pearl_drop_earrings_on_stone.png";
import braceletImage from "@assets/generated_images/gold_chain_bracelet_on_wrist.png";

const products = [
  {
    id: "1",
    name: "The Éternel Ring",
    price: 3200,
    category: "Rings",
    image: ringImage,
  },
  {
    id: "2",
    name: "Silk Route Pendant",
    price: 1850,
    category: "Necklaces",
    image: necklaceImage,
  },
  {
    id: "3",
    name: "Lunar Drop Earrings",
    price: 950,
    category: "Earrings",
    image: earringsImage,
  },
  {
    id: "4",
    name: "Heirloom Chain",
    price: 2400,
    category: "Bracelets",
    image: braceletImage,
  },
];

export default function Home() {
    const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Editorial jewelry portrait"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative h-full container mx-auto px-6 flex flex-col justify-center items-start pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl text-white space-y-6"
          >
            <p className="text-sm md:text-base uppercase tracking-[0.2em] font-medium text-white/90">
              New Collection 2025
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.1]">
              Timeless <br />
              <span className="italic">Elegance</span>
            </h1>
            <p className="text-lg text-white/80 max-w-md font-light leading-relaxed">
              Discover our latest collection of handcrafted, sustainable fine jewelry designed for the modern muse.
            </p>
            <div className="pt-4">
              <Link href="/collections">
                <Button 
                    size="lg" 
                    className="bg-white text-black hover:bg-white/90 rounded-none px-8 py-6 text-xs uppercase tracking-widest transition-all"
                >
                    Shop The Collection
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction / Brand Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <span className="text-primary text-xs uppercase tracking-[0.2em] font-semibold mb-4 block">
            The Philosophy
          </span>
          <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-6">
            Jewelry that speaks to the soul, crafted with intention and designed to last forever.
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            At Lumière, we believe that true luxury lies in simplicity. Each piece is a testament to artisanal craftsmanship, 
            blending modern minimalism with classic sophistication.
          </p>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-serif mb-2">Curated Favorites</h2>
              <p className="text-muted-foreground text-sm">Pieces loved by our community</p>
            </div>
            <Link href="/shop">
                <Button variant="link" className="text-foreground hover:text-primary p-0 group">
                View All <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {products.map((product) => (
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
        </div>
      </section>

      {/* Editorial / Split Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[3/4] overflow-hidden bg-muted">
              <img 
                src={heroImage} 
                alt="Craftsmanship" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="space-y-8 lg:pl-10">
              <span className="text-primary text-xs uppercase tracking-[0.2em] font-semibold">
                Artisan Crafted
              </span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                Designed in Paris, <br />
                <span className="italic text-muted-foreground">Loved Worldwide</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our atelier is home to master jewelers who have dedicated their lives to the art of fine jewelry making. 
                Using only conflict-free diamonds and recycled gold, we create pieces that are as ethical as they are beautiful.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <h4 className="font-serif text-2xl mb-2">100%</h4>
                  <p className="text-sm text-muted-foreground">Recycled Gold</p>
                </div>
                <div>
                  <h4 className="font-serif text-2xl mb-2">Ethical</h4>
                  <p className="text-sm text-muted-foreground">Sourcing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6 text-center max-w-xl">
          <Star className="w-6 h-6 mx-auto mb-6 text-primary fill-primary" />
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Join the Inner Circle</h2>
          <p className="text-white/60 mb-8 font-light">
            Subscribe to receive early access to new collections, exclusive events, and styling tips.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-transparent border-b border-white/20 py-3 px-2 text-white placeholder:text-white/40 focus:outline-none focus:border-primary transition-colors"
            />
            <Button className="rounded-none bg-white text-black hover:bg-white/90 px-8 py-3 uppercase tracking-widest text-xs">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-16 border-t border-border">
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

          <div>
            <h4 className="font-medium text-sm uppercase tracking-widest mb-6">Social</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="hover:text-foreground cursor-pointer">Instagram</li>
              <li className="hover:text-foreground cursor-pointer">Pinterest</li>
              <li className="hover:text-foreground cursor-pointer">Facebook</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 pt-12 mt-12 border-t border-border text-center text-xs text-muted-foreground">
          © 2025 Lumière Jewelry. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
