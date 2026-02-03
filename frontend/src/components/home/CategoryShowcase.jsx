import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Pendants",
    slug: "pendant",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80",
    count: 48,
  },
  {
    name: "Bracelets",
    slug: "bracelet",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&auto=format&fit=crop&q=80",
    count: 36,
  },
  {
    name: "Rings",
    slug: "ring",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80",
    count: 64,
  },
  {
    name: "Earrings",
    slug: "earring",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format&fit=crop&q=80",
    count: 52,
  },
  {
    name: "Anklets",
    slug: "anklet",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&auto=format&fit=crop&q=80",
    count: 24,
  },
];

const CategoryShowcase = () => {
  return (
    <section className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm uppercase tracking-[0.3em] text-olive mb-4">
            Browse By
          </p>
          <h2 className="font-display text-display-sm md:text-display text-foreground mb-6">
            Our Collections
          </h2>
          <p className="text-muted-foreground">
            Explore our carefully curated categories, each featuring exquisite
            pieces crafted with precision and passion.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent transition-opacity duration-300" />
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-1">
                  {category.name}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-white/70">{category.count} items</p>
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;