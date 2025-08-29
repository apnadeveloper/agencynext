import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const portfolioItems = [
  {
    src: "https://picsum.photos/600/400?random=1",
    alt: "Project 1",
    hint: "corporate website",
  },
  {
    src: "https://picsum.photos/600/400?random=2",
    alt: "Project 2",
    hint: "ecommerce platform",
  },
  {
    src: "https://picsum.photos/600/400?random=3",
    alt: "Project 3",
    hint: "social media campaign",
  },
  {
    src: "https://picsum.photos/600/400?random=4",
    alt: "Project 4",
    hint: "brand identity",
  },
  {
    src: "https://picsum.photos/600/400?random=5",
    alt: "Project 5",
    hint: "mobile app",
  },
  {
    src: "https://picsum.photos/600/400?random=6",
    alt: "Project 6",
    hint: "seo results",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-[#942EB1] to-[#E741D9] bg-clip-text text-transparent">
            Our Portfolio
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Check out some of our recent work and the results we&apos;ve
            achieved for our clients.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden">
              <CardContent className="p-0">
                <Image
                  src={item.src}
                  alt={item.alt}
                  data-ai-hint={item.hint}
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
