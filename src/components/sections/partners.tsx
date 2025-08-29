import Image from "next/image";

const partners = [
  { name: "Google", logo: "/google.png" },
  { name: "Microsoft", logo: "/microsoft.png" },
  { name: "Amazon", logo: "/amazon.png" },
  { name: "Facebook", logo: "/meta.png" },
  { name: "Netflix", logo: "/netflix.png" },
];

export default function Partners() {
  return (
    <section className="py-12 bg-transparent">
      <div className="container mx-auto px-4 text-center">
        <p className="text-muted-foreground font-semibold mb-6">Trusted by the world's best companies</p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {partners.map((partner) => (
            <div key={partner.name} className="h-8 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100 transform hover:scale-110 duration-300">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  height={32}
                  width={120}
                  className="h-full w-auto object-contain"
                />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
