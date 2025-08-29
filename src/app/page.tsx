import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Portfolio from "@/components/sections/portfolio";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";
import News from "@/components/sections/news";
import Partners from "@/components/sections/partners";
import Career from "@/components/sections/career";
import {ContactForm} from "@/components/sections/contact-form";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-[#0D0D2B]">
      <Header />
      <main className="flex-grow">
        <Hero />
        <div className="bg-white dark:bg-transparent">
          <Services />
          <Career />
          <Partners />
          <Portfolio />
          <Testimonials />
          <Contact />
          <News />
           <section id="contact-form" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto">
                <div className="text-center mb-12">
                   <p className="font-semibold text-primary gradient-text">CONTACT US</p>
                  <h2 className="font-headline text-3xl md:text-4xl font-bold text-black dark:text-white">Let's Thrive Together.</h2>
                  <p className="text-muted-foreground mt-4">We provide the most suitable and quality real estate tailored to your needs.</p>
                </div>
                <ContactForm />
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
