import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { LogOut, MapPin, Package, User as UserIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user) {
      setLocation("/auth");
    }
  }, [user, setLocation]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />

      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-12 items-start">
            
            {/* Sidebar / User Info */}
            <div className="w-full md:w-1/4 space-y-8">
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
                    <Avatar className="h-24 w-24 border border-border">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h1 className="text-2xl font-serif">{user.name}</h1>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                </div>

                <div className="space-y-2 pt-6 border-t border-border">
                    <Button variant="ghost" className="w-full justify-start pl-0 hover:bg-transparent hover:text-primary font-medium">
                        <UserIcon className="mr-2 h-4 w-4" /> Personal Details
                    </Button>
                    <Button variant="ghost" className="w-full justify-start pl-0 hover:bg-transparent hover:text-primary font-medium text-muted-foreground">
                        <Package className="mr-2 h-4 w-4" /> Orders
                    </Button>
                    <Button variant="ghost" className="w-full justify-start pl-0 hover:bg-transparent hover:text-primary font-medium text-muted-foreground">
                        <MapPin className="mr-2 h-4 w-4" /> Addresses
                    </Button>
                    <Button 
                        variant="ghost" 
                        onClick={() => { logout(); setLocation("/"); }}
                        className="w-full justify-start pl-0 hover:bg-transparent hover:text-destructive font-medium text-muted-foreground mt-4"
                    >
                        <LogOut className="mr-2 h-4 w-4" /> Sign Out
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 space-y-8">
                
                {/* Orders Section */}
                <div>
                    <h2 className="text-xl font-serif mb-6">Recent Orders</h2>
                    <div className="grid gap-4">
                        {user.orders.map(order => (
                            <Card key={order.id} className="rounded-none border-border shadow-none bg-secondary/10">
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <div className="space-y-1">
                                        <CardTitle className="text-base font-medium">{order.id}</CardTitle>
                                        <CardDescription>{order.date}</CardDescription>
                                    </div>
                                    <div className="text-right">
                                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80 uppercase tracking-widest">
                                            {order.status}
                                        </span>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex justify-between items-center text-sm pt-4 border-t border-border/50 mt-4">
                                        <span>{order.items} Item{order.items > 1 ? 's' : ''}</span>
                                        <span className="font-medium">${order.total.toLocaleString()}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Addresses Section */}
                <div className="pt-8">
                    <h2 className="text-xl font-serif mb-6">Saved Addresses</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {user.addresses.map(addr => (
                            <Card key={addr.id} className="rounded-none border-border shadow-none h-full">
                                <CardHeader>
                                    <CardTitle className="text-base font-medium flex justify-between items-center">
                                        {addr.type}
                                        {addr.isDefault && <span className="text-[10px] uppercase tracking-widest bg-secondary px-2 py-1 rounded-sm text-muted-foreground">Default</span>}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm text-muted-foreground space-y-1">
                                    <p>{user.name}</p>
                                    <p>{addr.street}</p>
                                    <p>{addr.city}, {addr.state} {addr.zip}</p>
                                    <p>{addr.country}</p>
                                    <div className="pt-4 flex gap-4">
                                        <button className="text-xs uppercase tracking-widest text-foreground hover:text-primary transition-colors border-b border-foreground hover:border-primary pb-0.5">Edit</button>
                                        <button className="text-xs uppercase tracking-widest text-muted-foreground hover:text-destructive transition-colors pb-0.5">Remove</button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Card className="rounded-none border-dashed border-border shadow-none flex items-center justify-center min-h-[200px] cursor-pointer hover:bg-secondary/20 transition-colors group">
                             <div className="text-center space-y-2">
                                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mx-auto group-hover:bg-primary group-hover:text-white transition-colors">
                                    <PlusIcon className="w-5 h-5" />
                                </div>
                                <p className="text-sm font-medium">Add New Address</p>
                             </div>
                        </Card>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M5 12h14" />
            <path d="M12 5v14" />
        </svg>
    )
}
