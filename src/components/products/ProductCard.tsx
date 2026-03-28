import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number | null;
  images: string[];
  slug: string;
  category?: string;
}

export default function ProductCard({ name, price, compareAtPrice, images, slug, category }: ProductCardProps) {
  const imageUrl = images?.[0] || "/placeholder.svg";
  const hasDiscount = compareAtPrice && compareAtPrice > price;

  return (
    <Link to={`/product/${slug}`} className="group block animate-fade-in">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary mb-3">
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded">
            SALE
          </span>
        )}
      </div>
      {category && (
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{category}</p>
      )}
      <h3 className="text-sm font-medium group-hover:text-accent transition-colors">{name}</h3>
      <div className="flex items-center gap-2 mt-1">
        <span className="text-sm font-semibold">${price.toFixed(2)}</span>
        {hasDiscount && (
          <span className="text-xs text-muted-foreground line-through">${compareAtPrice.toFixed(2)}</span>
        )}
      </div>
    </Link>
  );
}
