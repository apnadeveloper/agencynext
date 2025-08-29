import { ContactForm } from "./contact-form";
import { Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 md:grid-cols-2 md:items-start">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-[#942EB1] to-[#E741D9] bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-muted-foreground md:text-lg">
              Have a project in mind or want to learn more about our services?
              We&apos;d love to hear from you.
            </p>
            <div className="space-y-2 pt-4">
              <p className="font-semibold">Follow us on social media:</p>
              <div className="flex space-x-4">
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-primary"
                >
                  <Linkedin />
                </Link>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-primary"
                >
                  <Twitter />
                </Link>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-primary"
                >
                  <Facebook />
                </Link>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-primary"
                >
                  <Instagram />
                </Link>
              </div>
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
