"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import { ThemeToggle } from "../theme-toggle";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#news", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container flex h-20 items-center text-foreground">
        <div className="mr-auto flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.9999 3.33325C15.0833 3.33325 10.375 5.25825 6.94158 8.69159C3.50825 12.1249 1.58325 16.8333 1.58325 21.7499C1.58325 26.6666 3.50825 31.3749 6.94158 34.8083C10.3749 38.2416 15.0833 40.1666 19.9999 40.1666C24.9166 40.1666 29.6249 38.2416 33.0583 34.8083C36.4916 31.3749 38.4166 26.6666 38.4166 21.7499C38.4166 16.8333 36.4916 12.1249 33.0583 8.69159C29.6249 5.25825 24.9166 3.33325 19.9999 3.33325ZM27.4833 27.6416C26.1333 29.5666 23.3333 30.6249 21.6666 29.9999L11.5666 25.8583C9.89992 25.2333 8.84158 23.3666 9.46658 21.6999L11.7666 15.2583C12.3916 13.5916 14.2583 12.5333 15.9249 13.1583L26.0249 17.2999C27.6916 17.9249 28.7499 19.7916 28.1249 21.4583L27.4833 27.6416Z"
                fill="url(#paint0_linear_header)"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_header"
                  x1="20"
                  y1="3.33325"
                  x2="20"
                  y2="40.1666"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#F85353" />
                  <stop offset="1" stopColor="#B51F4B" />
                </linearGradient>
              </defs>
            </svg>
            <span className="font-headline hidden text-2xl font-bold sm:inline-block">
              Agency
            </span>
          </Link>
        </div>

        <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[240px] pr-0 bg-background text-foreground">
            <Link
              href="/"
              className="mb-6 flex items-center"
              onClick={() => setSheetOpen(false)}
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mr-2"
              >
                <path
                  d="M19.9999 3.33325C15.0833 3.33325 10.375 5.25825 6.94158 8.69159C3.50825 12.1249 1.58325 16.8333 1.58325 21.7499C1.58325 26.6666 3.50825 31.3749 6.94158 34.8083C10.3749 38.2416 15.0833 40.1666 19.9999 40.1666C24.9166 40.1666 29.6249 38.2416 33.0583 34.8083C36.4916 31.3749 38.4166 26.6666 38.4166 21.7499C38.4166 16.8333 36.4916 12.1249 33.0583 8.69159C29.6249 5.25825 24.9166 3.33325 19.9999 3.33325ZM27.4833 27.6416C26.1333 29.5666 23.3333 30.6249 21.6666 29.9999L11.5666 25.8583C9.89992 25.2333 8.84158 23.3666 9.46658 21.6999L11.7666 15.2583C12.3916 13.5916 14.2583 12.5333 15.9249 13.1583L26.0249 17.2999C27.6916 17.9249 28.7499 19.7916 28.1249 21.4583L27.4833 27.6416Z"
                  fill="url(#paint0_linear_sheet)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_sheet"
                    x1="20"
                    y1="3.33325"
                    x2="20"
                    y2="40.1666"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#F85353" />
                    <stop offset="1" stopColor="#B51F4B" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="font-headline font-bold">Agency</span>
            </Link>
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSheetOpen(false)}
                  className="font-medium uppercase transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
        <div className="hidden flex-1 items-center justify-center md:flex">
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="uppercase transition-colors hover:text-primary relative py-2 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2 md:flex-initial">
          <ThemeToggle />
          <Button
            variant="outline"
            className="rounded-full bg-transparent border-foreground/20 hover:bg-primary hover:text-primary-foreground hover:border-primary px-6 transition-all duration-300"
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
