// Business facts supplied by the owner. Leave optional facts as null until provided —
// sections that depend on them stay hidden automatically.
export const SITE = {
  name: "Craft Brio",
  legalName: "KB Handicraft",
  tagline: "A Trendy Handicrafts",
  url: "https://craft-brio.com",
  phoneDisplay: "+91 70178 89947",
  phoneE164: "+917017889947",
  email: "crftbrio@gmail.com",
  whatsappUrl: "https://wa.me/917017889947",
  address: {
    street: "Linepar, Surya Nagar, near Prathama Bank",
    locality: "Moradabad",
    region: "Uttar Pradesh",
    postalCode: "244001",
    country: "IN",
  },
  addressLine:
    "Linepar, Surya Nagar, near Prathama Bank, Moradabad, Uttar Pradesh 244001",
  social: {
    instagram: "https://www.instagram.com/craft_brio",
    facebook: "https://www.facebook.com/Craftbrio",
    amazon: null as string | null,
  },
  materials: ["Metal", "Wire", "Wood", "Glass"],
  finishes: ["Gold", "Rose gold", "Silver", "Black"],
  // Not yet provided — keep null to hide dependent sections.
  gstin: null as string | null,
  googleReviewUrl: null as string | null,
  aboutStory: null as string | null,
  exportDestinations: null as string[] | null,
  packagingInfo: null as string | null,
  moq: null as string | null,
  leadTime: null as string | null,
};

export const sameAs = [SITE.social.instagram, SITE.social.facebook, SITE.social.amazon].filter(
  (u): u is string => !!u,
);

export function productEnquiryLinks(product: string) {
  const message = `Hello Craft Brio, I would like to enquire about ${product} for a bulk order. Please share wholesale pricing and details.`;
  return {
    whatsapp: `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`,
    email: `mailto:${SITE.email}?subject=${encodeURIComponent(`Wholesale enquiry: ${product}`)}&body=${encodeURIComponent(message)}`,
  };
}

type SeoInput = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: string;
  image?: string | null;
};

export function seo({ title, description, path, noindex, type = "website", image }: SeoInput) {
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: path },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
  if (image) {
    meta.push({ property: "og:image", content: image }, { name: "twitter:image", content: image });
  }
  if (noindex) meta.push({ name: "robots", content: "noindex, follow" });
  return { meta, links: [{ rel: "canonical", href: path }] };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: `${SITE.url}${it.path}`,
      })),
    }),
  };
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
