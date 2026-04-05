import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/products/ProductCard";
import { useProducts, useCategories } from "@/hooks/useProducts";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RotateCcw, Star, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function Index() {
  const { data: featuredProducts, isLoading: featuredLoading } = useProducts({ featured: true });
  const { data: allProducts, isLoading: productsLoading } = useProducts();
  const { data: categories } = useCategories();

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="relative bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="container relative py-20 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm mb-6">
              New Collection 2024
            </span>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 leading-tight">
              Premium products for everyday life
            </h1>
            <p className="text-lg text-neutral-300 mb-8 leading-relaxed max-w-lg">
              Discover quality products across electronics, fashion, home, and sports. 
              Free shipping on orders over $50.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/search">
                <Button size="lg" className="bg-white text-black hover:bg-neutral-200 h-12 px-8">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/categories">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 h-12 px-8">
                  Browse Categories
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white border-b">
        <div className="container py-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-sm">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4" />
              <span>Free Shipping $50+</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              <span>30-Day Returns</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Secure Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              <span>Premium Quality</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="container py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Large Featured */}
          <Link to="/search?featured=true" className="group relative aspect-[4/3] md:aspect-auto md:row-span-2 overflow-hidden rounded-2xl bg-neutral-100">
            <img 
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80" 
              alt="Electronics"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="text-white/70 text-sm">New Arrivals</span>
              <h3 className="text-white text-2xl md:text-3xl font-semibold mt-1">Electronics</h3>
              <p className="text-white/80 mt-2 mb-4">Latest gadgets and tech accessories</p>
              <span className="inline-flex items-center text-white font-medium">
                Shop Now <ChevronRight className="ml-1 h-4 w-4" />
              </span>
            </div>
          </Link>
          
          {/* Smaller Cards */}
          <Link to="/search?category=cat-2" className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-neutral-100">
            <img 
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80" 
              alt="Fashion"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-white text-xl font-semibold">Fashion</h3>
              <span className="inline-flex items-center text-white/80 text-sm mt-1">
                Shop Collection <ChevronRight className="ml-1 h-4 w-4" />
              </span>
            </div>
          </Link>
          
          <Link to="/search?category=cat-3" className="group relative aspect-[16/9] overflow-hidden rounded-2xl bg-neutral-100">
            <img 
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80" 
              alt="Home"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-white text-xl font-semibold">Home & Living</h3>
              <span className="inline-flex items-center text-white/80 text-sm mt-1">
                Shop Collection <ChevronRight className="ml-1 h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="bg-neutral-50 py-12 md:py-16">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-semibold">Featured Products</h2>
                <p className="text-neutral-500 mt-1">Handpicked favorites just for you</p>
              </div>
              <Link to="/search" className="hidden md:flex items-center text-sm font-medium hover:underline">
                View all <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.slice(0, 4).map((p: any) => (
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
            <div className="mt-8 text-center md:hidden">
              <Link to="/search">
                <Button variant="outline">View all products</Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Popular Categories */}
      {categories && categories.length > 0 && (
        <section className="container py-12 md:py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold">Shop by Category</h2>
            <Link to="/categories" className="text-sm font-medium hover:underline">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.slice(0, 4).map((cat) => (
              <Link
                key={cat.id}
                to={`/search?category=${cat.id}`}
                className="group relative aspect-square overflow-hidden rounded-xl bg-neutral-100"
              >
                {cat.image_url && (
                  <img 
                    src={cat.image_url} 
                    alt={cat.name} 
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" 
                  />
                )}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                <div className="absolute inset-0 flex items-end p-4">
                  <span className="text-white font-medium text-lg">{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* All Products */}
      <section className="container py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-semibold">All Products</h2>
            <p className="text-neutral-500 mt-1">Explore our complete collection</p>
          </div>
        </div>
        
        {productsLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i}>
                <Skeleton className="aspect-[3/4] rounded-lg mb-3" />
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            ))}
          </div>
        ) : allProducts && allProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {allProducts.slice(0, 8).map((p: any) => (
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
          <div className="text-center py-16 text-neutral-500">
            <p>No products available.</p>
          </div>
        )}
        
        {allProducts && allProducts.length > 8 && (
          <div className="text-center mt-10">
            <Link to="/search">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </Link>
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="bg-neutral-900 text-white py-16">
        <div className="container max-w-2xl text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">Stay in the loop</h2>
          <p className="text-neutral-400 mb-6">
            Subscribe to get special offers, free giveaways, and first access to new products.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40"
            />
            <Button className="bg-white text-black hover:bg-neutral-200 px-6">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
