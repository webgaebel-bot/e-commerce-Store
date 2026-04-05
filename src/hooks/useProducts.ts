import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { dummyProducts, dummyCategories, getFeaturedProducts } from "@/data/dummyData";

export function useProducts(options?: { categoryId?: string; featured?: boolean; search?: string }) {
  return useQuery({
    queryKey: ["products", options],
    queryFn: async () => {
      let query = supabase
        .from("products")
        .select("*, categories(name, slug)")
        .eq("active", true)
        .order("created_at", { ascending: false });

      if (options?.categoryId) query = query.eq("category_id", options.categoryId);
      if (options?.featured) query = query.eq("featured", true);
      if (options?.search) query = query.ilike("name", `%${options.search}%`);

      const { data, error } = await query;
      
      // Return dummy data if no products in database
      if (error || !data || data.length === 0) {
        let products = dummyProducts;
        if (options?.categoryId) {
          products = products.filter(p => p.category_id === options.categoryId);
        }
        if (options?.featured) {
          products = products.filter(p => p.featured);
        }
        if (options?.search) {
          products = products.filter(p => 
            p.name.toLowerCase().includes(options.search!.toLowerCase())
          );
        }
        return products;
      }
      
      return data;
    },
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*, categories(name, slug), product_variants(*)")
        .eq("slug", slug)
        .single();
      
      if (error || !data) {
        // Return dummy product if not found
        const dummyProduct = dummyProducts.find(p => p.slug === slug);
        if (dummyProduct) {
          return { ...dummyProduct, product_variants: [] };
        }
        return null;
      }
      
      return data;
    },
    enabled: !!slug,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("*").order("name");
      
      // Return dummy categories if none in database
      if (error || !data || data.length === 0) {
        return dummyCategories;
      }
      
      return data;
    },
  });
}
