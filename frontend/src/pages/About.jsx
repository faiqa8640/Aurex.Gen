import { Layout } from "@/components/layout";
import { Gem, Heart, Users, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      icon: Gem,
      title: "Exceptional Quality",
      description:
        "Every piece is crafted with the finest materials and meticulous attention to detail.",
    },
    {
      icon: Heart,
      title: "Passion for Craft",
      description:
        "Our artisans pour their hearts into creating jewelry that tells your unique story.",
    },
    {
      icon: Users,
      title: "Customer First",
      description:
        "Your satisfaction is our priority. We're here to help you find the perfect piece.",
    },
    {
      icon: Award,
      title: "Timeless Design",
      description:
        "Our designs transcend trends, creating pieces that remain beautiful for generations.",
    },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 lg:py-32 bg-cream-dark overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-olive mb-4 animate-fade-in-up">
              Our Story
            </p>
            <h1 className="font-display text-display-sm md:text-display lg:text-display-lg text-foreground mb-6 animate-fade-in-up delay-100">
              Crafting Elegance
              <span className="block">Since 2024</span>
            </h1>
            <p className="text-lg text-muted-foreground animate-fade-in-up delay-200">
              Aurex.gen was founded with a singular vision: to create jewelry
              that captures life's most precious moments with unparalleled
              artistry and refined luxury.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <p className="text-sm uppercase tracking-[0.3em] text-olive mb-4">
                The Beginning
              </p>
              <h2 className="font-display text-display-sm md:text-display text-foreground mb-6">
                A Legacy of Excellence
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  What began as a passion project in a small workshop has grown
                  into a renowned brand trusted by discerning collectors
                  worldwide. Our journey started with a simple belief: that fine
                  jewelry should be more than an accessory—it should be an
                  heirloom.
                </p>
                <p>
                  Every piece in our collection represents the culmination of
                  centuries-old techniques refined with modern innovation. Our
                  master craftsmen, each with decades of experience, work
                  tirelessly to ensure every detail meets our exacting
                  standards.
                </p>
                <p>
                  From sourcing the finest diamonds and gemstones to the final
                  polish, we maintain complete control over our creative
                  process. This dedication to excellence is what sets Aurex.gen
                  apart.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden luxury-shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&auto=format&fit=crop&q=80"
                    alt="Jewelry Craftsmanship"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl luxury-shadow-lg">
                  <p className="font-display text-3xl font-bold text-foreground">500+</p>
                  <p className="text-sm text-muted-foreground">Unique Designs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-32 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm uppercase tracking-[0.3em] text-olive mb-4">
              What Drives Us
            </p>
            <h2 className="font-display text-display-sm md:text-display text-foreground">
              Our Values
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="text-center p-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                  <value.icon className="h-7 w-7 text-olive" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Image Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&auto=format&fit=crop&q=80"
              alt="Our Workshop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 to-transparent flex items-center">
              <div className="p-8 lg:p-16 max-w-xl">
                <h2 className="font-display text-3xl lg:text-4xl font-semibold text-white mb-4">
                  Visit Our Flagship Store
                </h2>
                <p className="text-white/80 mb-6">
                  Experience our collections in person and receive personalized
                  styling advice from our expert consultants.
                </p>
                <Link to="/contact">
                  <Button variant="secondary" size="lg">
                    Find Our Location
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;