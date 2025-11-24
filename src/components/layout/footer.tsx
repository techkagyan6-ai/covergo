import { Icons } from "@/components/icons";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-muted/40 text-muted-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Icons.logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline text-foreground">RezoniClone</span>
            </Link>
            <p className="text-sm">High-quality phone accessories for the modern world. Protection you can trust, style you'll love.</p>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4 text-foreground">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Samsung Cases</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">iPhone Cases</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Google Pixel Cases</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4 text-foreground">Support</h4>
             <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Shipping &amp; Returns</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-headline font-semibold mb-4 text-foreground">Legal</h4>
             <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} RezoniClone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
