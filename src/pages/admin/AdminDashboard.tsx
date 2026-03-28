import { useAuth } from "@/contexts/AuthContext";
import { Navigate, Link, Outlet } from "react-router-dom";
import { Package, ShoppingCart, Tag, LayoutDashboard } from "lucide-react";

export default function AdminDashboard() {
  const { isAdmin, loading } = useAuth();

  if (loading) return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  if (!isAdmin) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-secondary/30 p-6 hidden md:block">
        <Link to="/" className="font-display text-xl font-bold mb-8 block">LUXE</Link>
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Admin</p>
        <nav className="space-y-1">
          <Link to="/admin" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-secondary transition-colors">
            <LayoutDashboard className="h-4 w-4" /> Overview
          </Link>
          <Link to="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-secondary transition-colors">
            <Package className="h-4 w-4" /> Products
          </Link>
          <Link to="/admin/categories" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-secondary transition-colors">
            <Tag className="h-4 w-4" /> Categories
          </Link>
          <Link to="/admin/orders" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-secondary transition-colors">
            <ShoppingCart className="h-4 w-4" /> Orders
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
