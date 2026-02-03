import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/product/ProductCard";

// We now accept 'products' as a prop from Index.jsx
const FeaturedProducts = ({ products }) => {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-olive mb-4">
              Handpicked For You
            </p>
            <h2 className="font-display text-display-sm md:text-display text-foreground">
              Featured Pieces
            </h2>
          </div>
          <Link to="/shop">
            <Button variant="outline" className="group">
              View All Products
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products && products.length > 0 ? (
            products.map((product, index) => (
              <div
                key={product._id} // MongoDB uses _id instead of id
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            // This shows while the backend is waking up
            <div className="col-span-full text-center py-20">
              <p className="text-muted-foreground animate-pulse">
                Discovering our finest jewelry...
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;