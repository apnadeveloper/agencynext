import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { PortfolioIllustration1, PortfolioIllustration2, PortfolioIllustration3 } from "../illustrations/portfolio";

const portfolioItems = [
  {
    Illustration: PortfolioIllustration1,
    alt: "The Brandnest Lifestyle",
    category: "Branding",
  },
  {
    Illustration: PortfolioIllustration2,
    alt: "The Future of Adverts",
    category: "Marketing",
  },
  {
    Illustration: PortfolioIllustration3,
    alt: "The Future of Service",
    category: "Development",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-transparent py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <p className="font-semibold text-primary gradient-text">OUR PORTFOLIO</p>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Working With Over 500 Startups and Companies
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden rounded-xl shadow-lg bg-card transition-all duration-300 hover:shadow-2xl hover:border-primary border-transparent border">
              <CardContent className="p-0">
                 <div className="overflow-hidden bg-muted flex justify-center items-center h-64">
                  <item.Illustration className="h-40 w-auto transition-transform duration-300 group-hover:scale-105" />
                </div>
              </CardContent>
              <div className="p-6">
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
