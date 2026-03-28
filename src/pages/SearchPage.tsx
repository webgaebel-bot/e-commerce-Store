import { useState } from "react";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/products/ProductCard";
import { useProducts, useCategories } from "@/hooks/useProducts";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function SearchPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>();
  const { data: products, isLoading } = useProducts({ search, categoryId: categoryFilter });
  const { data: categories } = useCategories();

  return (
    <Layout>
      <div className="container py-12">
        <h1 className="font-display text-3xl font-bold mb-8">Shop</h1>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            className="border rounded-md px-3 py-2 text-sm bg-background"
            value={categoryFilter || ""}
            onChange={(e) => setCategoryFilter(e.target.value || undefined)}
          >
            <option value="">All Categories</option>
            {categories?.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((p: any) => (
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
          <p className="text-center text-muted-foreground py-16">No products found.</p>
        )}
      </div>
    </Layout>
  );
}
