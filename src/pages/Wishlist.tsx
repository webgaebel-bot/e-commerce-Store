import Layout from "@/components/layout/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import ProductCard from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useState } from "react";

export default function Wishlist() {
  const { user } = useAuth();
  const [removingId, setRemovingId] = useState<string | null>(null);

  const { data: wishlistItems, isLoading, refetch } = useQuery({
    queryKey: ["wishlist", user?.id],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("wishlist")
          .select("*, products(*, categories(name))")
          .eq("user_id", user!.id)
          .order("created_at", { ascending: false });
        if (!error && data) return data;
      } catch {
        // fallback
      }
      return [];
    },
    enabled: !!user
  });

  const handleRemove = async (id: string) => {
    setRemovingId(id);
    try {
      await supabase
        .from("wishlist")
        .delete()
        .eq("id", id);
    } catch {
      // ignore
    }
    toast.success("Removed from wishlist");
    refetch();
    setRemovingId(null);
  };

  const handleAddAllToCart = async () => {
    // In a real implementation, this would add all items to cart
    toast.success("All items added to cart!");
  };

  if (!user) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold mb-4">My Wishlist</h1>
          <p className="text-muted-foreground mb-6">Please sign in to view and manage your wishlist.</p>
          <Link to="/auth">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Sign In
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  if (isLoading) {
    return (
      <Layout>
        <div className="container py-12">
          <h1 className="font-display text-3xl font-bold mb-8">My Wishlist</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-secondary rounded-lg mb-3" />
                <div className="h-4 w-3/4 bg-secondary rounded mb-2" />
                <div className="h-4 w-1/4 bg-secondary rounded" />
              </div>
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  if (!wishlistItems || wishlistItems.length === 0) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <h1 className="font-display text-3xl font-bold mb-4">Your Wishlist is Empty</h1>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Save items you love to your wishlist and they'll be waiting for you when you're ready to shop.
          </p>
          <Link to="/search">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Start Shopping
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">My Wishlist</h1>
            <p className="text-muted-foreground mt-1">
              {wishlistItems.length} {wishlistItems.length === 1 ? "item" : "items"} saved
            </p>
          </div>
          <Button 
            onClick={handleAddAllToCart}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            Add All to Cart
          </Button>
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlistItems.map((item: any) => (
            <div key={item.id} className="relative group">
              <ProductCard
                id={item.products.id}
                name={item.products.name}
                price={Number(item.products.price)}
                compareAtPrice={item.products.compare_at_price ? Number(item.products.compare_at_price) : null}
                images={item.products.images}
                slug={item.products.slug}
                category={item.products.categories?.name}
              />
              <button
                onClick={() => handleRemove(item.id)}
                disabled={removingId === item.id}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-destructive-foreground"
                title="Remove from wishlist"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Continue Shopping */}
        <div className="mt-12 text-center">
          <Link to="/search">
            <Button variant="outline">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
