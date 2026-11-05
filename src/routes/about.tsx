import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, seo, SITE } from "@/lib/site";
import { Breadcrumbs, QuoteCta, Section } from "@/components/site/Common";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...seo({
      title: "Craft Brio About | A Brand of KB Handicraft, Moradabad",
      description: "Craft Brio is a brand of KB Handicraft, a GST-registered Moradabad supplier of metal, wire, wood and glass home décor.",
      path: "/about",
    }),
    scripts: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])],
  }),
  component: About,
});

function About() {
  return (
    <>
      <Section>
        <Breadcrumbs items={[{ name: "Home", to: "/" }, { name: "About" }]} />
        <h1 className="mt-4 text-4xl">About Craft Brio</h1>
        <article className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
          <p>
            Craft Brio is a brand of KB Handicraft, a GST-registered company based in Moradabad, Uttar Pradesh. We supply
            metal, wire, wood and glass kitchen essentials and home décor to wholesale, trade and export buyers.
          </p>
          {SITE.aboutStory && <p className="whitespace-pre-line">{SITE.aboutStory}</p>}
        </article>
      </Section>
      <Section warm labelledBy="facts">
        <h2 id="facts" className="text-3xl">Company details</h2>
        <dl className="mt-6 grid max-w-2xl gap-4 sm:grid-cols-2">
          <div><dt className="text-sm text-muted-foreground">Brand</dt><dd>{SITE.name}</dd></div>
          <div><dt className="text-sm text-muted-foreground">Legal name</dt><dd>{SITE.legalName}</dd></div>
          <div className="sm:col-span-2"><dt className="text-sm text-muted-foreground">Address</dt><dd>{SITE.addressLine}</dd></div>
          {SITE.gstin && <div><dt className="text-sm text-muted-foreground">GSTIN</dt><dd>{SITE.gstin}</dd></div>}
        </dl>
        <div className="mt-8"><QuoteCta /></div>
      </Section>
    </>
  );
}
