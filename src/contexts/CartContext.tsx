import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./AuthContext";
import { dummyProducts } from "@/data/dummyData";
import { toast } from "sonner";

export interface CartItem {
  id: string;
  product_id: string;
  variant_id: string | null;
  quantity: number;
  product?: {
    id: string;
    name: string;
    price: number;
    images: string[];
    slug: string;
  };
}

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  addToCart: (productId: string, variantId?: string, quantity?: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) { setItems([]); return; }
    setLoading(true);
    const { data, error } = await supabase
      .from("cart_items")
      .select("id, product_id, variant_id, quantity, products(id, name, price, images, slug)")
      .eq("user_id", user.id);
    if (!error && data) {
      setItems(data.map((item: any) => ({ ...item, product: item.products })));
    }
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = async (productId: string, variantId?: string, quantity = 1) => {
    if (!user) { toast.error("Please sign in to add items to cart"); return; }
    const existing = items.find(i => i.product_id === productId && i.variant_id === (variantId || null));
    if (existing) {
      await updateQuantity(existing.id, existing.quantity + quantity);
      return;
    }

    try {
      const { error } = await supabase.from("cart_items").insert({
        user_id: user.id, product_id: productId, variant_id: variantId || null, quantity,
      });
      if (!error) {
        toast.success("Added to cart");
        await fetchCart();
        return;
      }
    } catch {
      // fallback to in-memory cart
    }

    const product = dummyProducts.find(p => p.id === productId);
    const newItem: CartItem = {
      id: "cart-" + Date.now(),
      product_id: productId,
      variant_id: variantId || null,
      quantity,
      product: product ? {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        images: product.images,
        slug: product.slug
      } : undefined
    };
    setItems(prev => [...prev, newItem]);
    toast.success("Added to cart");
  };

  const removeFromCart = async (itemId: string) => {
    try {
      await supabase.from("cart_items").delete().eq("id", itemId);
    } catch {
      // ignore
    }
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (quantity < 1) { await removeFromCart(itemId); return; }
    try {
      await supabase.from("cart_items").update({ quantity }).eq("id", itemId);
    } catch {
      // ignore
    }
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, quantity } : i));
  };

  const clearCart = async () => {
    if (!user) return;
    try {
      await supabase.from("cart_items").delete().eq("user_id", user.id);
    } catch {
      // ignore
    }
    setItems([]);
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, loading, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
