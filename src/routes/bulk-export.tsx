import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, seo, SITE } from "@/lib/site";
import { QuoteCta, Section } from "@/components/site/Common";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

import { PageIntro } from "@/components/site/PageIntro";
import { SHOWCASE } from "@/lib/showcase";
import { ArrowUpRight } from "lucide-react";

// Answers use only facts provided by the owner. Add MOQ / lead time / IEC answers once supplied.
const FAQ = [
  { q: "Who is Craft Brio?", a: "Craft Brio is a brand of KB Handicraft, based in Moradabad, Uttar Pradesh." },
  { q: "What materials do you work with?", a: `We work with ${SITE.materials.join(", ").toLowerCase()}.` },
  { q: "Which finishes are available?", a: `Available finishes include ${SITE.finishes.join(", ").toLowerCase()}.` },
  { q: "Do you sell at retail prices online?", a: "No. We supply wholesale, bulk, trade and export buyers. Prices are shared on request with a quote." },
  { q: "How do I request a quote?", a: "Fill in the enquiry form on this page or the Contact page, or message us on WhatsApp at +91 7017889947." },
  { q: "Can I request samples before a bulk order?", a: "Yes. Samples are part of our ordering process, confirmed together with your quote." },
  { q: "What happens after I send an enquiry?", a: "We review your requirements, confirm specifications and samples, share a quote, then move to production and shipping once agreed." },
  { q: "Where are you located?", a: `Our address is ${SITE.addressLine}.` },
];

const WHO = ["Wholesalers and distributors", "Retailers and stores", "Importers and export buyers", "Interior and hospitality trade buyers"];
const STEPS = [
  { t: "Enquiry", d: "Send the products, finishes and quantities you need." },
  { t: "Sample & quote", d: "We confirm specifications and samples, and share pricing." },
  { t: "Production", d: "Your order is produced to the agreed specification." },
  { t: "Shipping", d: "Your order is packed and dispatched." },
];

export const Route = createFileRoute("/bulk-export")({
  head: () => ({
    ...seo({
      title: "Craft Brio Bulk & Export | Wholesale Ordering Process",
      description: "Craft Brio bulk and export ordering: enquiry, sample and quote, production and shipping. Request a wholesale quote from Moradabad.",
      path: "/bulk-export",
    }),
    scripts: [
      breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Bulk & Export", path: "/bulk-export" }]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      },
    ],
  }),
  component: BulkExport,
});

function BulkExport() {
  return (
    <>
      <PageIntro title="Bulk & export orders" eyebrow="For trade buyers" description="A collection for your shelves, your projects and your customers. Discuss wholesale requirements directly with Craft Brio." image={SHOWCASE.fruitTier.img} imageAlt={SHOWCASE.fruitTier.name} items={[{ name: "Home", to: "/" }, { name: "Bulk & Export" }]}><QuoteCta /></PageIntro>
      <Section warm labelledBy="who">
        <h2 id="who" className="text-3xl">Who we supply</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {WHO.map((w) => (
            <li key={w} className="flex items-start justify-between gap-3 border-t border-border pt-5 font-medium">{w}<ArrowUpRight className="h-4 w-4 shrink-0 text-gold" aria-hidden /></li>
          ))}
        </ul>
      </Section>
      <Section labelledBy="process" className="bg-hero-base text-brand-foreground">
        <h2 id="process" className="text-3xl">Ordering process</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="border-t-2 border-gold pt-4">
              <p className="font-serif text-3xl text-gold">0 {i + 1}</p>
              <h3 className="mt-1 text-xl">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-foreground/80">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>
      {(SITE.packagingInfo || SITE.exportDestinations?.length) && (
        <Section warm labelledBy="ship">
          {SITE.packagingInfo && (
            <>
              <h2 id="ship" className="text-3xl">Packaging & shipping</h2>
              <p className="mt-4 max-w-2xl text-muted-foreground">{SITE.packagingInfo}</p>
            </>
          )}
          {SITE.exportDestinations?.length ? (
            <>
              <h2 className="mt-10 text-3xl">Export destinations</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {SITE.exportDestinations.map((c) => (
                  <li key={c} className="rounded-full border border-border bg-background px-4 py-1.5 text-sm">{c}</li>
                ))}
              </ul>
            </>
          ) : null}
        </Section>
      )}
      <Section labelledBy="faq">
        <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
        <div><p className="section-eyebrow text-brand">Buyer enquiries</p><h2 id="faq" className="mt-3 text-3xl sm:text-4xl">Frequently asked questions</h2></div>
        <Accordion type="single" collapsible>
          {FAQ.map((f, i) => (
            <AccordionItem key={i} value={`q${i}`}>
              <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        </div>
      </Section>
      <Section warm id="enquiry" labelledBy="bulk-form">
        <h2 id="bulk-form" className="sr-only">Bulk enquiry form</h2>
        <div className="grid gap-10 md:grid-cols-2"><div><p className="section-eyebrow text-brand">Your next collection</p><h2 className="mt-3 text-3xl sm:text-4xl">Tell us what you’re sourcing</h2><img src={SHOWCASE.basketLid.img} alt={SHOWCASE.basketLid.name} loading="lazy" className="mt-8 aspect-[4/3] w-full rounded-md object-cover" /></div><EnquiryForm sourcePage="bulk-export" heading="Bulk enquiry" /></div>
      </Section>
    </>
  );
}
