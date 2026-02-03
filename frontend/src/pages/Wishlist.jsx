import { Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

const Wishlist = () => {
  const { wishlist, toggleWishlist, setWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <Layout>
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Heart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="font-display text-3xl font-semibold text-foreground mb-4">Your Wishlist is Empty</h1>
            <Link to="/shop"><Button size="lg">Explore Collections <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-display text-3xl lg:text-4xl font-semibold">My Wishlist</h1>
            <Button variant="outline" onClick={() => setWishlist([])}>Clear All</Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((item, index) => (
              <div key={item._id || item.id} className="group bg-card rounded-xl border border-border overflow-hidden">
                <div className="relative aspect-square">
                  <Link to={`/product/${item._id || item.id}`}>
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </Link>
                  <Button 
                    variant="ghost" size="icon" 
                    className="absolute top-3 right-3 bg-card/90 hover:bg-destructive hover:text-white"
                    onClick={() => toggleWishlist(item)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg font-medium truncate">{item.name}</h3>
                  <p className="font-semibold mt-2">${item.price?.toLocaleString()}</p>
                  <Button className="w-full mt-4" onClick={() => addToCart(item, 1)}>
                    <ShoppingBag className="mr-2 h-4 w-4" /> Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Wishlist;