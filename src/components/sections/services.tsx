import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PenTool, Code, AppWindow, Search, LineChart, Briefcase } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Search,
    title: "Strategy & Research",
    description:
      "We provide the most suitable and quality real estate tailored to your needs.",
  },
  {
    icon: PenTool,
    title: "UI/UX Design",
    description:
      "We provide the most suitable and quality real estate tailored to your needs.",
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "We provide the most suitable and quality real estate tailored to your needs.",
  },
   {
    icon: LineChart,
    title: "Digital Marketing",
    description:
      "We provide the most suitable and quality real estate tailored to your needs.",
  },
   {
    icon: AppWindow,
    title: "App Developer",
    description:
      "We provide the most suitable and quality real estate tailored to your needs.",
  },
   {
    icon: Briefcase,
    title: "Web Solution",
    description:
      "We provide the most suitable and quality real estate tailored to your needs.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white dark:bg-transparent">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <p className="font-semibold text-primary gradient-text">OUR SERVICES</p>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-black dark:text-white">
            All The Digital Services That Are Convenient For You
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="text-center transition-shadow duration-300 hover:shadow-2xl rounded-xl group border-transparent hover:border-primary bg-gray-50 dark:bg-card"
            >
              <CardHeader className="items-center">
                <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center group-hover:bg-primary transition-colors bg-gradient-to-r from-[#F85353]/20 to-[#B51F4B]/20 group-hover:from-[#F85353] group-hover:to-[#B51F4B]">
                  <service.icon className="h-10 w-10 text-primary group-hover:text-white" />
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-black dark:text-white">
                <CardTitle className="font-headline text-xl">
                  {service.title}
                </CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
