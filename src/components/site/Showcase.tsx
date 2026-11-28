import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ShowcaseItem } from "@/lib/showcase";
import { ProductContactActions } from "@/components/site/Common";

export function ShowcaseCard({ item, tall }: { item: ShowcaseItem; tall?: boolean }) {
  return (
    <div className="group">
      <Link
        to="/contact"
        hash="enquiry"
        search={{ product: item.name }}
        className="block"
        aria-label={`Request a bulk quote for ${item.name}`}
      >
        <div className={`relative overflow-hidden rounded-md bg-surface-warm ${tall ? "aspect-[4/5]" : "aspect-square"}`}>
          <img
            src={item.img}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1 rounded-full bg-gold px-3 py-1.5 text-xs font-medium text-gold-foreground opacity-0 shadow-md transition-all group-hover:translate-y-0 group-hover:opacity-100">
            Quote form <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
        <h3 className="mt-3 font-serif text-lg leading-snug">{item.name}</h3>
        <p className="text-sm text-muted-foreground">{item.material}</p>
      </Link>
      <div className="mt-3"><ProductContactActions product={item.name} compact /></div>
    </div>
  );
}
