"use client";

import Link from "next/link";
import { Menu, Search, ShoppingCart, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/cart-context";
import { Icons } from "@/components/icons";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth, useUser } from "@/firebase";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { signOut } from "firebase/auth";

const mainNav = [
    { title: "Home", href: "/" },
    { title: "All Products", href: "/products" },
];

function UserNav() {
    const { user, isUserLoading } = useUser();
    const auth = useAuth();
    const adminEmail = "techkagyan6@gmail.com";

    if (isUserLoading) {
        return <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
    }
    
    const handleLogout = async () => {
        await signOut(auth);
    }

    if (!user || user.isAnonymous) {
        return (
            <div className="flex items-center gap-2">
                 <Button asChild variant="ghost" size="sm">
                    <Link href="/login">Login</Link>
                </Button>
                <Button asChild size="sm">
                    <Link href="/login?tab=signup">Sign Up</Link>
                </Button>
            </div>
        );
    }
    
    return (
         <DropdownMenu>
            <DropdownMenuTrigger>
                <Avatar>
                    {user.photoURL && <AvatarImage src={user.photoURL} alt={user.displayName || "User"} />}
                    <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user.displayName || user.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {user.email === adminEmail && (
                    <DropdownMenuItem asChild>
                        <Link href="/admin/dashboard">Dashboard</Link>
                    </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}


export default function Header() {
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="hidden font-bold sm:inline-block font-headline">RezoniClone</span>
        </Link>
        
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex flex-col gap-6 p-6">
                    <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                        <Icons.logo className="h-6 w-6 text-primary" />
                        <span className="font-bold font-headline">RezoniClone</span>
                    </Link>
                    <nav className="flex flex-col gap-4 text-lg font-medium">
                        {mainNav.map(item => (
                            <Link key={item.title} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>{item.title}</Link>
                        ))}
                    </nav>
                </div>
            </SheetContent>
        </Sheet>
        
        <nav className="hidden md:flex gap-6 text-sm font-medium">
            {mainNav.map(item => (
                <Link key={item.title} href={item.href} className="transition-colors hover:text-primary">{item.title}</Link>
            ))}
        </nav>
        
        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          <div className="hidden md:block w-full max-w-xs lg:max-w-sm">
             <form>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search products..." className="pl-9" />
                </div>
            </form>
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && <Badge variant="destructive" className="absolute -right-2 -top-2 h-5 w-5 justify-center rounded-full p-0">{itemCount}</Badge>}
              <span className="sr-only">Cart</span>
            </Link>
          </Button>
          <UserNav />
        </div>
      </div>
    </header>
  );
}
