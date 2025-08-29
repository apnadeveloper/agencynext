import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full h-[90vh] min-h-[700px] overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D0D2B] via-[#1A1A52] to-[#4F1B94]"></div>
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-repeat opacity-5"></div>
      
      <div className="absolute -bottom-1/3 left-0 w-full h-1/2 bg-gradient-to-r from-[#F85353] to-[#B51F4B] opacity-50 rounded-full blur-[150px] transform-gpu"></div>
      <div className="absolute -top-1/4 right-0 w-2/3 h-2/3 bg-gradient-to-l from-[#942EB1] to-[#E741D9] opacity-30 rounded-full blur-[150px] transform-gpu"></div>


      <div className="container relative z-10 mx-auto flex h-full flex-col items-center justify-center px-4 text-center text-white">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-left space-y-6">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block">We Focus on Growing Your Brand Online</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg text-white/80 sm:max-w-xl md:mt-8 md:max-w-2xl">
              We are an agency that provides services for brand promotion through
              complete and optimal online marketing.
            </p>
            <div className="mt-8 flex justify-start gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-gradient-to-r from-[#F85353] to-[#B51F4B] px-8"
              >
                <Link href="#contact">Get Started</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-white">
                <Link href="#">
                  <PlayCircle className="mr-2 h-6 w-6" /> Watch Now
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative hidden md:block">
            <Image
              src="https://picsum.photos/600/500?random=hero"
              width={600}
              height={500}
              alt="Hero illustration"
              data-ai-hint="space rocket startup"
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-0 left-0 w-full h-20 bg-white dark:bg-[#0D0D2B]"
        style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }}
      ></div>
    </section>
  );
}
