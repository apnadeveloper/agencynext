import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 text-black dark:text-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
             <p className="font-semibold text-primary gradient-text">WE PROVIDE</p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              We Provide Complete, End-to-End Business Solutions
            </h2>
            <p className="text-muted-foreground">
              We provide the most suitable and quality real estate tailored to
              your needs.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center">
                <CheckIcon className="text-primary mr-2" />
                <span>Market-leading design and strategy</span>
              </li>
              <li className="flex items-center">
                <CheckIcon className="text-primary mr-2" />
                <span>Next-level results, for business</span>
              </li>
              <li className="flex items-center">
                <CheckIcon className="text-primary mr-2" />
                <span>A design-oriented brand</span>
              </li>
            </ul>
          </div>
          <div className="relative">
            <Image
              src="https://picsum.photos/600/500"
              alt="Customer support illustration"
              data-ai-hint="woman working tablet"
              width={600}
              height={500}
              className="rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
