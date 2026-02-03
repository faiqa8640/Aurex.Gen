// import { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { Layout } from "@/components/layout";
// import { ProductCard } from "@/components/product";

// const categoryMeta = {
//   pendant: { name: "Pendants", description: "Elegant pendants from our vault." },
//   ring: { name: "Rings", description: "Stunning rings for eternal love." },
//   bracelet: { name: "Bracelets", description: "Graceful wristwear collection." },
//   earring: { name: "Earrings", description: "Exquisite sparkling earrings." },
//   anklet: { name: "Anklets", description: "Delicate anklets for every step." },
//   all: { name: "All Jewelry", description: "Browse our entire luxury collection." },
// };

// const Category = () => {
//   const { slug } = useParams();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // If slug is undefined (on /shop/all route), default to "all"
//   const currentSlug = slug || "all";
//   const currentCategory = categoryMeta[currentSlug] || categoryMeta.all;

//   useEffect(() => {
//     const fetchCategoryProducts = async () => {
//       setLoading(true);
//       try {
//         // We explicitly use currentSlug to ensure "all" is sent if slug is missing
//         const { data } = await axios.get(`http://localhost:5000/api/products?category=${currentSlug}`);
//         setProducts(data);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchCategoryProducts();
//   }, [currentSlug]); // Depend on currentSlug

//   return (
//     <Layout>
//       <section className="py-16 bg-cream-dark">
//         <div className="container mx-auto px-4">
//           <h1 className="font-display text-4xl md:text-6xl mb-4">{currentCategory.name}</h1>
//           <p className="text-muted-foreground">{currentCategory.description}</p>
//         </div>
//       </section>

//       <section className="py-12 container mx-auto px-4">
//         <div className="mb-8">
//           <p className="text-muted-foreground">Showing {products.length} luxury pieces</p>
//         </div>

//         {loading ? (
//           <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
//             {[1, 2, 3].map((i) => <div key={i} className="aspect-[3/4] bg-gray-100 animate-pulse rounded-2xl" />)}
//           </div>
//         ) : products.length > 0 ? (
//           <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
//             {products.map((product) => (
//               <ProductCard key={product._id} product={{ ...product, id: product._id }} />
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-20 border-2 border-dashed rounded-3xl">
//             <h3 className="text-xl">No items found in {currentCategory.name}</h3>
//           </div>
//         )}
//       </section>
//     </Layout>
//   );
// };

// export default Category;


import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Layout } from "@/components/layout";
import { ProductCard } from "@/components/product";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const categoryMeta = {
  pendant: { name: "Pendants", description: "Elegant pendants from our vault." },
  ring: { name: "Rings", description: "Stunning rings for eternal love." },
  bracelet: { name: "Bracelets", description: "Graceful wristwear collection." },
  earring: { name: "Earrings", description: "Exquisite sparkling earrings." },
  anklet: { name: "Anklets", description: "Delicate anklets for every step." },
  all: { name: "All Jewelry", description: "Browse our entire luxury collection." },
};

const Category = () => {
  const { slug } = useParams();
  const currentSlug = slug || "all";
  const currentCategory = categoryMeta[currentSlug] || categoryMeta.all;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(5000);

  const fetchCategoryProducts = async () => {
    setLoading(true);
    try {
      // Sending category and price range to backend
      const { data } = await axios.get(
        `http://localhost:5000/api/products?category=${currentSlug}&minPrice=${minPrice}&maxPrice=${maxPrice}`
      );
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch when the category (slug) changes
  useEffect(() => {
    fetchCategoryProducts();
  }, [currentSlug]);

  const handleApplyFilters = () => {
    fetchCategoryProducts();
  };

  const handleClearFilters = () => {
    setMinPrice(0);
    setMaxPrice(5000);
    // Note: You'll need a way to trigger fetch after state reset
    // This is handled by calling the fetch manually here:
    setLoading(true);
    axios.get(`http://localhost:5000/api/products?category=${currentSlug}`)
      .then(({data}) => setProducts(data))
      .finally(() => setLoading(false));
  };

  return (
    <Layout>
      <section className="py-16 bg-cream-dark">
        <div className="container mx-auto px-4">
          <p className="text-xs uppercase tracking-widest text-olive mb-2">Collection</p>
          <h1 className="font-display text-4xl md:text-6xl mb-4">{currentCategory.name}</h1>
          <p className="text-muted-foreground">{currentCategory.description}</p>
        </div>
      </section>

      <section className="py-12 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-8">
            <div className="flex justify-between items-center border-b pb-4">
              <h3 className="font-display text-xl">Filters</h3>
              <button 
                onClick={handleClearFilters}
                className="text-xs text-olive underline hover:text-black"
              >
                Clear all
              </button>
            </div>

            {/* Price Range Section */}
            <div>
              <h4 className="font-medium mb-4">Price Range</h4>
              <div className="flex items-center gap-2 mb-4">
                <Input 
                  type="number" 
                  placeholder="Min" 
                  value={minPrice} 
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="h-9"
                />
                <span className="text-muted-foreground">to</span>
                <Input 
                  type="number" 
                  placeholder="Max" 
                  value={maxPrice} 
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="h-9"
                />
              </div>
              {/* Optional: Add a Range Slider here if you have one in your UI kit */}
              <input 
                type="range" 
                min="0" 
                max="5000" 
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full accent-olive"
              />
              <div className="flex justify-between text-xs mt-2 text-muted-foreground">
                <span>$0</span>
                <span>$5000+</span>
              </div>
            </div>

            <Button 
              onClick={handleApplyFilters} 
              className="w-full bg-black text-white hover:bg-olive transition-colors"
            >
              Apply Filters
            </Button>
          </aside>

          {/* Main Content (Product Grid) */}
          <div className="flex-1">
            <div className="mb-8 flex justify-between items-center">
              <p className="text-muted-foreground">
                Showing <span className="text-black font-medium">{products.length}</span> luxury pieces
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-[3/4] bg-muted animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <ProductCard 
                    key={product._id} 
                    product={{ ...product, id: product._id }} 
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-32 border-2 border-dashed rounded-3xl">
                <h3 className="text-xl font-display">No items match your filters</h3>
                <p className="text-muted-foreground">Try adjusting your price range.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Category;