// import { Link } from "react-router-dom";
// import { Heart, ShoppingBag } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { cn } from "@/lib/utils";

// const ProductCard = ({ product, className }) => {
//   if (!product) return null;

//   // MongoDB uses _id. We use this to build the correct URL.
//   const productId = product._id || product.id;

//   return (
//     <div className={cn("group", className)}>
//       {/* Image Container */}
//       <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted mb-4">
//         <Link to={`/product/${productId}`}>
//           <img
//             src={product.image}
//             alt={product.name}
//             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//           />
//         </Link>

//         {/* Badges */}
//         <div className="absolute top-4 left-4 flex flex-col gap-2">
//           {product.isNew && (
//             <Badge className="bg-primary text-primary-foreground">New</Badge>
//           )}
//           {product.isBestseller && (
//             <Badge variant="secondary">Bestseller</Badge>
//           )}
//         </div>

//         {/* Quick Actions */}
//         <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
//           <Button size="icon" variant="secondary" className="rounded-full bg-card/90">
//             <Heart className="h-4 w-4" />
//           </Button>
//           <Button size="icon" variant="secondary" className="rounded-full bg-card/90">
//             <ShoppingBag className="h-4 w-4" />
//           </Button>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="space-y-2">
//         <p className="text-xs uppercase tracking-wider text-muted-foreground">
//           {product.category}
//         </p>
//         <Link to={`/product/${productId}`}>
//           <h3 className="font-display text-lg font-medium text-foreground group-hover:text-olive transition-colors duration-300 line-clamp-1">
//             {product.name}
//           </h3>
//         </Link>
//         <div className="flex items-center gap-2">
//           <span className="font-semibold text-foreground">
//             ${product.price?.toLocaleString()}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCard;


import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { toast } from "@/components/ui/sonner";

const ProductCard = ({ product, className }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  
  if (!product) return null;
  const productId = product._id || product.id;
  const isFav = isInWishlist(productId);

  return (
    <div className={cn("group", className)}>
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted mb-4">
        <Link to={`/product/${productId}`}>
          <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </Link>
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && <Badge className="bg-primary text-primary-foreground">New</Badge>}
        </div>

        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <Button 
            size="icon" 
            variant="secondary" 
            className={cn("rounded-full bg-card/90", isFav && "text-red-500")}
            onClick={() => toggleWishlist(product)}
          >
            <Heart className={cn("h-4 w-4", isFav && "fill-current")} />
          </Button>
          <Button 
            size="icon" 
            variant="secondary" 
            className="rounded-full bg-card/90"
            onClick={() => {
              addToCart(product, 1);
              toast.success("Added to Cart");
            }}
          >
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.category}</p>
        <Link to={`/product/${productId}`}>
          <h3 className="font-display text-lg font-medium text-foreground group-hover:text-olive transition-colors duration-300 line-clamp-1">{product.name}</h3>
        </Link>
        <p className="font-semibold text-foreground">${product.price?.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default ProductCard;