import { useState, useEffect } from "react";
import axios from "axios";
import { Layout } from "@/components/layout";
import {
  Hero,
  CategoryShowcase,
  FeaturedProducts,
  Testimonials,
  Newsletter,
  Craftsmanship,
} from "@/components/home";

const Index = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/products");
        // We only take the featured ones for the home page
        setProducts(data.filter(p => p.isFeatured));
      } catch (error) {
        console.error("Error fetching featured products:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <Layout>
      <Hero />
      <CategoryShowcase />
      {/* We pass the real products from our database here */}
      <FeaturedProducts products={products} />
      <Craftsmanship />
      <Testimonials />
      <Newsletter />
    </Layout>
  );
};

export default Index;