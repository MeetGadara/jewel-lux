import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth-context";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { login, signup } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    setLocation("/profile");
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    signup(email, name);
    setLocation("/profile");
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />
      
      <div className="container mx-auto px-6 py-20 max-w-md">
        <div className="text-center mb-12">
           <h1 className="text-3xl font-serif mb-2">My Account</h1>
           <p className="text-muted-foreground">Sign in to access your saved items and orders.</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-transparent border-b border-border rounded-none p-0 h-auto">
            <TabsTrigger 
                value="login" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:shadow-none bg-transparent pb-4 text-muted-foreground data-[state=active]:text-foreground uppercase tracking-widest text-xs"
            >
                Login
            </TabsTrigger>
            <TabsTrigger 
                value="signup" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:shadow-none bg-transparent pb-4 text-muted-foreground data-[state=active]:text-foreground uppercase tracking-widest text-xs"
            >
                Register
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                        id="email" 
                        type="email" 
                        required 
                        className="h-12 rounded-none" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <Label htmlFor="password">Password</Label>
                        <a href="#" className="text-xs text-muted-foreground hover:text-foreground">Forgot?</a>
                    </div>
                    <Input 
                        id="password" 
                        type="password" 
                        required 
                        className="h-12 rounded-none" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <Button type="submit" className="w-full h-12 uppercase tracking-widest rounded-none">
                    Sign In
                </Button>
            </form>
          </TabsContent>
          
          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                        id="name" 
                        required 
                        className="h-12 rounded-none" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input 
                        id="signup-email" 
                        type="email" 
                        required 
                        className="h-12 rounded-none" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input 
                        id="signup-password" 
                        type="password" 
                        required 
                        className="h-12 rounded-none" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <Button type="submit" className="w-full h-12 uppercase tracking-widest rounded-none">
                    Create Account
                </Button>
            </form>
          </TabsContent>
        </Tabs>

      </div>
    </div>
  );
}
