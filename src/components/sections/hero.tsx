import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative h-[calc(100vh-3.5rem)] w-full"
    >
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background to-transparent" />
      <div className="container relative z-20 mx-auto flex h-full flex-col items-center justify-center px-4 text-center">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="block">Elevate Your Brand with</span>
          <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Digital Excellence
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg text-muted-foreground sm:max-w-xl md:mt-8 md:max-w-2xl">
          We craft data-driven digital marketing strategies that convert
          visitors into loyal customers and accelerate your business growth.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="#contact">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#services">Our Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
