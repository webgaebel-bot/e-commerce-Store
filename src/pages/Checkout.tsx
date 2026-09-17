import Layout from "@/components/layout/Layout";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    name: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || items.length === 0) return;

    setLoading(true);
    try {
      try {
        // Create order in Supabase
        const { data: order, error: orderError } = await supabase
          .from("orders")
          .insert({
            user_id: user.id,
            total: totalPrice,
            shipping_address: address,
            status: "pending",
          })
          .select()
          .single();

        if (orderError) throw orderError;

        // Create order items
        const orderItems = items.map((item) => ({
          order_id: order.id,
          product_id: item.product_id,
          variant_id: item.variant_id,
          quantity: item.quantity,
          unit_price: item.product?.price || 0,
        }));

        const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
        if (itemsError) throw itemsError;
      } catch {
        // Fallback to local storage order if Supabase is offline
        const localOrderId = "ord-" + Math.random().toString(36).substring(2, 10);
        const newLocalOrder = {
          id: localOrderId,
          user_id: user.id,
          total: totalPrice,
          shipping_address: address,
          status: "pending",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          order_items: items.map((item, idx) => ({
            id: `item-${idx}-${Date.now()}`,
            order_id: localOrderId,
            product_id: item.product_id,
            variant_id: item.variant_id,
            quantity: item.quantity,
            unit_price: item.product?.price || 0,
            products: item.product ? {
              name: item.product.name,
              images: item.product.images,
              slug: item.product.slug,
            } : undefined,
          })),
        };
        const existing = JSON.parse(localStorage.getItem("local_orders") || "[]");
        localStorage.setItem("local_orders", JSON.stringify([newLocalOrder, ...existing]));
      }

      await clearCart();
      toast.success("Order placed successfully!");
      navigate("/orders");
    } catch (err: any) {
      toast.error(err.message || "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate("/auth");
    return null;
  }

  return (
    <Layout>
      <div className="container py-12 max-w-2xl">
        <h1 className="font-display text-3xl font-bold mb-8">Checkout</h1>

        {items.length === 0 ? (
          <p className="text-muted-foreground text-center py-16">Your cart is empty.</p>
        ) : (
          <form onSubmit={handleCheckout} className="space-y-6">
            <div className="border rounded-lg p-6 space-y-4">
              <h2 className="font-display text-lg font-bold">Shipping Address</h2>
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" required value={address.name} onChange={(e) => setAddress({ ...address, name: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="line1">Address Line 1</Label>
                <Input id="line1" required value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="line2">Address Line 2</Label>
                <Input id="line2" value={address.line2} onChange={(e) => setAddress({ ...address, line2: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" required value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="state">State</Label>
                  <Input id="state" required value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="zip">ZIP Code</Label>
                  <Input id="zip" required value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} />
                </div>
                <div>
                  <Label htmlFor="country">Country</Label>
                  <Input id="country" required value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} />
                </div>
              </div>
            </div>

            <div className="border rounded-lg p-6">
              <h2 className="font-display text-lg font-bold mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-muted-foreground">{item.product?.name} × {item.quantity}</span>
                    <span>${((item.product?.price || 0) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t pt-2 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Stripe payment integration will be available once configured. For now, orders are placed directly.
            </p>

            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={loading}>
              {loading ? "Processing..." : `Place Order — $${totalPrice.toFixed(2)}`}
            </Button>
          </form>
        )}
      </div>
    </Layout>
  );
}
