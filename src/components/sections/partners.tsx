import Image from "next/image";

const partners = [
  { name: "Google", logo: "https://placehold.co/120x32/png?text=Google&font=raleway" },
  { name: "Microsoft", logo: "https://placehold.co/120x32/png?text=Microsoft&font=raleway" },
  { name: "Amazon", logo: "https://placehold.co/120x32/png?text=Amazon&font=raleway" },
  { name: "Facebook", logo: "https://placehold.co/120x32/png?text=Facebook&font=raleway" },
  { name: "Netflix", logo: "https://placehold.co/120x32/png?text=Netflix&font=raleway" },
];

export default function Partners() {
  return (
    <section className="py-12 bg-transparent">
      <div className="container mx-auto px-4 text-center">
        <p className="text-muted-foreground font-semibold mb-6">Trusted by the world's best companies</p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {partners.map((partner) => (
            <div key={partner.name} className="h-8 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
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
