import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

const teamMembers = [
  {
    name: "Alex Johnson",
    role: "Lead Strategist",
    avatar: "https://picsum.photos/200/200?random=10",
    fallback: "AJ",
  },
  {
    name: "Maria Garcia",
    role: "SEO Specialist",
    avatar: "https://picsum.photos/200/200?random=11",
    fallback: "MG",
  },
  {
    name: "David Chen",
    role: "Content Director",
    avatar: "https://picsum.photos/200/200?random=12",
    fallback: "DC",
  },
  {
    name: "Sarah Lee",
    role: "Social Media Manager",
    avatar: "https://picsum.photos/200/200?random=13",
    fallback: "SL",
  },
];

export default function Team() {
  return (
    <section id="team" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-[#942EB1] to-[#E741D9] bg-clip-text text-transparent">
            Our Team
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Meet the experts behind our success stories.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <Card key={member.name} className="group overflow-hidden text-center">
              <CardContent className="space-y-4 p-6">
                <div className="relative mx-auto h-32 w-32">
                  <Avatar className="mx-auto h-32 w-32 border-4 border-background transition-colors duration-300 group-hover:border-primary">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.fallback}</AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 flex items-center justify-center space-x-4 rounded-full bg-primary/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Link
                      href="#"
                      className="text-primary-foreground hover:text-white"
                    >
                      <Linkedin size={20} />
                    </Link>
                    <Link
                      href="#"
                      className="text-primary-foreground hover:text-white"
                    >
                      <Twitter size={20} />
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="font-headline text-xl font-bold">
                    {member.name}
                  </h3>
                  <p className="text-primary">{member.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
