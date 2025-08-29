import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const footerLinks = {
  "Our Links": [
    { label: "Home", href: "#" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Team", href: "#" },
    { label: "Blog", href: "#news" },
  ],
  "Our Services": [
    { label: "Strategy & Research", href: "#" },
    { label: "Web Development", href: "#" },
    { label: "Web Solution", href: "#" },
    { label: "Digital Marketing", href: "#" },
    { label: "App Design", href: "#" },
  ],
  "Other Links": [
    { label: "FAQ", href: "#" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
    { label: "Support", href: "#" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Linkedin, href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-background text-foreground">
      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="rounded-lg bg-gradient-to-r from-[#F85353] to-[#B51F4B] p-8 md:p-12 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-white">
                Sign up to our newsletter
              </h3>
            </div>
            <div className="flex">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-white/20 border-white/50 placeholder:text-white/80 rounded-l-md rounded-r-none focus:ring-white/50 text-white"
              />
              <Button
                variant="default"
                className="bg-white text-primary rounded-l-none rounded-r-md"
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.9999 3.33325C15.0833 3.33325 10.375 5.25825 6.94158 8.69159C3.50825 12.1249 1.58325 16.8333 1.58325 21.7499C1.58325 26.6666 3.50825 31.3749 6.94158 34.8083C10.3749 38.2416 15.0833 40.1666 19.9999 40.1666C24.9166 40.1666 29.6249 38.2416 33.0583 34.8083C36.4916 31.3749 38.4166 26.6666 38.4166 21.7499C38.4166 16.8333 36.4916 12.1249 33.0583 8.69159C29.6249 5.25825 24.9166 3.33325 19.9999 3.33325ZM27.4833 27.6416C26.1333 29.5666 23.3333 30.6249 21.6666 29.9999L11.5666 25.8583C9.89992 25.2333 8.84158 23.3666 9.46658 21.6999L11.7666 15.2583C12.3916 13.5916 14.2583 12.5333 15.9249 13.1583L26.0249 17.2999C27.6916 17.9249 28.7499 19.7916 28.1249 21.4583L27.4833 27.6416Z"
                  fill="url(#paint0_linear_footer)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_footer"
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

              <span className="font-headline text-2xl font-bold">Agency</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              We provide the most suitable and quality real estate tailored to
              your needs.
            </p>
            <div className="flex space-x-2">
              {socialLinks.map(({ icon: Icon, href }, index) => (
                <Link
                  key={index}
                  href={href}
                  className="bg-muted p-2 rounded-full hover:bg-primary text-foreground hover:text-primary-foreground transition-colors"
                >
                  <Icon size={20} />
                </Link>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-headline text-lg font-bold mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center text-muted-foreground">
          <p>Copyright &copy; {new Date().getFullYear()} Agency.</p>
        </div>
      </div>
    </footer>
  );
}
