import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { getProduct } from "@/lib/products.functions";
import { breadcrumbJsonLd, seo, SITE, slugify } from "@/lib/site";
import { Breadcrumbs, ComingSoon, QuoteCta, Section } from "@/components/site/Common";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => getProduct({ data: { slug: params.slug } }),
  head: ({ params, loaderData }) => {
    const p = loaderData?.product;
    const path = `/products/${params.slug}`;
    if (!p) {
      return seo({
        title: "Craft Brio | Product",
        description: "Craft Brio product details. Catalogue coming soon.",
        path,
        noindex: true,
      });
    }
    const title = (p.seo_title || `Craft Brio ${p.name}`).slice(0, 60);
    const description = (p.seo_description || `Craft Brio ${p.name} — wholesale ${p.category.toLowerCase()} from Moradabad. Request a quote.`).slice(0, 155);
    return {
      ...seo({ title, description, path, type: "product", image: p.images[0] ?? null }),
      scripts: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: p.category, path: `/products/category/${slugify(p.category)}` },
          { name: p.name, path },
        ]),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            category: p.category,
            ...(p.description ? { description: p.description } : {}),
            ...(p.images.length ? { image: p.images } : {}),
            ...(p.material ? { material: p.material } : {}),
            brand: { "@type": "Brand", name: SITE.name },
            url: `${SITE.url}${path}`,
          }),
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [active, setActive] = useState(0);

  if (!p) {
    return (
      <Section>
        <Breadcrumbs items={[{ name: "Home", to: "/" }, { name: "Products", to: "/products" }, { name: "Product" }]} />
        <h1 className="mt-4 text-4xl">Product</h1>
        <div className="mt-10"><ComingSoon /></div>
      </Section>
    );
  }

  const specs = [
    ["Category", p.category],
    ["Material", p.material],
    ["Finish", p.finish],
    ["Size", p.size],
    ["MOQ", p.moq != null ? String(p.moq) : null],
  ].filter((s): s is [string, string] => !!s[1]);

  return (
    <Section>
      <Breadcrumbs
        items={[
          { name: "Home", to: "/" },
          { name: "Products", to: "/products" },
          { name: p.category, to: `/products/category/${slugify(p.category)}` },
          { name: p.name },
        ]}
      />
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-md bg-surface-warm">
            {p.images[active] && (
              <img src={p.images[active]} alt={p.name} width={900} height={900} className="h-full w-full object-cover" />
            )}
          </div>
          {p.images.length > 1 && (
            <ul className="mt-3 grid grid-cols-5 gap-2">
              {p.images.map((src, i) => (
                <li key={src}>
                  <button
                    onClick={() => setActive(i)}
                    aria-label={`Show image ${i + 1} of ${p.name}`}
                    className={`aspect-square w-full overflow-hidden rounded border ${i === active ? "border-brand" : "border-border"}`}
                  >
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h1 className="text-4xl">{p.name}</h1>
          {specs.length > 0 && (
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-3 py-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {p.description && <p className="mt-6 whitespace-pre-line leading-relaxed">{p.description}</p>}
          <div className="mt-8"><QuoteCta product={p.name} /></div>
        </div>
      </div>
    </Section>
  );
}
