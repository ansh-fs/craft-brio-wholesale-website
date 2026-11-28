import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { getProduct } from "@/lib/products.functions";
import { breadcrumbJsonLd, seo, SITE, slugify } from "@/lib/site";
import { Breadcrumbs, ProductContactActions, QuoteCta, Section } from "@/components/site/Common";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => getProduct({ data: { slug: params.slug } }),
  head: ({ params, loaderData }) => {
    const p = loaderData?.product;
    const path = `/products/${params.slug}`;
    const requestedName = params.slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
    if (!p) {
      return seo({
        title: `Craft Brio ${requestedName}`.slice(0, 60),
        description: `Craft Brio ${requestedName.toLowerCase()} is not currently listed. Contact us to ask about this piece.`.slice(0, 155),
        path,
        noindex: true,
      });
    }
    const title = (p.seo_title || `Craft Brio ${p.name}`).slice(0, 60);
    const description = (p.seo_description || `Craft Brio ${p.name} — wholesale ${p.category.toLowerCase()} from Moradabad. Request a quote.`).slice(0, 155);
    return {
      ...seo({ title, description, path, type: "product", image: p.images.find((src) => src.startsWith("https://")) ?? null }),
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
    const requestedName = windowSafeTitle(Route.useParams().slug);
    return (
      <Section>
        <Breadcrumbs items={[{ name: "Home", to: "/" }, { name: "Products", to: "/products" }, { name: requestedName }]} />
        <div className="mx-auto max-w-2xl py-10 text-center">
          <h1 className="mt-4 text-4xl">{requestedName}</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">This item is not currently shown in the catalogue. Contact us to ask about it or browse the available products.</p>
          <div className="mx-auto mt-8 max-w-lg"><ProductContactActions product={requestedName} /></div>
          <Link to="/products" className="mt-6 inline-block text-sm font-medium text-brand underline">Browse available products</Link>
        </div>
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
          <div className="aspect-[4/5] overflow-hidden rounded-md bg-surface-warm">
            {p.images[active] && (
              <img src={p.images[active]} alt={p.name} width={900} height={1200} loading="eager" fetchPriority="high" className="h-full w-full object-contain p-2" />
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
          <div className="mt-8">
            <h2 className="mb-4 text-xl">Enquire about this product</h2>
            <ProductContactActions product={p.name} />
            <div className="mt-5"><QuoteCta product={p.name} /></div>
            <p className="mt-4 text-sm text-muted-foreground">Prefer a call? <a href={`tel:${SITE.phoneE164}`} className="text-brand underline">{SITE.phoneDisplay}</a></p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function windowSafeTitle(slug: string) {
  return slug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
}
