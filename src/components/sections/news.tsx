import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const newsItems = [
  {
    date: "23 Nov",
    title: "How to have a good mindset to grow your business",
    image: "https://picsum.photos/400/300?random=news1",
    hint: "man working laptop",
  },
  {
    date: "23 Nov",
    title: "A good advertising strategy to grow your business",
    image: "https://picsum.photos/400/300?random=news2",
    hint: "team collaboration meeting",
  },
  {
    date: "23 Nov",
    title: "How to manage your business with a good team",
    image: "https://picsum.photos/400/300?random=news3",
    hint: "people working together",
  },
];

export default function News() {
  return (
    <section id="news" className="bg-transparent py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <p className="font-semibold text-primary gradient-text">OUR BLOG</p>
          <h2 className="font-headline text-3xl font-bold sm:text-4xl text-white">
            Our Latest News
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item) => (
            <div
              key={item.title}
              className="group rounded-xl overflow-hidden bg-card shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  data-ai-hint={item.hint}
                  width={400}
                  height={300}
                  className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white text-primary rounded-md px-3 py-2 text-center">
                  <p className="font-headline text-2xl font-bold">
                    {item.date.split(" ")[0]}
                  </p>
                  <p className="text-sm font-semibold">
                    {item.date.split(" ")[1]}
                  </p>
                </div>
              </div>
              <div className="p-6 space-y-4 text-white">
                <h3 className="font-headline text-xl font-bold h-16">
                  {item.title}
                </h3>
                <Link
                  href="#"
                  className="font-semibold text-primary inline-flex items-center group/link"
                >
                  Read More <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button size="lg" className="rounded-full bg-gradient-to-r from-[#F85353] to-[#B51F4B] px-8 transition-all duration-300 hover:shadow-[0_0_20px_#F85353]">View All</Button>
        </div>
      </div>
    </section>
  );
}
