import { Briefcase, Lock } from "lucide-react";
import Image from "next/image";

export default function Career() {
  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-transparent">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Image
              src="https://picsum.photos/600/450"
              alt="Team working on a project"
              data-ai-hint="people working analytics"
              width={600}
              height={450}
              className="rounded-lg"
            />
          </div>
          <div className="space-y-4 text-black dark:text-white">
            <p className="font-semibold text-primary gradient-text">OUR CAREER</p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Propel Your Career & Expand Your Knowledge at Any Level
            </h2>
            <p className="text-muted-foreground">
              We provide the most suitable and quality real estate tailored to
              your needs.
            </p>
            <div className="space-y-3 pt-4">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 text-primary p-2 rounded-full bg-gradient-to-r from-[#F85353]/20 to-[#B51F4B]/20">
                    <Briefcase className="w-5 h-5"/>
                </div>
                <div>
                    <h3 className="font-bold">Inter-departmental communication</h3>
                    <p className="text-sm text-muted-foreground">We provide the most suitable and quality real estate tailored to your needs.</p>
                </div>
              </div>
               <div className="flex items-start space-x-4">
                <div className="bg-primary/10 text-primary p-2 rounded-full bg-gradient-to-r from-[#F85353]/20 to-[#B51F4B]/20">
                    <Lock className="w-5 h-5"/>
                </div>
                <div>
                    <h3 className="font-bold">A safe and secure work environment</h3>
                    <p className="text-sm text-muted-foreground">We provide the most suitable and quality real estate tailored to your needs.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
