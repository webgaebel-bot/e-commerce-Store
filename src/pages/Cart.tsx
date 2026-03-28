import Layout from "@/components/layout/Layout";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Cart() {
  const { items, totalPrice, updateQuantity, removeFromCart, loading } = useCart();
  const { user } = useAuth();

  if (!user) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Your Cart</h1>
          <p className="text-muted-foreground mb-6">Please sign in to view your cart.</p>
          <Link to="/auth"><Button className="bg-accent text-accent-foreground hover:bg-accent/90">Sign In</Button></Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12 max-w-4xl">
        <h1 className="font-display text-3xl font-bold mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-6">Your cart is empty</p>
            <Link to="/"><Button className="bg-accent text-accent-foreground hover:bg-accent/90">Continue Shopping</Button></Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 border rounded-lg p-4">
                  <Link to={`/product/${item.product?.slug}`} className="w-20 h-20 rounded-md overflow-hidden bg-secondary flex-shrink-0">
                    <img src={item.product?.images?.[0] || "/placeholder.svg"} alt={item.product?.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">{item.product?.name}</h3>
                    <p className="text-sm font-semibold mt-1">${(item.product?.price || 0).toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button className="p-1 hover:bg-secondary rounded" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm w-6 text-center">{item.quantity}</span>
                      <button className="p-1 hover:bg-secondary rounded" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <p className="font-semibold text-sm">${((item.product?.price || 0) * item.quantity).toFixed(2)}</p>
                    <button className="text-muted-foreground hover:text-destructive transition-colors" onClick={() => removeFromCart(item.id)}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border rounded-lg p-6 h-fit sticky top-20">
              <h2 className="font-display text-lg font-bold mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>Free</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <Link to="/checkout">
                <Button className="w-full mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
