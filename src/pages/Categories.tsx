import Layout from "@/components/layout/Layout";
import { useCategories } from "@/hooks/useProducts";
import { Link } from "react-router-dom";

export default function Categories() {
  const { data: categories, isLoading } = useCategories();

  return (
    <Layout>
      <div className="container py-12">
        <h1 className="font-display text-3xl font-bold mb-8">Categories</h1>

        {isLoading ? (
          <p className="text-muted-foreground">Loading...</p>
        ) : categories && categories.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/search?category=${cat.id}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary"
              >
                {cat.image_url && (
                  <img src={cat.image_url} alt={cat.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                )}
                <div className="absolute inset-0 bg-foreground/30 flex flex-col items-center justify-center text-center p-4">
                  <h2 className="font-display text-2xl font-bold text-primary-foreground">{cat.name}</h2>
                  {cat.description && (
                    <p className="text-primary-foreground/80 text-sm mt-2 max-w-xs">{cat.description}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-16">No categories yet.</p>
        )}
      </div>
    </Layout>
  );
}
