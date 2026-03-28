import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/products/ProductCard";
import { useProducts, useCategories } from "@/hooks/useProducts";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Index() {
  const { data: featuredProducts, isLoading: featuredLoading } = useProducts({ featured: true });
  const { data: allProducts, isLoading: productsLoading } = useProducts();
  const { data: categories } = useCategories();

  return (
    <Layout>
      {/* Hero */}
      <section className="relative bg-secondary overflow-hidden">
        <div className="container py-20 md:py-32">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Curated for the
              <span className="text-accent"> modern</span> lifestyle
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg">
              Discover thoughtfully crafted products that blend form and function.
            </p>
            <div className="mt-8 flex gap-4">
              <Link to="/search">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories && categories.length > 0 && (
        <section className="container py-16">
          <h2 className="font-display text-2xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/categories?id=${cat.id}`}
                className="group relative aspect-square overflow-hidden rounded-lg bg-secondary"
              >
                {cat.image_url && (
                  <img src={cat.image_url} alt={cat.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-foreground/30 flex items-end p-4">
                  <span className="text-primary-foreground font-display text-lg font-bold">{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="container py-16">
          <h2 className="font-display text-2xl font-bold mb-8">Featured</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((p: any) => (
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
        </section>
      )}

      {/* All Products */}
      <section className="container py-16">
        <h2 className="font-display text-2xl font-bold mb-8">All Products</h2>
        {productsLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i}>
                <Skeleton className="aspect-[3/4] rounded-lg mb-3" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            ))}
          </div>
        ) : allProducts && allProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {allProducts.map((p: any) => (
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
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg">No products yet.</p>
            <p className="text-sm mt-2">Admin can add products from the dashboard.</p>
          </div>
        )}
      </section>
    </Layout>
  );
}
