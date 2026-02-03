import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { ArrowRight } from "lucide-react";

const Shop = () => {
  const categoryDefinitions = [
    { name: "All Jewelry", slug: "all", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800", desc: "Our complete collection" },
    { name: "Pendants", slug: "pendant", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600", desc: "Elegant neckwear" },
    { name: "Rings", slug: "ring", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600", desc: "Timeless symbols" },
    { name: "Bracelets", slug: "bracelet", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600", desc: "Graceful wristwear" },
    { name: "Earrings", slug: "earring", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600", desc: "Exquisite sparkle" },
    { name: "Anklets", slug: "anklet", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600", desc: "Delicate elegance" },
  ];

  return (
    <Layout>
      <section className="relative py-20 bg-cream-dark">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-5xl md:text-6xl mb-4">Our Collections</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">Explore luxury pieces crafted with exceptional artistry.</p>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryDefinitions.map((cat) => (
            <Link
              key={cat.slug}
              to={cat.slug === "all" ? "/shop/all" : `/category/${cat.slug}`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg"
            >
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-white text-3xl font-display font-bold">{cat.name}</h3>
                <p className="text-white/80">{cat.desc}</p>
                <div className="mt-4 flex items-center text-white font-medium">
                  Explore <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Shop;