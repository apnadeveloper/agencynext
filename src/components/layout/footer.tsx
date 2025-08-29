import { Mountain } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <div className="flex items-center space-x-2">
            <Mountain className="h-6 w-6 text-primary" />
            <span className="font-headline font-bold">MarketVerse</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} MarketVerse. All rights reserved.
          </p>
          <nav className="flex space-x-4 text-sm">
            <Link href="#about" className="text-muted-foreground hover:text-primary">
              About
            </Link>
            <Link
              href="#services"
              className="text-muted-foreground hover:text-primary"
            >
              Services
            </Link>
            <Link
              href="#contact"
              className="text-muted-foreground hover:text-primary"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
