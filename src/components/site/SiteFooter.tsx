import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-brand text-brand-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">Craft Brio</p>
          <p className="mt-3 text-sm text-brand-foreground/80">
            Wholesale metal, wire, wood and glass kitchen essentials and home décor from Moradabad.
          </p>
        </div>
        <address className="not-italic text-sm leading-relaxed" itemScope itemType="https://schema.org/LocalBusiness">
          <p className="mb-2 font-semibold" itemProp="name">Craft Brio</p>
          <p itemProp="address">{SITE.addressLine}</p>
          <p className="mt-2">
            <a href={`tel:${SITE.phoneE164}`} className="hover:underline" itemProp="telephone">
              {SITE.phoneDisplay}
            </a>
          </p>
        </address>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          <Link to="/products" className="hover:underline">Products</Link>
          <Link to="/bulk-export" className="hover:underline">Bulk & Export</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
          <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
          <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
          {SITE.social.amazon && (
            <a href={SITE.social.amazon} target="_blank" rel="noopener noreferrer" className="hover:underline">Amazon.in</a>
          )}
        </nav>
      </div>
      <div className="border-t border-brand-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-brand-foreground/75 sm:px-6">
          Craft Brio is a brand of KB Handicraft{SITE.gstin ? `, GSTIN ${SITE.gstin}` : ""}.
        </p>
      </div>
    </footer>
  );
}
