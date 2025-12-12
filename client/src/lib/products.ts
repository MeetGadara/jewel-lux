import ringImage from "@assets/generated_images/gold_diamond_ring_on_marble.png";
import necklaceImage from "@assets/generated_images/gold_pendant_necklace_on_silk.png";
import earringsImage from "@assets/generated_images/pearl_drop_earrings_on_stone.png";
import braceletImage from "@assets/generated_images/gold_chain_bracelet_on_wrist.png";
import silverBracelet from "@assets/generated_images/silver_diamond_tennis_bracelet.png";
import roseGoldRing from "@assets/generated_images/rose_gold_signet_ring.png";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: "Rings" | "Necklaces" | "Earrings" | "Bracelets";
  image: string;
  description: string;
  details: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "The Éternel Ring",
    price: 3200,
    category: "Rings",
    image: ringImage,
    description: "A timeless solitary diamond ring set in 18k recycled gold. The Éternel Ring represents everlasting love and commitment, crafted with precision to maximize brilliance.",
    details: ["18k Recycled Yellow Gold", "1.5ct Lab-Grown Diamond", "Conflict-free sourcing", "Handcrafted in Paris"],
  },
  {
    id: "2",
    name: "Silk Route Pendant",
    price: 1850,
    category: "Necklaces",
    image: necklaceImage,
    description: "Inspired by the fluid movements of silk, this pendant features a brushed gold finish that catches the light with every movement. A statement piece for the modern minimalist.",
    details: ["18k Gold Vermeil", "Adjustable 18-20 inch chain", "Brushed satin finish", "Water-resistant coating"],
  },
  {
    id: "3",
    name: "Lunar Drop Earrings",
    price: 950,
    category: "Earrings",
    image: earringsImage,
    description: "Freshwater pearls suspended from delicate gold hooks. The Lunar Drop Earrings capture the serene beauty of moonlight, perfect for adding a touch of elegance to any ensemble.",
    details: ["Solid 14k Gold", "Genuine Freshwater Pearls", "Lightweight design", "Hypoallergenic"],
  },
  {
    id: "4",
    name: "Heirloom Chain",
    price: 2400,
    category: "Bracelets",
    image: braceletImage,
    description: "A bold yet sophisticated chain bracelet that feels like a second skin. Substantial enough to wear alone, yet simple enough to stack.",
    details: ["18k Solid Gold", "Custom clasp mechanism", "High-polish finish", "Lifetime warranty"],
  },
  {
    id: "5",
    name: "Celestial Band",
    price: 1200,
    category: "Rings",
    image: roseGoldRing,
    description: "A constellation of small diamonds set in a thin gold band. Subtle sparkle for everyday luxury.",
    details: ["14k Rose Gold", "Pave set diamonds", "1.5mm band width", "Stackable design"],
  },
  {
    id: "6",
    name: "Horizon Choker",
    price: 2100,
    category: "Necklaces",
    image: necklaceImage,
    description: "A structured gold choker that sits beautifully at the collarbone. minimal and architectural.",
    details: ["18k Gold Plated Brass", "Hinged opening", "Polished finish", "Modern architectural style"],
  },
  {
    id: "7",
    name: "Midnight Tennis Bracelet",
    price: 4500,
    category: "Bracelets",
    image: silverBracelet,
    description: "An elegant reinterpretation of the classic tennis bracelet, featuring cool silver tones and ethically sourced diamonds.",
    details: ["Platinum setting", "Total 2.5ct diamonds", "Double safety clasp", "Available in 3 lengths"],
  },
  {
    id: "8",
    name: "Signet No. 5",
    price: 1600,
    category: "Rings",
    image: roseGoldRing,
    description: "A modern take on the classic signet ring. Smooth, heavy, and perfect for engraving or wearing plain as a statement of self.",
    details: ["14k Solid Rose Gold", "12g weight", "Polished face", "Comfort fit interior"],
  }
];
