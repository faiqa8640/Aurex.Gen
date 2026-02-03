// import React, { createContext, useContext, useState, useEffect } from 'react';

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);

//   // Load from storage on mount
//   useEffect(() => {
//     const savedCart = localStorage.getItem('aurex_cart');
//     if (savedCart) {
//       try {
//         setCart(JSON.parse(savedCart));
//       } catch (e) {
//         console.error("Failed to parse cart", e);
//       }
//     }
//   }, []);

//   // Sync to storage on changes
//   useEffect(() => {
//     localStorage.setItem('aurex_cart', JSON.stringify(cart));
//   }, [cart]);

// const addToCart = (product, quantity) => {
//   setCart((prevCart) => {
//     const existingItem = prevCart.find((item) => item._id === product._id);

//     if (existingItem) {
//       // If item exists, update to the NEW quantity selected, 
//       // or use (existingItem.quantity + quantity) if you want to stack them.
//       return prevCart.map((item) =>
//         item._id === product._id 
//           ? { ...item, quantity: item.quantity + quantity } 
//           : item
//       );
//     }
//     // If it's a new item, add it with the specific quantity
//     return [...prevCart, { ...product, quantity }];
//   });
// };

// const removeFromCart = (productId) => {
//   // This ensures the item is DELETED, not just set to zero
//   setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
// };

//   const updateQuantity = (id, newQuantity) => {
//     if (newQuantity < 1) return;
//     setCart(cart.map(item => 
//       item._id === id ? { ...item, quantity: newQuantity } : item
//     ));
//   };

//   const clearCart = () => setCart([]);

//   const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

//   const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

//   return (
//     <CartContext.Provider value={{ 
//       cart, 
//       addToCart, 
//       removeFromCart, 
//       updateQuantity,
//       clearCart, 
//       cartCount,
//       cartTotal 
//     }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error("useCart must be used within a CartProvider");
//   }
//   return context;
// };


import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from "@/components/ui/sonner"; // Added the toast import

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('aurex_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('aurex_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item._id === product._id);

      if (existingItem) {
        // Success Toast for stacking items
        toast.success("Updated Quantity", {
          description: `${product.name} quantity increased in your vault.`,
        });
        
        return prevCart.map((item) =>
          item._id === product._id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      
      // Success Toast for new items
      toast.success("Added to Cart", {
        description: `${product.name} is now in your vault.`,
        action: {
          label: "View Cart",
          onClick: () => window.location.href = "/cart",
        },
      });

      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    // Find the item first to get its name for the toast
    const itemToRemove = cart.find(item => item._id === productId);
    
    if (itemToRemove) {
      setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
      
      // Info Toast for removal
      toast.info("Removed from Cart", {
        description: `${itemToRemove.name} has been removed.`,
      });
    }
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(cart.map(item => 
      item._id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
    toast.info("Cart Cleared", {
      description: "All items have been removed from your vault.",
    });
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity,
      clearCart, 
      cartCount,
      cartTotal 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};