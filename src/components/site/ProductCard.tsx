import { Link } from "@tanstack/react-router";
import type { PublicProduct } from "@/lib/products.functions";
import { ProductContactActions } from "@/components/site/Common";

export function ProductCard({ p }: { p: PublicProduct }) {
  return (
    <div className="group">
      <Link to="/products/$slug" params={{ slug: p.slug }} className="block">
        <div className="aspect-square overflow-hidden rounded-md bg-surface-warm">
          {p.images[0] && (
            <img
              src={p.images[0]}
              alt={p.name}
              loading="lazy"
              decoding="async"
              width={600}
              height={600}
              className="h-full w-full object-cover transition-transform group-hover:scale-[1.02]"
            />
          )}
        </div>
        <h3 className="mt-3 font-serif text-lg">{p.name}</h3>
        <p className="text-sm text-muted-foreground">{p.category}</p>
      </Link>
      <div className="mt-3"><ProductContactActions product={p.name} compact /></div>
    </div>
  );
}
