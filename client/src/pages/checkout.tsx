import { useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Check, ShieldCheck, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Checkout() {
  const { items, cartTotal } = useCart();
  const { toast } = useToast();
  const [step, setStep] = useState<"information" | "shipping" | "payment">("information");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProcessPayment = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
        setIsProcessing(false);
        toast({
            title: "Order Confirmed!",
            description: "Thank you for your purchase. You will receive an email shortly.",
        });
        // Here you would typically redirect to a success page or clear cart
    }, 2000);
  };

  if (items.length === 0) {
      return (
        <div className="min-h-screen bg-background text-foreground pt-24">
            <Navbar />
            <div className="container mx-auto px-6 py-20 text-center">
                <h1 className="text-3xl font-serif mb-4">Your bag is empty</h1>
                <Link href="/shop">
                    <Button className="rounded-none uppercase tracking-widest">Continue Shopping</Button>
                </Link>
            </div>
        </div>
      )
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <div className="container mx-auto px-0 md:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left Column - Checkout Form */}
            <div className="flex-1 px-6 lg:px-0">
                <div className="mb-8">
                    <Link href="/">
                        <a className="text-2xl font-serif font-bold tracking-tight">LUMIÈRE</a>
                    </Link>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground mt-4">
                        <span className={step === 'information' ? "text-foreground font-medium" : ""}>Information</span>
                        <span>/</span>
                        <span className={step === 'shipping' ? "text-foreground font-medium" : ""}>Shipping</span>
                        <span>/</span>
                        <span className={step === 'payment' ? "text-foreground font-medium" : ""}>Payment</span>
                    </div>
                </div>

                <div className="space-y-8">
                    {/* Contact Information */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <h2 className="text-lg font-serif">Contact Information</h2>
                            <div className="text-sm text-muted-foreground">
                                Already have an account? <span className="text-primary cursor-pointer hover:underline">Log in</span>
                            </div>
                        </div>
                        <Input type="email" placeholder="Email address" className="rounded-none h-12" />
                        <div className="flex items-center space-x-2">
                            <input type="checkbox" id="newsletter" className="rounded-sm border-gray-300" />
                            <label htmlFor="newsletter" className="text-sm text-muted-foreground">Email me with news and offers</label>
                        </div>
                    </div>

                     {/* Shipping Address */}
                     <div className="space-y-4">
                        <h2 className="text-lg font-serif pt-4">Shipping Address</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <Input placeholder="First name" className="rounded-none h-12" />
                            <Input placeholder="Last name" className="rounded-none h-12" />
                        </div>
                        <Input placeholder="Address" className="rounded-none h-12" />
                        <Input placeholder="Apartment, suite, etc. (optional)" className="rounded-none h-12" />
                        <div className="grid grid-cols-3 gap-4">
                            <Input placeholder="City" className="rounded-none h-12" />
                            <Input placeholder="State" className="rounded-none h-12" />
                            <Input placeholder="ZIP code" className="rounded-none h-12" />
                        </div>
                        <Input placeholder="Phone" className="rounded-none h-12" />
                    </div>

                    {/* Payment (Visual Placeholder) */}
                    <div className="space-y-4 pt-4">
                        <h2 className="text-lg font-serif">Payment</h2>
                        <p className="text-sm text-muted-foreground mb-4">All transactions are secure and encrypted.</p>
                        
                        <RadioGroup defaultValue="card" className="border border-border rounded-sm overflow-hidden">
                            <div className="flex items-center space-x-2 border-b border-border p-4 bg-secondary/20">
                                <RadioGroupItem value="card" id="card" />
                                <Label htmlFor="card" className="flex-1 cursor-pointer font-medium">Credit Card</Label>
                                <div className="flex gap-2">
                                   {/* Icons would go here */}
                                   <div className="w-8 h-5 bg-muted rounded-sm"></div>
                                   <div className="w-8 h-5 bg-muted rounded-sm"></div>
                                </div>
                            </div>
                            <div className="p-4 bg-secondary/10 space-y-4">
                                 <div className="relative">
                                    <Input placeholder="Card number" className="rounded-none h-12 pl-10 bg-white" />
                                    <Lock className="w-4 h-4 absolute left-3 top-4 text-muted-foreground" />
                                 </div>
                                 <div className="grid grid-cols-2 gap-4">
                                     <Input placeholder="Expiration date (MM / YY)" className="rounded-none h-12 bg-white" />
                                     <Input placeholder="Security code" className="rounded-none h-12 bg-white" />
                                 </div>
                                 <Input placeholder="Name on card" className="rounded-none h-12 bg-white" />
                            </div>
                        </RadioGroup>
                    </div>

                    <Button 
                        onClick={handleProcessPayment} 
                        disabled={isProcessing}
                        className="w-full h-14 text-sm uppercase tracking-widest rounded-none mt-8"
                    >
                        {isProcessing ? "Processing..." : `Pay $${cartTotal.toLocaleString()}`}
                    </Button>
                    
                    <div className="flex justify-center items-center gap-2 text-xs text-muted-foreground mt-4">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Secure SSL Encryption</span>
                    </div>

                </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="hidden lg:block w-[450px] bg-secondary/30 p-8 border-l border-border h-full min-h-screen -mt-24 pt-32">
                 <div className="space-y-6">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4 items-center">
                            <div className="relative h-16 w-16 bg-white rounded-sm border border-border overflow-hidden">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                <div className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                                    {item.quantity}
                                </div>
                            </div>
                            <div className="flex-1">
                                <h4 className="font-medium text-sm font-serif">{item.name}</h4>
                                <p className="text-xs text-muted-foreground">{item.category}</p>
                            </div>
                            <p className="text-sm font-medium">${(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                    ))}
                 </div>
                 
                 <Separator className="my-6" />
                 
                 <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>${cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className="text-xs text-muted-foreground">Calculated at next step</span>
                    </div>
                 </div>

                 <Separator className="my-6" />

                 <div className="flex justify-between items-center">
                    <span className="font-serif text-lg">Total</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-xs text-muted-foreground">USD</span>
                        <span className="text-xl font-medium">${cartTotal.toLocaleString()}</span>
                    </div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}
