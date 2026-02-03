import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Check } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-cream-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-6 mb-10">
            <p className="text-sm uppercase tracking-[0.3em] text-olive">
              Stay Connected
            </p>
            <h2 className="font-display text-display-sm md:text-display text-foreground">
              Join Our World
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Subscribe to receive exclusive access to new collections, special
              offers, and the latest from the world of luxury jewelry.
            </p>
          </div>

          {!isSubscribed ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 bg-card border-border/50 focus:border-primary"
                required
              />
              <Button type="submit" size="lg" className="h-12 px-8 group">
                Subscribe
                <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          ) : (
            <div className="flex items-center justify-center gap-3 text-olive animate-fade-in">
              <div className="w-10 h-10 rounded-full bg-olive/10 flex items-center justify-center">
                <Check className="h-5 w-5" />
              </div>
              <p className="font-medium">Thank you for subscribing!</p>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-8 mt-12 pt-12 border-t border-border/50">
            <div className="text-center">
              <p className="font-display text-2xl font-semibold text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Secure Checkout</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-semibold text-foreground">Free</p>
              <p className="text-sm text-muted-foreground">Worldwide Shipping</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-semibold text-foreground">30-Day</p>
              <p className="text-sm text-muted-foreground">Returns Policy</p>
            </div>
            <div className="text-center">
              <p className="font-display text-2xl font-semibold text-foreground">24/7</p>
              <p className="text-sm text-muted-foreground">Customer Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;