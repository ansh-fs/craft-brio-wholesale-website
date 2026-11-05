import { createFileRoute } from "@tanstack/react-router";
import { listProducts } from "@/lib/products.functions";
import { breadcrumbJsonLd, seo, slugify } from "@/lib/site";
import { Breadcrumbs, ComingSoon, Section } from "@/components/site/Common";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/products/category/$category")({
  loader: async ({ params }) => {
    const { products } = await listProducts({ data: {} });
    const items = products.filter((p) => slugify(p.category) === params.category);
    return { items, categoryName: items[0]?.category ?? null };
  },
  head: ({ params, loaderData }) => {
    const name = loaderData?.categoryName ?? "Category";
    const path = `/products/category/${params.category}`;
    return {
      ...seo({
        title: `Craft Brio ${name} | Wholesale from Moradabad`.slice(0, 60),
        description: `Craft Brio ${name.toLowerCase()} for wholesale and export buyers. Request a quote from KB Handicraft, Moradabad.`.slice(0, 155),
        path,
        noindex: !loaderData?.items.length,
      }),
      scripts: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name, path },
        ]),
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { items, categoryName } = Route.useLoaderData();
  const name = categoryName ?? "Category";
  return (
    <Section>
      <Breadcrumbs items={[{ name: "Home", to: "/" }, { name: "Products", to: "/products" }, { name }]} />
      <h1 className="mt-4 text-4xl">{name}</h1>
      <div className="mt-10">
        {items.length ? (
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {items.map((p) => (
              <li key={p.id}><ProductCard p={p} /></li>
            ))}
          </ul>
        ) : (
          <ComingSoon />
        )}
      </div>
    </Section>
  );
}
