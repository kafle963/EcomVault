import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { type CartItem, type Product } from "@shared/schema";
import { cartStorage } from "@/lib/local-storage";

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = cartStorage.getCart();
    setCartItems(savedCart);
  }, []);

  // Fetch product details for cart items
  const { data: cartProducts = [], isLoading } = useQuery({
    queryKey: ['/api/products', cartItems.map(item => item.productId).join(',')],
    queryFn: async () => {
      if (cartItems.length === 0) return [];
      
      const productPromises = cartItems.map(async (item) => {
        const response = await fetch(`/api/products/${item.productId}`);
        if (!response.ok) throw new Error('Failed to fetch product');
        return response.json() as Promise<Product>;
      });
      
      return Promise.all(productPromises);
    },
    enabled: cartItems.length > 0,
  });

  const addToCart = (productId: string, quantity: number = 1, selectedOptions?: Record<string, string>) => {
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(
        item => item.productId === productId && 
                JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
      );

      let newItems: CartItem[];
      if (existingItemIndex >= 0) {
        newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
      } else {
        newItems = [...prevItems, { productId, quantity, selectedOptions }];
      }

      cartStorage.saveCart(newItems);
      return newItems;
    });
  };

  const updateQuantity = (productId: string, quantity: number, selectedOptions?: Record<string, string>) => {
    setCartItems(prevItems => {
      const newItems = prevItems.map(item => {
        if (item.productId === productId && 
            JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)) {
          return { ...item, quantity: Math.max(0, quantity) };
        }
        return item;
      }).filter(item => item.quantity > 0);

      cartStorage.saveCart(newItems);
      return newItems;
    });
  };

  const removeFromCart = (productId: string, selectedOptions?: Record<string, string>) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => 
        !(item.productId === productId && 
          JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions))
      );
      
      cartStorage.saveCart(newItems);
      return newItems;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    cartStorage.clearCart();
  };

  // Calculate cart totals - handle undefined cartProducts
  const cartTotal = Array.isArray(cartProducts) ? cartProducts.reduce((total, product) => {
    const cartItem = cartItems.find(item => item.productId === product.id);
    if (cartItem) {
      return total + (parseFloat(product.price) * cartItem.quantity);
    }
    return total;
  }, 0) : 0;

  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const tax = cartTotal * 0.08; // 8% tax
  const finalTotal = cartTotal + tax;

  // Create enriched cart items with product details
  const enrichedCartItems = cartItems.map(cartItem => {
    const product = Array.isArray(cartProducts) ? cartProducts.find(p => p.id === cartItem.productId) : undefined;
    return {
      ...cartItem,
      product,
    };
  }).filter(item => item.product); // Only include items where product was found

  return {
    cartItems: enrichedCartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal: cartTotal,
    tax,
    total: finalTotal,
    itemCount,
    isLoading,
  };
}
