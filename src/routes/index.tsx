import { createFileRoute, Link } from "@tanstack/react-router";
import { listProducts } from "@/lib/products.functions";
import { SITE, sameAs, seo, slugify } from "@/lib/site";
import { Section } from "@/components/site/Common";
import { ShowcaseCard } from "@/components/site/Showcase";
import { COLLECTIONS, FINISH_SWATCHES, SHOWCASE } from "@/lib/showcase";
import { ArrowRight, Factory, Layers, PackageCheck, Ruler } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { HomeHero } from "@/components/site/HomeHero";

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

const STRENGTHS = [
  { icon: Factory, t: "Made in Moradabad", d: "Crafted in India's metal handicraft city." },
  { icon: Layers, t: "Four finishes", d: "Gold, rose gold, silver and black." },
  { icon: Ruler, t: "Samples first", d: "Approve a sample before bulk production." },
  { icon: PackageCheck, t: "Trade only", d: "Wholesale, retail and export buyers." },
];

const HOME_SHOWCASE = [
  SHOWCASE.angularCoffeeTable,
  SHOWCASE.turnedPedestalRoom,
  SHOWCASE.nestedSideTables,
  SHOWCASE.loopBaseSideTable,
];

function Home() {
  const { products } = Route.useLoaderData();
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const featured = products.filter((p) => p.is_featured).slice(0, 8);

  return (
    <>
      {/* Hero */}
      <HomeHero />

      {/* Strengths strip */}
      <section className="border-y border-border bg-background">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
          {STRENGTHS.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex gap-3">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
              <div>
                <p className="font-medium">{t}</p>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Collections */}
      <Section labelledBy="cols">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Collections</p>
            <h2 id="cols" className="mt-2 text-3xl md:text-4xl">What we make</h2>
          </div>
          <Link to="/products" className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">
            Browse products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((c) => (
            <li key={c.title}>
              <Link to="/contact" hash="enquiry" search={{ product: c.title }} className="group relative block overflow-hidden rounded-lg">
                <img src={c.cover.img} alt={c.title} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand/90 via-brand/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-brand-foreground">
                  <h3 className="text-2xl">{c.title}</h3>
                  <p className="mt-1 text-sm text-brand-foreground/85">{c.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-gold">
                    Ask for prices <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {categories.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <li key={c}>
                <Link to="/products/category/$category" params={{ category: slugify(c) }} className="rounded-full border border-border px-4 py-1.5 text-sm hover:border-brand">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {/* Product gallery */}
      <Section warm labelledBy="featured">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">From the workshop</p>
            <h2 id="featured" className="mt-2 text-3xl md:text-4xl">Selected pieces for bulk buyers</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">Explore a few of our designs, then ask about the piece that fits your range.</p>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {featured.length ? (
            featured.map((p) => <li key={p.id}><ProductCard p={p} /></li>)
          ) : (
            HOME_SHOWCASE.map((item) => <li key={item.name}><ShowcaseCard item={item} /></li>)
          )}
        </ul>
      </Section>

      {/* Finishes */}
      <Section labelledBy="what">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <img src={SHOWCASE.organizer.img} alt={SHOWCASE.organizer.name} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Finishes</p>
            <h2 id="what" className="mt-2 text-3xl md:text-4xl">Choose the finish for your range</h2>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {FINISH_SWATCHES.map((f) => (
                <li key={f.name} className="text-center">
                  <span className={`mx-auto block h-14 w-14 rounded-full ring-1 ring-border ring-offset-4 ${f.className}`} />
                  <span className="mt-3 block text-sm">{f.name}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted-foreground">
              Combined with {SITE.materials.join(", ").toLowerCase()}. Based in Moradabad, Uttar Pradesh.
            </p>
          </div>
        </div>
      </Section>

      {/* Process */}
      <section className="bg-brand text-brand-foreground" aria-labelledby="how">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
          <h2 id="how" className="text-3xl md:text-4xl">How bulk ordering works</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t}>
                <span className="font-serif text-4xl text-gold">0{i + 1}</span>
                <h3 className="mt-2 text-xl">{s.t}</h3>
                <p className="mt-2 text-sm text-brand-foreground/80">{s.d}</p>
              </li>
            ))}
          </ol>
          <Link to="/bulk-export" className="mt-10 inline-flex items-center gap-1 text-sm font-medium text-gold hover:underline">
            Bulk & export details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Quote */}
      <Section warm id="quote" labelledBy="quote-h">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 id="quote-h" className="text-3xl md:text-4xl">Request a quote</h2>
            <p className="mt-4 text-muted-foreground">
              Tell us the pieces, finishes and quantities. You can also reach us on WhatsApp at{" "}
              <a className="text-brand underline" href={SITE.whatsappUrl}>{SITE.phoneDisplay}</a>.
              {" "}Prefer email? <a className="text-brand underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[SHOWCASE.vase, SHOWCASE.mirrorTray, SHOWCASE.fruitTier].map((it) => (
                <img key={it.name} src={it.img} alt={it.name} loading="lazy" className="aspect-square w-full rounded-md object-cover" />
              ))}
            </div>
          </div>
          <EnquiryForm sourcePage="home" heading="Your enquiry" />
        </div>
      </Section>
    </>
  );
}
