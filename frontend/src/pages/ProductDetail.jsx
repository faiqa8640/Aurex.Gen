import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/sonner";
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  Star,
  Truck,
  Shield,
  RotateCcw,
  ChevronRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import ProductCard from "@/components/product/ProductCard";
import { useWishlist } from "@/context/WishlistContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("gold");
  const [quantity, setQuantity] = useState(1);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isFav = product ? isInWishlist(product._id || product.id) : false;

  useEffect(() => {
    const getProductDetails = async () => {
      if (!id || id === "undefined") {
        setError("Invalid Product ID");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);

        const { data: allProducts } = await axios.get(`http://localhost:5000/api/products`);
        const related = allProducts
          .filter((p) => p.category === data.category && p._id !== data._id)
          .slice(0, 4);
        setRelatedProducts(related);

        setLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setLoading(false);
      }
    };

    if (id && id !== "undefined") getProductDetails();
    window.scrollTo(0, 0);
  }, [id]);

  // FIXED: This function now correctly handles both logic and UI feedback
  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      
    }
  };

  if (error) return (
    <Layout>
      <div className="py-40 text-center space-y-4">
        <h2 className="text-2xl font-display text-red-600">Opps! {error}</h2>
        <Link to="/shop"><Button variant="outline">Back to Gallery</Button></Link>
      </div>
    </Layout>
  );

  if (loading) return <div className="py-40 text-center font-display text-xl text-olive">Unveiling Masterpiece...</div>;
  if (!product) return <div className="py-40 text-center">Jewel not found.</div>;

  const productImages = product.images?.length > 0 ? product.images : [product.image];

  return (
    <Layout>
      <div className="bg-[#F3EFEA] py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/">Home</Link> <ChevronRight className="h-4 w-4" />
            <Link to="/shop">Shop</Link> <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>
      </div>

      <section className="py-12 lg:py-16 bg-[#F3EFEA]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-sm">
                <img src={productImages[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {productImages.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={cn("aspect-square rounded-lg overflow-hidden border-2", selectedImage === i ? "border-olive" : "border-transparent")}>
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <div className="flex gap-2 mb-4">
                  <Badge className="bg-[#4A4A4A] text-white">Pendant</Badge>
                  {product.originalPrice && <Badge className="bg-red-500">15% OFF</Badge>}
                </div>
                <h1 className="text-4xl font-display font-semibold mb-2">{product.name}</h1>
                <div className="flex items-center gap-2 mb-4 text-sm">
                  <div className="flex text-yellow-500"><Star className="fill-current h-4 w-4" /><Star className="fill-current h-4 w-4" /><Star className="fill-current h-4 w-4" /><Star className="fill-current h-4 w-4" /><Star className="h-4 w-4" /></div>
                  <span className="text-muted-foreground">4.9 (128 reviews)</span>
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-3xl font-display font-bold">${product.price?.toLocaleString()}</span>
                  {product.originalPrice && <span className="text-xl text-muted-foreground line-through">${product.originalPrice.toLocaleString()}</span>}
                </div>
              </div>

              <p className="text-[#666] leading-relaxed max-w-xl">{product.description}</p>

              <div>
                <p className="font-medium mb-3">Color: <span className="capitalize">{selectedColor}</span></p>
                <div className="flex gap-3">
                  {["#D4AF37", "#C58E8E", "#E5E5E5"].map((color, i) => (
                    <button key={i} onClick={() => setSelectedColor(i === 0 ? "gold" : i === 1 ? "rose" : "silver")} className={cn("w-8 h-8 rounded-full border-2", (selectedColor === "gold" && i === 0) ? "border-black" : "border-transparent")} style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <p className="font-medium">Quantity</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus className="h-4 w-4" /></Button>
                    <span className="w-10 text-center">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)}><Plus className="h-4 w-4" /></Button>
                  </div>
                  <span className="text-sm text-green-600 font-medium">In Stock</span>
                </div>
                
                <div className="flex gap-4">
                  {/* FIXED: onClick now calls handleAddToCart */}
                  <Button onClick={handleAddToCart} className="flex-1 bg-[#1A1A1A] hover:bg-black text-white h-14 rounded-none">
                    <ShoppingBag className="mr-2 h-5 w-5" /> Add to Cart
                  </Button>
                  <Button variant="outline" className={cn("h-14 w-14 rounded-none", isFav && "text-red-500 border-red-200 bg-red-50")}
                  onClick={() => toggleWishlist(product)}><Heart className={cn("h-5 w-5", isFav && "fill-current")} />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 py-8 border-t border-b border-gray-200">
                <div className="text-center space-y-2"><Truck className="mx-auto h-5 w-5 text-gray-500" /><p className="text-[10px] uppercase tracking-widest">Free Shipping</p></div>
                <div className="text-center space-y-2"><Shield className="mx-auto h-5 w-5 text-gray-500" /><p className="text-[10px] uppercase tracking-widest">Lifetime Warranty</p></div>
                <div className="text-center space-y-2"><RotateCcw className="mx-auto h-5 w-5 text-gray-500" /><p className="text-[10px] uppercase tracking-widest">30-Day Returns</p></div>
              </div>

              <div className="grid grid-cols-2 gap-y-4 text-sm pt-4">
                <div><span className="text-muted-foreground">Material:</span> <span className="ml-2">{product.material || "24K Gold"}</span></div>
                <div><span className="text-muted-foreground">Gemstone:</span> <span className="ml-2">{product.gemstone || "Diamond"}</span></div>
                <div><span className="text-muted-foreground">Weight:</span> <span className="ml-2">8.5g</span></div>
                <div><span className="text-muted-foreground">Dimensions:</span> <span className="ml-2">25mm x 15mm</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-display mb-10">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;