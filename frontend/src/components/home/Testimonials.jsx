import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Victoria Sterling",
    role: "Fashion Designer",
    content: "Aurex.gen pieces are simply exquisite. The craftsmanship and attention to detail are unmatched. I've never received so many compliments on my jewelry.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Alexander Mitchell",
    role: "CEO, Mitchell Corp",
    content: "I purchased an engagement ring from Aurex.gen and the experience was phenomenal. The quality exceeded all expectations. My fiancée absolutely loves it.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Isabella Chen",
    role: "Art Curator",
    content: "Each piece from Aurex.gen is a work of art. The attention to detail and the quality of materials used are exceptional. Truly luxury redefined.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&auto=format&fit=crop&q=80",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-[0.3em] opacity-60 mb-4">
            What Our Clients Say
          </p>
          <h2 className="font-display text-display-sm md:text-display mb-6">
            Testimonials
          </h2>
          <p className="opacity-70">
            Discover why discerning clients trust Aurex.gen for their most
            precious moments.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="relative bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 opacity-20" />

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-sm leading-relaxed mb-8 opacity-80">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm opacity-60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;