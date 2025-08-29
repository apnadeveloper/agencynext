import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const portfolioItems = [
  {
    src: "https://picsum.photos/600/400?random=1",
    alt: "The Brandnest Lifestyle",
    hint: "mobile app ui",
    category: "Branding",
  },
  {
    src: "https://picsum.photos/600/400?random=2",
    alt: "The Future of Adverts",
    hint: "business card design",
    category: "Marketing",
  },
  {
    src: "https://picsum.photos/600/400?random=3",
    alt: "The Future of Service",
    hint: "business card design",
    category: "Development",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-transparent py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <p className="font-semibold text-primary gradient-text">OUR PORTFOLIO</p>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-white">
            Working With Over 500 Startups and Companies
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden rounded-xl shadow-lg bg-card transition-all duration-300 hover:shadow-2xl hover:border-primary border-transparent border">
              <CardContent className="p-0">
                 <div className="overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    data-ai-hint={item.hint}
                    width={600}
                    height={400}
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </CardContent>
              <div className="p-6 text-white">
                <h3 className="font-headline text-xl font-bold">{item.alt}</h3>
                <p className="text-muted-foreground">{item.category}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
