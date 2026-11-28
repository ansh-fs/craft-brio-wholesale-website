import { createFileRoute } from "@tanstack/react-router";
import { listProducts } from "@/lib/products.functions";
import { breadcrumbJsonLd, seo, slugify } from "@/lib/site";
import { ComingSoon, Section } from "@/components/site/Common";
import { ProductCard } from "@/components/site/ProductCard";
import { PageIntro } from "@/components/site/PageIntro";
import { SHOWCASE } from "@/lib/showcase";

export const Route = createFileRoute("/products/category/$category")({
  loader: async ({ params }) => {
    const { products } = await listProducts({ data: {} });
    const items = products.filter((p) => slugify(p.category) === params.category);
    return { items, categoryName: items[0]?.category ?? null };
  },
  head: ({ params, loaderData }) => {
    const name = loaderData?.categoryName ?? params.category.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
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
  const image = items[0]?.images[0] ?? SHOWCASE.organizer.img;
  return (
    <>
      <PageIntro
        title={name}
        eyebrow="Craft Brio collection"
        description={`Browse ${name.toLowerCase()} and contact us about wholesale pricing for any listed piece.`}
        image={image}
        imageAlt={`${name} collection`}
        items={[{ name: "Home", to: "/" }, { name: "Products", to: "/products" }, { name }]} 
      />
      <Section>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl md:text-4xl">{name} products</h2>
          <p className="max-w-lg text-sm text-muted-foreground">Ask about a specific piece directly by WhatsApp or email.</p>
        </div>
        {items.length ? (
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {items.map((p) => (
              <li key={p.id}><ProductCard p={p} /></li>
            ))}
          </ul>
        ) : (
          <ComingSoon />
        )}
      </Section>
    </>
  );
}
