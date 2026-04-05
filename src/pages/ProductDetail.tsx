import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useProduct, useProducts } from "@/hooks/useProducts";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";
import { 
  Minus, 
  Plus, 
  ShoppingBag, 
  Heart, 
  Share2, 
  Truck, 
  Shield, 
  RefreshCw, 
  Star,
  ChevronRight
} from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { toast } from "sonner";

// Mock reviews data
const mockReviews = [
  {
    id: "1",
    user: { name: "Sarah Johnson", initials: "SJ" },
    rating: 5,
    date: "2024-03-15",
    title: "Absolutely love it!",
    content: "This product exceeded my expectations. The quality is amazing and it looks even better in person. Highly recommend!",
    helpful: 12
  },
  {
    id: "2",
    user: { name: "Michael Chen", initials: "MC" },
    rating: 4,
    date: "2024-03-10",
    title: "Great quality, minor shipping delay",
    content: "The product itself is fantastic - well made and exactly as described. Took a bit longer to arrive than expected, but worth the wait.",
    helpful: 8
  },
  {
    id: "3",
    user: { name: "Emily Rodriguez", initials: "ER" },
    rating: 5,
    date: "2024-02-28",
    title: "Perfect addition to my home",
    content: "I've been looking for something like this for months. So happy I found it! The craftsmanship is top-notch.",
    helpful: 15
  }
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading } = useProduct(slug || "");
  const { data: allProducts } = useProducts();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (isLoading) {
    return (
      <Layout>
        <div className="container py-12 grid md:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-display text-2xl">Product not found</h1>
        </div>
      </Layout>
    );
  }

  const images = product.images?.length ? product.images : ["/placeholder.svg"];
  const variants = product.product_variants || [];
  const variantGroups = variants.reduce((acc: Record<string, any[]>, v: any) => {
    if (!acc[v.name]) acc[v.name] = [];
    acc[v.name].push(v);
    return acc;
  }, {});

  // Get related products
  const relatedProducts = allProducts
    ?.filter((p: any) => p.category_id === product.category_id && p.id !== product.id)
    ?.slice(0, 4) || [];

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  const avgRating = mockReviews.reduce((acc, r) => acc + r.rating, 0) / mockReviews.length;
  const totalReviews = mockReviews.length;

  return (
    <Layout>
      <div className="container py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/search" className="hover:text-foreground">Shop</Link>
          <ChevronRight className="h-4 w-4" />
          {product.categories && (
            <>
              <Link to={`/search?category=${product.category_id}`} className="hover:text-foreground">
                {(product.categories as any).name}
              </Link>
              <ChevronRight className="h-4 w-4" />
            </>
          )}
          <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="aspect-square overflow-hidden rounded-lg bg-secondary mb-4">
              <img src={images[selectedImage]} alt={product.name} className="h-full w-full object-cover" />
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${i === selectedImage ? "border-accent" : "border-transparent"}`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            {product.categories && (
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                {(product.categories as any).name}
              </p>
            )}
            
            {/* Reviews Summary */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <StarRating rating={avgRating} />
                <span className="text-sm font-medium ml-1">{avgRating.toFixed(1)}</span>
              </div>
              <span className="text-sm text-muted-foreground">({totalReviews} reviews)</span>
            </div>

            <h1 className="font-display text-3xl font-bold mb-4">{product.name}</h1>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold">${Number(product.price).toFixed(2)}</span>
              {product.compare_at_price && (
                <span className="text-lg text-muted-foreground line-through">
                  ${Number(product.compare_at_price).toFixed(2)}
                </span>
              )}
            </div>

            {product.description && (
              <p className="text-muted-foreground mb-8 leading-relaxed">{product.description}</p>
            )}

            {/* Variants */}
            {Object.entries(variantGroups).map(([name, values]) => (
              <div key={name} className="mb-6">
                <p className="text-sm font-medium mb-2">{name}</p>
                <div className="flex gap-2 flex-wrap">
                  {(values as any[]).map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v.id)}
                      className={`px-4 py-2 rounded-md border text-sm transition-colors ${selectedVariant === v.id ? "border-accent bg-accent/10" : "border-border hover:border-foreground/30"}`}
                    >
                      {v.value}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="text-sm font-medium">Quantity</p>
              <div className="flex items-center border rounded-md">
                <button className="p-2 hover:bg-secondary transition-colors" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 text-sm font-medium">{quantity}</span>
                <button className="p-2 hover:bg-secondary transition-colors" onClick={() => setQuantity(quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-8">
              <Button
                size="lg"
                className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => addToCart(product.id, selectedVariant || undefined, quantity)}
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleWishlist}
                className={isWishlisted ? "text-red-500" : ""}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleShare}
              >
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {product.inventory_count !== null && product.inventory_count <= 5 && product.inventory_count > 0 && (
              <p className="text-sm text-accent mb-4">Only {product.inventory_count} left in stock</p>
            )}

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              <div className="flex flex-col items-center">
                <Truck className="h-5 w-5 text-muted-foreground mb-2" />
                <span className="text-muted-foreground">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center">
                <Shield className="h-5 w-5 text-muted-foreground mb-2" />
                <span className="text-muted-foreground">Secure Payment</span>
              </div>
              <div className="flex flex-col items-center">
                <RefreshCw className="h-5 w-5 text-muted-foreground mb-2" />
                <span className="text-muted-foreground">30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold">Customer Reviews</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <StarRating rating={avgRating} />
                <span className="font-bold">{avgRating.toFixed(1)}</span>
                <span className="text-muted-foreground">out of 5</span>
              </div>
              <span className="text-muted-foreground">({totalReviews} reviews)</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {mockReviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-secondary text-sm">
                          {review.user.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{review.user.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(review.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                  <h4 className="font-medium mb-2">{review.title}</h4>
                  <p className="text-sm text-muted-foreground mb-4">{review.content}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{review.helpful} people found this helpful</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-2xl font-bold">You May Also Like</h2>
              <Link to="/search" className="text-accent hover:underline text-sm">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p: any) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  price={Number(p.price)}
                  compareAtPrice={p.compare_at_price ? Number(p.compare_at_price) : null}
                  images={p.images}
                  slug={p.slug}
                  category={p.categories?.name}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
