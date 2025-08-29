import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote:
      "Working with MarketVerse has been a game-changer for our business. Their team's expertise in digital marketing is unparalleled.",
    name: "Jane Doe",
    title: "CEO, Tech Solutions Inc.",
    avatar: "https://picsum.photos/100/100?random=7",
    fallback: "JD",
  },
  {
    quote:
      "The results speak for themselves. Our online presence and lead generation have skyrocketed since partnering with them.",
    name: "John Smith",
    title: "Founder, Creative Co.",
    avatar: "https://picsum.photos/100/100?random=8",
    fallback: "JS",
  },
  {
    quote:
      "A truly professional and dedicated team. They took the time to understand our brand and delivered exceptional results.",
    name: "Emily White",
    title: "Marketing Director, Lifestyle Brands",
    avatar: "https://picsum.photos/100/100?random=9",
    fallback: "EW",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-[#942EB1] to-[#E741D9] bg-clip-text text-transparent">
            What Our Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We&apos;re proud to have earned the trust of amazing clients.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="mx-auto w-full max-w-4xl"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2">
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col items-center space-y-4 p-6 text-center">
                      <p className="italic text-muted-foreground">
                        &quot;{testimonial.quote}&quot;
                      </p>
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarImage
                            src={testimonial.avatar}
                            alt={testimonial.name}
                          />
                          <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {testimonial.title}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
