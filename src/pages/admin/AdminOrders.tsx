import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { toast } from "sonner";

const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"] as const;
const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function AdminOrders() {
  const queryClient = useQueryClient();

  const { data: orders, isLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("orders")
          .select("*, order_items(*, products(name))")
          .order("created_at", { ascending: false });
        if (!error && data) return data;
      } catch {
        // fallback
      }
      return [];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("orders").update({ status: status as any }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
      toast.success("Order status updated");
    },
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-8">Orders</h1>

      {isLoading ? <p className="text-muted-foreground">Loading...</p> : (
        <div className="space-y-4">
          {orders?.map((order: any) => (
            <div key={order.id} className="border rounded-lg p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <p className="font-medium">Order</p>
                  <p className="text-xs text-muted-foreground font-mono">#{order.id.slice(0, 8)}</p>
                  <p className="text-sm text-muted-foreground">{format(new Date(order.created_at), "MMM d, yyyy 'at' h:mm a")}</p>
                </div>
                <div className="flex items-center gap-4">
                  <select
                    className="border rounded-md px-3 py-1 text-sm bg-background"
                    value={order.status}
                    onChange={(e) => updateStatus.mutate({ id: order.id, status: e.target.value })}
                  >
                    {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <span className="font-bold">${Number(order.total).toFixed(2)}</span>
                </div>
              </div>
              <div className="space-y-1 text-sm">
                {order.order_items?.map((item: any) => (
                  <div key={item.id} className="flex justify-between text-muted-foreground">
                    <span>{item.products?.name} × {item.quantity}</span>
                    <span>${Number(item.unit_price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
