import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-xl font-bold mb-4">LUXE</h3>
            <p className="text-sm text-muted-foreground">
              Curated collections for the modern lifestyle.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <Link to="/" className="block hover:text-foreground transition-colors">Shop</Link>
              <Link to="/categories" className="block hover:text-foreground transition-colors">Categories</Link>
              <Link to="/cart" className="block hover:text-foreground transition-colors">Cart</Link>
            </div>
          </div>
          <div>
            <h4 className="font-medium mb-4">Account</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <Link to="/auth" className="block hover:text-foreground transition-colors">Sign In</Link>
              <Link to="/orders" className="block hover:text-foreground transition-colors">Order History</Link>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} LUXE. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
