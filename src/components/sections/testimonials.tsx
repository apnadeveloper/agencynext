import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";

const stats = [
  { value: "42k", label: "Happy Clients" },
  { value: "5%", label: "Satisfaction Rate" },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gray-50 dark:bg-transparent text-black dark:text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <p className="font-semibold text-primary gradient-text">STATISTICS</p>
              <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                We're Here To Do Better Business.
              </h2>
              <p className="mt-4 text-muted-foreground">
                We provide the most suitable and quality real estate tailored
                to your needs.
              </p>
            </div>
            <div className="flex justify-center lg:justify-start space-x-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center w-32 h-32 flex flex-col justify-center items-center rounded-full border-4 border-primary/20"
                >
                  <p className="font-headline text-3xl font-bold text-primary gradient-text">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="relative p-8 bg-amber-100/50 rounded-2xl">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center font-serif text-3xl">
                &ldquo;
              </div>
              <p className="italic text-center text-gray-700">
                "We had a great experience with this agency. They were very
                professional and helped us achieve our goals. I would highly
                recommend them to anyone looking for a great team."
              </p>
              <div className="mt-4 text-center">
                <p className="font-bold">Thomas MaClean</p>
                <p className="text-sm text-muted-foreground">
                  CEO, The Brandnest
                </p>
              </div>

              <Avatar className="w-12 h-12 absolute -left-6 top-1/2 -translate-y-1/2 border-4 border-white">
                <AvatarImage src="https://picsum.photos/100/100?random=7" />
                <AvatarFallback>TM</AvatarFallback>
              </Avatar>
              <Avatar className="w-10 h-10 absolute -right-5 top-1/4 -translate-y-1/2 border-4 border-white">
                <AvatarImage src="https://picsum.photos/100/100?random=8" />
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
              <Avatar className="w-8 h-8 absolute -bottom-4 left-1/4 -translate-x-1/2 border-4 border-white">
                <AvatarImage src="https://picsum.photos/100/100?random=9" />
                <AvatarFallback>EW</AvatarFallback>
              </Avatar>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              src="https://picsum.photos/500/600"
              alt="Business discussion"
              data-ai-hint="business meeting illustration"
              width={500}
              height={600}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
