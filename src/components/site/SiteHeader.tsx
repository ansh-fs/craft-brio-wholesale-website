import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/craft-brio-logo.jpg.asset.json";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/products", label: "Products" },
  { to: "/bulk-export", label: "Bulk & Export" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-brand text-brand-foreground shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="Craft Brio home">
          <img src={logo.url} alt="Craft Brio logo" width={44} height={44} className="h-11 w-11 rounded-full" />
          <span className="font-serif text-xl font-semibold">Craft Brio</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm text-brand-foreground/85 transition-colors hover:text-brand-foreground"
              activeProps={{ className: "text-brand-foreground font-medium underline underline-offset-8 decoration-gold" }}
            >
              {n.label}
            </Link>
          ))}
          <Button asChild variant="quote" size="sm">
            <Link to="/contact" hash="enquiry">Request a Quote</Link>
          </Button>
        </nav>
        <button
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-brand-foreground/15 px-4 pb-4 md:hidden">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-3 text-brand-foreground/90">
              {n.label}
            </Link>
          ))}
          <Button asChild variant="quote" className="mt-2 w-full">
            <Link to="/contact" hash="enquiry" onClick={() => setOpen(false)}>Request a Quote</Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
