import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, PackageOpen } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function Breadcrumbs({ items }: { items: Array<{ name: string; to?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="site-breadcrumb text-xs text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
            {it.to ? (
              <a href={it.to} className="hover:text-foreground">{it.name}</a>
            ) : (
              <span aria-current="page" className="text-foreground">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ComingSoon({ label = "Catalogue coming soon" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center border-y border-border px-6 py-16 text-center">
      <PackageOpen className="h-8 w-8 text-gold" aria-hidden />
      <p className="mt-3 font-serif text-xl">{label}</p>
    </div>
  );
}

export function Section({
  children,
  warm,
  className = "",
  id,
  labelledBy,
}: {
  children: ReactNode;
  warm?: boolean;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${warm ? "bg-surface-warm" : "bg-background"} ${className}`}>
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-12">{children}</div>
    </section>
  );
}

export function QuoteCta({ product }: { product?: string }) {
  return (
    <Button asChild variant="quote" size="lg" className="h-12 px-6">
      <Link to="/contact" hash="enquiry" search={product ? { product } : {}}>
        Request a Quote <ArrowRight aria-hidden />
      </Link>
    </Button>
  );
}
