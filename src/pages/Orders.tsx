import Layout from "@/components/layout/Layout";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function Orders() {
  const { user } = useAuth();

  const { data: orders, isLoading } = useQuery({
    queryKey: ["orders", user?.id],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("orders")
          .select("*, order_items(*, products(name, images))")
          .eq("user_id", user!.id)
          .order("created_at", { ascending: false });
        if (!error && data && data.length > 0) return data;
      } catch {
        // fallback
      }
      const local = JSON.parse(localStorage.getItem("local_orders") || "[]");
      return local.filter((o: any) => o.user_id === user!.id);
    },
    enabled: !!user,
  });

  if (!user) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Order History</h1>
          <p className="text-muted-foreground mb-6">Please sign in to view your orders.</p>
          <Link to="/auth"><Button className="bg-accent text-accent-foreground hover:bg-accent/90">Sign In</Button></Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-12 max-w-4xl">
        <h1 className="font-display text-3xl font-bold mb-8">Order History</h1>

        {isLoading ? (
          <p className="text-muted-foreground">Loading orders...</p>
        ) : orders && orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order: any) => (
              <div key={order.id} className="border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {format(new Date(order.created_at), "MMM d, yyyy")}
                    </p>
                    <p className="text-xs text-muted-foreground font-mono">#{order.id.slice(0, 8)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={statusColors[order.status] || ""} variant="secondary">
                      {order.status}
                    </Badge>
                    <span className="font-bold">${Number(order.total).toFixed(2)}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {order.order_items?.map((item: any) => (
                    <div key={item.id} className="flex items-center gap-3 text-sm">
                      <div className="w-10 h-10 rounded bg-secondary overflow-hidden">
                        <img src={item.products?.images?.[0] || "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
                      </div>
                      <span className="flex-1">{item.products?.name}</span>
                      <span className="text-muted-foreground">×{item.quantity}</span>
                      <span>${Number(item.unit_price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-6">No orders yet</p>
            <Link to="/"><Button className="bg-accent text-accent-foreground hover:bg-accent/90">Start Shopping</Button></Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
