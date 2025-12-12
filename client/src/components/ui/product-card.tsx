import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  className?: string;
}

export function ProductCard({ id, name, price, image, category, className }: ProductCardProps) {
  return (
    <div className={cn("group cursor-pointer", className)}>
      <div className="relative overflow-hidden bg-secondary aspect-square mb-4">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm text-black px-6 py-2 text-xs font-medium uppercase tracking-widest opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-white">
          Add to Cart
        </button>
      </div>
      <div className="text-center space-y-1">
        <p className="text-xs text-muted-foreground uppercase tracking-widest">{category}</p>
        <h3 className="font-serif text-lg text-foreground font-medium">{name}</h3>
        <p className="text-sm font-medium text-primary">${price.toLocaleString()}</p>
      </div>
    </div>
  );
}
