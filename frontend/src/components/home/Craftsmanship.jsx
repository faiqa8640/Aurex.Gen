import { Gem, Shield, Award, Truck } from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Premium Materials",
    description:
      "Only the finest 24K gold and ethically sourced gemstones make it into our collections.",
  },
  {
    icon: Shield,
    title: "Lifetime Warranty",
    description:
      "Every piece is backed by our lifetime warranty, ensuring lasting beauty and quality.",
  },
  {
    icon: Award,
    title: "Master Craftsmen",
    description:
      "Our artisans bring decades of expertise to create each meticulously detailed piece.",
  },
  {
    icon: Truck,
    title: "Free Global Shipping",
    description:
      "Complimentary insured shipping worldwide, with elegant packaging included.",
  },
];

const Craftsmanship = () => {
  return (
    <section className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative animate-fade-in">
            <div className="aspect-square rounded-3xl overflow-hidden luxury-shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&auto=format&fit=crop&q=80"
                alt="Jewelry Craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary text-primary-foreground p-8 rounded-2xl luxury-shadow-lg">
              <p className="font-display text-4xl font-bold mb-2">25+</p>
              <p className="text-sm opacity-80">Years of Excellence</p>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-olive mb-4">
                The Aurex.gen Promise
              </p>
              <h2 className="font-display text-display-sm md:text-display text-foreground mb-6">
                Unparalleled
                <span className="block">Craftsmanship</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Every piece in our collection represents the pinnacle of jewelry
                artistry. From the initial design to the final polish, our master
                craftsmen pour their passion into creating timeless treasures.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group p-6 bg-background rounded-xl hover:bg-muted/50 transition-colors duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <feature.icon className="h-8 w-8 text-olive mb-4 group-hover:text-gold transition-colors duration-300" />
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Craftsmanship;