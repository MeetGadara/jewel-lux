import { createContext, useContext, useState, ReactNode } from "react";
import { useToast } from "@/hooks/use-toast";
import avatarImage from "@assets/generated_images/minimalist_avatar_icon.png";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  addresses: Address[];
  orders: Order[];
}

interface Address {
  id: string;
  type: "Shipping" | "Billing";
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

interface Order {
  id: string;
  date: string;
  status: "Processing" | "Shipped" | "Delivered";
  total: number;
  items: number;
}

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  signup: (email: string, name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demo
const MOCK_USER: User = {
  id: "u1",
  name: "Isabella V.",
  email: "isabella@example.com",
  avatar: avatarImage,
  addresses: [
    {
      id: "a1",
      type: "Shipping",
      street: "123 luxury Lane, Suite 4B",
      city: "New York",
      state: "NY",
      zip: "10013",
      country: "United States",
      isDefault: true
    }
  ],
  orders: [
    { id: "ORD-7829", date: "Oct 24, 2024", status: "Delivered", total: 3200, items: 1 },
    { id: "ORD-9921", date: "Dec 10, 2024", status: "Processing", total: 1850, items: 1 }
  ]
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const { toast } = useToast();

  const login = (email: string) => {
    // In a real app, this would be an API call
    setUser({ ...MOCK_USER, email }); 
    toast({ title: "Welcome back", description: "You have successfully logged in." });
  };

  const signup = (email: string, name: string) => {
    // In a real app, this would be an API call
    setUser({ ...MOCK_USER, email, name });
    toast({ title: "Account created", description: "Welcome to Lumière." });
  };

  const logout = () => {
    setUser(null);
    toast({ title: "Logged out", description: "See you soon." });
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within a AuthProvider");
  }
  return context;
}
