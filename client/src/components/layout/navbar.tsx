import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingBag, Menu, X, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { products } from "@/lib/products";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location, setLocation] = useLocation();
  const { cartCount, setIsCartOpen } = useCart();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Check if we are on the home page. 
  // If NOT on home page, we want the navbar to always have a background or be visible
  // because other pages might not have a dark hero image behind it.
  const isHome = location === "/";

  const navLinks = [
    { name: "Shop", href: "/shop" },
    { name: "Collections", href: "/collections" },
  ];

  const handleSelectProduct = (id: string) => {
    setOpen(false);
    setLocation(`/product/${id}`);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b",
          isScrolled || !isHome
            ? "bg-background/95 backdrop-blur-md border-border py-4 shadow-sm"
            : "bg-transparent py-6 border-transparent"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={cn("text-foreground", !isScrolled && isHome && "text-white hover:text-white/80")}>
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-8 mt-10">
                  {navLinks.map((link) => (
                    <Link key={link.name} href={link.href}>
                      <a className="text-2xl font-serif text-foreground hover:text-primary transition-colors">
                        {link.name}
                      </a>
                    </Link>
                  ))}
                  <div className="border-t border-border pt-8">
                     {user ? (
                        <Link href="/profile">
                             <a className="flex items-center gap-3 text-lg font-serif">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={user.avatar} />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                {user.name}
                             </a>
                        </Link>
                     ) : (
                        <Link href="/auth">
                            <a className="text-lg font-serif">Sign In</a>
                        </Link>
                     )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <a className={cn(
                  "text-sm font-medium tracking-wide transition-colors uppercase",
                  !isScrolled && isHome ? "text-white hover:text-white/80" : "text-foreground hover:text-primary"
                )}>
                  {link.name}
                </a>
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link href="/">
            <a className={cn(
              "text-2xl md:text-3xl font-serif font-bold tracking-tight transition-colors",
              !isScrolled && isHome ? "text-white" : "text-foreground"
            )}>
              LUMIÈRE
            </a>
          </Link>

          {/* Desktop Links (Right) & Icons */}
          <div className="flex items-center gap-4 md:gap-6">
            
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn(
                "hover:text-primary",
                !isScrolled && isHome ? "text-white hover:text-white/80" : "text-foreground"
              )}
              onClick={() => setOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className={cn(
                "hover:text-primary relative",
                !isScrolled && isHome ? "text-white hover:text-white/80" : "text-foreground"
              )}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-[10px] flex items-center justify-center text-white rounded-full">
                  {cartCount}
                </span>
              )}
            </Button>

            {/* User Profile / Auth Icon */}
            {user ? (
                 <Link href="/profile">
                    <Button variant="ghost" size="icon" className="p-0 h-8 w-8 rounded-full overflow-hidden border border-white/20 hover:border-primary transition-colors">
                        <Avatar className="h-full w-full">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </Button>
                 </Link>
            ) : (
                <Link href="/auth">
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className={cn(
                            "hover:text-primary",
                            !isScrolled && isHome ? "text-white hover:text-white/80" : "text-foreground"
                        )}
                    >
                        <User className="h-5 w-5" />
                    </Button>
                </Link>
            )}

          </div>
        </div>
      </nav>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Products">
            {products.map((product) => (
              <CommandItem key={product.id} onSelect={() => handleSelectProduct(product.id)}>
                <div className="flex items-center gap-2 cursor-pointer w-full">
                    <img src={product.image} alt={product.name} className="w-8 h-8 object-cover rounded-sm" />
                    <div className="flex flex-col">
                        <span className="font-serif">{product.name}</span>
                        <span className="text-xs text-muted-foreground">{product.category}</span>
                    </div>
                    <span className="ml-auto text-sm font-medium">${product.price}</span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
