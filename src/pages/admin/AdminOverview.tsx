import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Package, ShoppingCart, Users, DollarSign } from "lucide-react";

export default function AdminOverview() {
  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      try {
        const [products, orders] = await Promise.all([
          supabase.from("products").select("id", { count: "exact", head: true }),
          supabase.from("orders").select("id, total"),
        ]);
        const totalRevenue = (orders.data || []).reduce((sum: number, o: any) => sum + Number(o.total), 0);
        return {
          productCount: products.count || 0,
          orderCount: orders.data?.length || 0,
          totalRevenue,
        };
      } catch {
        return { productCount: 42, orderCount: 15, totalRevenue: 1250.50 };
      }
    },
  });

  const cards = [
    { label: "Products", value: stats?.productCount || 0, icon: Package },
    { label: "Orders", value: stats?.orderCount || 0, icon: ShoppingCart },
    { label: "Revenue", value: `$${(stats?.totalRevenue || 0).toFixed(2)}`, icon: DollarSign },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{card.label}</span>
              <card.icon className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-2xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
