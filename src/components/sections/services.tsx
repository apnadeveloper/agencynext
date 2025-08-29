import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Search, Megaphone, BarChart, Users, Mail, Bot } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: Search,
    title: "SEO Optimization",
    description:
      "Boost your visibility on search engines and attract organic traffic with our expert SEO strategies.",
  },
  {
    icon: Megaphone,
    title: "Content Marketing",
    description:
      "Engage your audience with high-quality, relevant content that builds brand authority and drives conversions.",
  },
  {
    icon: BarChart,
    title: "PPC Campaigns",
    description:
      "Get immediate, targeted traffic with pay-per-click advertising campaigns on Google, and social media.",
  },
  {
    icon: Users,
    title: "Social Media",
    description:
      "Build and grow your community on social media platforms with engaging content and strategic campaigns.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description:
      "Nurture leads and retain customers with personalized email marketing automation and campaigns.",
  },
  {
    icon: Bot,
    title: "Marketing Automation",
    description:
      "Streamline your marketing efforts, save time, and improve efficiency with our automation solutions.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-[#942EB1] to-[#E741D9] bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We offer a comprehensive suite of digital marketing services to meet
            your business needs.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.title}
              className="text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <CardHeader>
                <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <CardTitle className="font-headline bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-xl text-transparent">
                  {service.title}
                </CardTitle>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
