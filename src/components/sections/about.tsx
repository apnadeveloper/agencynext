import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <section id="about" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-[#942EB1] to-[#E741D9] bg-clip-text text-transparent">
              About MarketVerse
            </h2>
            <p className="text-muted-foreground md:text-lg">
              We are a passionate team of digital marketing experts dedicated to
              helping businesses thrive in the online world. Our approach
              combines creativity with data-driven strategies to deliver
              measurable results. We believe in building strong partnerships
              with our clients, understanding their unique goals, and crafting
              bespoke solutions that drive success.
            </p>
            <p className="text-muted-foreground md:text-lg">
              From startups to established enterprises, we&apos;ve guided brands
              to new heights through innovative campaigns and a relentless focus
              on ROI.
            </p>
          </div>
          <div className="relative">
            <Card>
              <CardContent className="p-2">
                <Image
                  src="https://picsum.photos/600/400"
                  alt="Our team working on a project"
                  data-ai-hint="team collaboration"
                  width={600}
                  height={400}
                  className="h-auto w-full rounded-md"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
