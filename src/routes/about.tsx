import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, seo, SITE } from "@/lib/site";
import { QuoteCta, Section } from "@/components/site/Common";

import { PageIntro } from "@/components/site/PageIntro";
import { SHOWCASE } from "@/lib/showcase";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...seo({
      title: "Craft Brio About | A Brand of KB Handicraft, Moradabad",
      description: "Craft Brio is a brand of KB Handicraft, a Moradabad supplier of metal, wire, wood and glass home décor.",
      path: "/about",
    }),
    scripts: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro title="About Craft Brio" eyebrow="A brand of KB Handicraft" description="Metal, wire, wood and glass. Home décor and kitchen essentials from Moradabad, India." image={SHOWCASE.basketLid.img} imageAlt={SHOWCASE.basketLid.name} items={[{ name: "Home", to: "/" }, { name: "About" }]}><QuoteCta /></PageIntro>
      <Section>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <img src={SHOWCASE.vase.img} alt={SHOWCASE.vase.name} loading="lazy" className="aspect-square w-full rounded-md object-cover" />
        <article className="space-y-5 text-lg leading-relaxed">
          <p className="section-eyebrow text-brand">Craft Brio · Moradabad</p>
          <h2 className="text-3xl sm:text-4xl">A considered collection for your business</h2>
          <p>
            Craft Brio is a brand of KB Handicraft, based in Moradabad, Uttar Pradesh. We supply
            metal, wire, wood and glass kitchen essentials and home décor to wholesale, trade and export buyers.
          </p>
          {SITE.aboutStory && <p className="whitespace-pre-line">{SITE.aboutStory}</p>}
          <div className="border-t border-border pt-6"><p className="text-sm text-muted-foreground">Materials</p><p className="mt-2 text-base">{SITE.materials.join(" · ")}</p></div>
        </article>
        </div>
      </Section>
      <Section warm labelledBy="facts">
        <h2 id="facts" className="text-3xl">Company details</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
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
