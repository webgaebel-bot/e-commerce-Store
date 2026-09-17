import Layout from "@/components/layout/Layout";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Printer,
  HelpCircle,
  FileText
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

const statusConfig: Record<string, { color: string; icon: any; label: string }> = {
  pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock, label: "Order Placed" },
  processing: { color: "bg-blue-100 text-blue-800", icon: Package, label: "Processing" },
  shipped: { color: "bg-purple-100 text-purple-800", icon: Truck, label: "Shipped" },
  delivered: { color: "bg-green-100 text-green-800", icon: CheckCircle, label: "Delivered" },
  cancelled: { color: "bg-red-100 text-red-800", icon: Clock, label: "Cancelled" }
};

export default function OrderDetail() {
  const { orderId } = useParams<{ orderId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from("orders")
          .select("*, order_items(*, products(name, images, slug))")
          .eq("id", orderId)
          .eq("user_id", user!.id)
          .single();
        if (!error && data) return data;
      } catch {
        // fallback
      }
      const local = JSON.parse(localStorage.getItem("local_orders") || "[]");
      return local.find((o: any) => o.id === orderId && o.user_id === user!.id) || null;
    },
    enabled: !!user && !!orderId
  });

  if (!user) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Order Details</h1>
          <p className="text-muted-foreground mb-6">Please sign in to view your orders.</p>
          <Link to="/auth">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Sign In</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  if (isLoading) {
    return (
      <Layout>
        <div className="container py-12">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-48 bg-secondary rounded" />
            <div className="h-64 bg-secondary rounded" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!order) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Order Not Found</h1>
          <p className="text-muted-foreground mb-6">The order you're looking for doesn't exist.</p>
          <Button 
            onClick={() => navigate("/orders")}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            View All Orders
          </Button>
        </div>
      </Layout>
    );
  }

  const status = statusConfig[order.status] || statusConfig.pending;
  const StatusIcon = status.icon;

  // Mock tracking data - in a real app, this would come from a shipping API
  const trackingSteps = [
    { label: "Order Placed", date: order.created_at, completed: true },
    { label: "Processing", date: order.status !== "pending" ? order.created_at : null, completed: ["processing", "shipped", "delivered"].includes(order.status) },
    { label: "Shipped", date: order.status !== "pending" && order.status !== "processing" ? order.updated_at : null, completed: ["shipped", "delivered"].includes(order.status) },
    { label: "Delivered", date: order.status === "delivered" ? order.updated_at : null, completed: order.status === "delivered" }
  ];

  const handlePrint = () => {
    window.print();
    toast.success("Order details sent to printer");
  };

  const handleCancelOrder = async () => {
    if (!confirm("Are you sure you want to cancel this order?")) return;
    
    const { error } = await supabase
      .from("orders")
      .update({ status: "cancelled" })
      .eq("id", orderId);
    
    if (error) {
      toast.error("Failed to cancel order");
    } else {
      toast.success("Order cancelled successfully");
    }
  };

  return (
    <Layout>
      <div className="container py-12 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => navigate("/orders")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="font-display text-2xl font-bold">Order #{order.id.slice(0, 8).toUpperCase()}</h1>
              <p className="text-sm text-muted-foreground">
                Placed on {format(new Date(order.created_at), "MMMM d, yyyy")}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            {order.status === "pending" && (
              <Button variant="outline" size="sm" className="text-destructive" onClick={handleCancelOrder}>
                Cancel Order
              </Button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status Card */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${status.color}`}>
                      <StatusIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Order Status</p>
                      <p className="font-display text-xl font-bold">{status.label}</p>
                    </div>
                  </div>
                  <Badge className={status.color} variant="secondary">
                    {order.status}
                  </Badge>
                </div>

                {/* Tracking Timeline */}
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                  <div className="space-y-6">
                    {trackingSteps.map((step, index) => (
                      <div key={index} className="relative flex items-start gap-4">
                        <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 ${step.completed ? "bg-accent border-accent text-accent-foreground" : "bg-background border-border"}`}>
                          {step.completed ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium ${step.completed ? "text-foreground" : "text-muted-foreground"}`}>
                            {step.label}
                          </p>
                          {step.date && (
                            <p className="text-sm text-muted-foreground">
                              {format(new Date(step.date), "MMM d, h:mm a")}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Order Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.order_items?.map((item: any) => (
                    <div key={item.id} className="flex gap-4 py-4 border-b last:border-0">
                      <Link 
                        to={`/product/${item.products?.slug}`}
                        className="w-20 h-20 rounded-lg overflow-hidden bg-secondary flex-shrink-0"
                      >
                        <img 
                          src={item.products?.images?.[0] || "/placeholder.svg"} 
                          alt={item.products?.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex-1">
                        <Link 
                          to={`/product/${item.products?.slug}`}
                          className="font-medium hover:text-accent transition-colors"
                        >
                          {item.products?.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">
                          Qty: {item.quantity}
                        </p>
                        <p className="font-semibold mt-2">
                          ${Number(item.unit_price).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${Number(order.total).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>Included</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${Number(order.total).toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                {order.shipping_address ? (
                  <div className="text-sm">
                    <p className="font-medium">{order.shipping_address.name}</p>
                    <p className="text-muted-foreground">{order.shipping_address.line1}</p>
                    {order.shipping_address.line2 && (
                      <p className="text-muted-foreground">{order.shipping_address.line2}</p>
                    )}
                    <p className="text-muted-foreground">
                      {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.zip}
                    </p>
                    <p className="text-muted-foreground">{order.shipping_address.country}</p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No shipping address available</p>
                )}
              </CardContent>
            </Card>

            {/* Need Help */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/contact">
                  <Button variant="outline" className="w-full justify-start">
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Contact Support
                  </Button>
                </Link>
                <Link to="/faq">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    View FAQs
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
