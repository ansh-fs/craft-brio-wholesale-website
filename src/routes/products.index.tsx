import { createFileRoute, Link } from "@tanstack/react-router";
import { listProducts } from "@/lib/products.functions";
import { breadcrumbJsonLd, seo, slugify } from "@/lib/site";
import { Breadcrumbs, Section } from "@/components/site/Common";
import { ShowcaseCard } from "@/components/site/Showcase";
import { ALL_SHOWCASE } from "@/lib/showcase";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/products/")({
  loader: () => listProducts({ data: {} }),
  head: ({ loaderData }) => ({
    ...seo({
      title: "Craft Brio Products | Wholesale Home Décor Catalogue",
      description: "Craft Brio wholesale catalogue of metal, wire, wood and glass kitchen essentials and home décor from Moradabad.",
      path: "/products",
      noindex: !loaderData?.products.length,
    }),
    scripts: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { products } = Route.useLoaderData();
  const categories = Array.from(new Set(products.map((p) => p.category))).sort();
  return (
    <Section>
      <Breadcrumbs items={[{ name: "Home", to: "/" }, { name: "Products" }]} />
      <h1 className="mt-4 text-4xl">Products</h1>
      <div className="mt-10 grid gap-10 md:grid-cols-[220px_1fr]">
        <aside aria-label="Categories">
          <h2 className="text-lg">Categories</h2>
          {categories.length ? (
            <ul className="mt-3 space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c}>
                  <Link to="/products/category/$category" params={{ category: slugify(c) }} className="hover:text-brand">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">—</p>
          )}
        </aside>
        <div>
          {products.length ? (
            <ul className="grid grid-cols-2 gap-6 lg:grid-cols-3">
              {products.map((p) => (
                <li key={p.id}><ProductCard p={p} /></li>
              ))}
            </ul>
          ) : (
            <>
              <p className="mb-6 text-muted-foreground">A selection of our pieces. Tap any one to request a bulk quote.</p>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3">
                {ALL_SHOWCASE.map((item) => (
                  <li key={item.name}><ShowcaseCard item={item} /></li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </Section>
  );
}
