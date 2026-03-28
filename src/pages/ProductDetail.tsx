import { useParams } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useProduct } from "@/hooks/useProducts";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading } = useProduct(slug || "");
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);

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

  return (
    <Layout>
      <div className="container py-12 grid md:grid-cols-2 gap-12">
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
          <div className="flex items-center gap-4 mb-8">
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

          <Button
            size="lg"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => addToCart(product.id, selectedVariant || undefined, quantity)}
          >
            <ShoppingBag className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>

          {product.inventory_count !== null && product.inventory_count <= 5 && product.inventory_count > 0 && (
            <p className="text-sm text-accent mt-4">Only {product.inventory_count} left in stock</p>
          )}
        </div>
      </div>
    </Layout>
  );
}
