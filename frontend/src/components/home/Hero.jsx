import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream-light via-cream to-cream-dark" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-olive/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-olive animate-fade-in-up">
                Exquisite Craftsmanship
              </p>
              <h1 className="font-display text-display-sm md:text-display lg:text-display-lg text-foreground animate-fade-in-up delay-100">
                Timeless
                <span className="block text-gold-gradient">Elegance</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0 animate-fade-in-up delay-200">
                Discover our curated collection of fine jewelry, where each piece
                tells a story of exceptional artistry and refined luxury.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up delay-300">
              <Link to="/shop">
                <Button size="lg" className="group px-8">
                  Explore Collection
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="px-8">
                  Our Story
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex justify-center lg:justify-start gap-12 pt-8 animate-fade-in-up delay-400">
              <div>
                <p className="font-display text-3xl font-semibold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground">Unique Designs</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-foreground">10K+</p>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div>
                <p className="font-display text-3xl font-semibold text-foreground">24K</p>
                <p className="text-sm text-muted-foreground">Pure Gold</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in delay-200">
            <div className="relative aspect-[4/5] max-w-lg mx-auto">
              <div className="absolute inset-4 bg-gradient-to-br from-gold/20 to-olive/20 rounded-full blur-2xl" />
              <div className="relative h-full bg-card rounded-3xl overflow-hidden luxury-shadow-lg border border-border/50">
                <img
                  src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&auto=format&fit=crop&q=80"
                  alt="Luxury Gold Jewelry"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl luxury-shadow-lg animate-float">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
                  New Arrival
                </p>
                <p className="font-display text-lg font-semibold">2024 Collection</p>
              </div>

              {/* Price Tag */}
              <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground p-4 rounded-xl">
                <p className="text-xs uppercase tracking-wider opacity-80">Starting at</p>
                <p className="font-display text-xl font-semibold">$299</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;