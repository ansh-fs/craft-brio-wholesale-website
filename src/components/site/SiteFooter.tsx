import { Link } from "@tanstack/react-router";
import {
  Phone,
  MapPin,
  MessageCircle,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  Youtube,
  ArrowUpRight,
} from "lucide-react";
import { SITE } from "@/lib/site";

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: SITE.social.instagram },
  { name: "Facebook", icon: Facebook, href: SITE.social.facebook },
  { name: "LinkedIn", icon: Linkedin, href: null as string | null },
  { name: "Twitter", icon: Twitter, href: null as string | null },
  { name: "YouTube", icon: Youtube, href: null as string | null },
];

const exploreLinks = [
  { label: "Products", to: "/products" },
  { label: "Bulk & Export", to: "/bulk-export" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-brand text-brand-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl">Craft Brio</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-brand-foreground/60">
              {SITE.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-foreground/80">
              Wholesale metal, wire, wood and glass kitchen essentials and home
              décor, handcrafted in Moradabad for retailers, importers and
              hospitality buyers worldwide.
            </p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map(({ name, icon: Icon, href }) =>
                href ? (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Craft Brio on ${name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-foreground/25 text-brand-foreground/80 transition-colors hover:border-gold hover:bg-gold hover:text-gold-foreground"
                  >
                    <Icon size={16} />
                  </a>
                ) : (
                  <span
                    key={name}
                    aria-label={`${name} — link coming soon`}
                    title={`${name} — coming soon`}
                    className="flex h-9 w-9 cursor-default items-center justify-center rounded-full border border-brand-foreground/15 text-brand-foreground/40"
                  >
                    <Icon size={16} />
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-foreground/60">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {exploreLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-flex items-center gap-1 text-brand-foreground/85 transition-colors hover:text-gold"
                  >
                    {l.label}
                    <ArrowUpRight size={12} className="opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Materials */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-foreground/60">
              We Work In
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-foreground/85">
              {SITE.materials.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-brand-foreground/60">
              Finishes: {SITE.finishes.join(" · ")}
            </p>
          </div>

          {/* Contact */}
          <address
            className="not-italic text-sm"
            itemScope
            itemType="https://schema.org/LocalBusiness"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-foreground/60">
              Get in Touch
            </p>
            <p className="mt-4 font-semibold" itemProp="name">
              Craft Brio
            </p>
            <p
              className="mt-2 flex items-start gap-2 leading-relaxed text-brand-foreground/85"
              itemProp="address"
            >
              <MapPin size={15} className="mt-0.5 shrink-0 text-gold" />
              {SITE.addressLine}
            </p>
            <p className="mt-3">
              <a
                href={`tel:${SITE.phoneE164}`}
                className="flex items-center gap-2 text-brand-foreground/85 transition-colors hover:text-gold"
                itemProp="telephone"
              >
                <Phone size={15} className="shrink-0 text-gold" />
                {SITE.phoneDisplay}
              </a>
            </p>
            <p className="mt-3">
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 text-brand-foreground/85 transition-colors hover:text-gold"
                itemProp="email"
              >
                <Mail size={15} className="shrink-0 text-gold" />
                {SITE.email}
              </a>
            </p>
            <p className="mt-3">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-gold-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle size={14} />
                Chat on WhatsApp
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-brand-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-brand-foreground/70 sm:flex-row sm:items-center sm:px-6">
          <p>
            Craft Brio is a brand of KB Handicraft
            {SITE.gstin ? `, GSTIN ${SITE.gstin}` : ""}.
          </p>
          <p>
            © {new Date().getFullYear()} Craft Brio · Moradabad, Uttar Pradesh,
            India
          </p>
        </div>
      </div>
    </footer>
  );
}
