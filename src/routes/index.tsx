import { createFileRoute, Link } from "@tanstack/react-router";
import { listProducts } from "@/lib/products.functions";
import { SITE, sameAs, seo, slugify } from "@/lib/site";
import { ComingSoon, QuoteCta, Section } from "@/components/site/Common";
import { ProductCard } from "@/components/site/ProductCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";

const TITLE = "Craft Brio | Metal & Wire Home Décor Wholesale, Moradabad";
const DESC =
  "Craft Brio, a brand of KB Handicraft, supplies metal, wire, wood and glass kitchen essentials and home décor wholesale from Moradabad.";

export const Route = createFileRoute("/")({
  loader: () => listProducts({ data: {} }),
  head: () => ({
    ...seo({ title: TITLE, description: DESC, path: "/" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE.name,
            legalName: SITE.legalName,
            url: SITE.url,
            telephone: SITE.phoneE164,
            sameAs,
          },
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: SITE.name,
            legalName: SITE.legalName,
            url: SITE.url,
            telephone: SITE.phoneE164,
            address: {
              "@type": "PostalAddress",
              streetAddress: SITE.address.street,
              addressLocality: SITE.address.locality,
              addressRegion: SITE.address.region,
              postalCode: SITE.address.postalCode,
              addressCountry: SITE.address.country,
            },
            sameAs,
          },
        ]),
      },
    ],
  }),
  component: Home,
});

const STEPS = [
  { t: "Enquiry", d: "Share the products, finishes and quantities you need." },
  { t: "Sample & quote", d: "We confirm specifications, samples and pricing." },
  { t: "Production", d: "Your order is made to the agreed specification." },
  { t: "Shipping", d: "Packed and dispatched to your chosen destination." },
];

function Home() {
  const { products } = Route.useLoaderData();
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const featured = products.filter((p) => p.is_featured).slice(0, 8);

  return (
    <>
      <section className="bg-background">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-brand">Wholesale · Trade · Export</p>
            <h1 className="mt-4 text-4xl leading-tight md:text-5xl">
              Metal & wire home décor and kitchen essentials, made in Moradabad
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Craft Brio, a brand of KB Handicraft, supplies {SITE.materials.join(", ").toLowerCase()} products in{" "}
              {SITE.finishes.join(", ").toLowerCase()} finishes to wholesale, retail and export buyers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteCta />
              <Link to="/bulk-export" className="inline-flex h-10 items-center rounded-md border border-input px-6 text-sm font-medium hover:bg-accent">
                How bulk ordering works
              </Link>
            </div>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center rounded-md bg-surface-warm" aria-hidden>
            <span className="font-serif text-3xl text-brand/40">Craft Brio</span>
          </div>
        </div>
      </section>

      <Section warm labelledBy="cats">
        <h2 id="cats" className="text-3xl">Product categories</h2>
        <div className="mt-8">
          {categories.length ? (
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {categories.map((c) => (
                <li key={c}>
                  <Link
                    to="/products/category/$category"
                    params={{ category: slugify(c) }}
                    className="block rounded-md border border-border bg-background p-6 font-serif text-lg hover:border-brand"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <ComingSoon />
          )}
        </div>
      </Section>

      <Section labelledBy="featured">
        <h2 id="featured" className="text-3xl">Featured products</h2>
        <div className="mt-8">
          {featured.length ? (
            <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {featured.map((p) => (
                <li key={p.id}><ProductCard p={p} /></li>
              ))}
            </ul>
          ) : (
            <ComingSoon />
          )}
        </div>
      </Section>

      <Section warm labelledBy="what">
        <h2 id="what" className="text-3xl">What we work with</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl">Materials</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SITE.materials.map((m) => (
                <li key={m} className="rounded-full border border-border bg-background px-4 py-1.5 text-sm">{m}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl">Finishes</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SITE.finishes.map((m) => (
                <li key={m} className="rounded-full border border-border bg-background px-4 py-1.5 text-sm">{m}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-muted-foreground">
          Based in Moradabad, Uttar Pradesh. Craft Brio is a brand of KB Handicraft, a GST-registered company.
        </p>
      </Section>

      <Section labelledBy="how">
        <h2 id="how" className="text-3xl">How bulk ordering works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="border-t-2 border-gold pt-4">
              <p className="text-sm text-muted-foreground">Step {i + 1}</p>
              <h3 className="mt-1 text-xl">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section warm id="quote" labelledBy="quote-h">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 id="quote-h" className="text-3xl">Request a quote</h2>
            <p className="mt-4 text-muted-foreground">
              Tell us what you need and we will respond with specifications and pricing. You can also reach us on WhatsApp at{" "}
              <a className="text-brand underline" href={SITE.whatsappUrl}>{SITE.phoneDisplay}</a>.
            </p>
          </div>
          <EnquiryForm sourcePage="home" heading="Your enquiry" />
        </div>
      </Section>
    </>
  );
}
