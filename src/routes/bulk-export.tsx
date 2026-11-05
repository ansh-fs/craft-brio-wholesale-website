import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbJsonLd, seo, SITE } from "@/lib/site";
import { Breadcrumbs, Section } from "@/components/site/Common";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

// Answers use only facts provided by the owner. Add MOQ / lead time / IEC answers once supplied.
const FAQ = [
  { q: "Who is Craft Brio?", a: "Craft Brio is a brand of KB Handicraft, a GST-registered company based in Moradabad, Uttar Pradesh." },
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
      <Section>
        <Breadcrumbs items={[{ name: "Home", to: "/" }, { name: "Bulk & Export" }]} />
        <h1 className="mt-4 text-4xl">Bulk & export orders</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          We supply trade buyers with metal, wire, wood and glass kitchen essentials and home décor from Moradabad.
        </p>
      </Section>
      <Section warm labelledBy="who">
        <h2 id="who" className="text-3xl">Who we supply</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {WHO.map((w) => (
            <li key={w} className="rounded-md border border-border bg-background p-5">{w}</li>
          ))}
        </ul>
      </Section>
      <Section labelledBy="process">
        <h2 id="process" className="text-3xl">Ordering process</h2>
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
        <h2 id="faq" className="text-3xl">Frequently asked questions</h2>
        <Accordion type="single" collapsible className="mt-6 max-w-3xl">
          {FAQ.map((f, i) => (
            <AccordionItem key={i} value={`q${i}`}>
              <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
      <Section warm id="enquiry" labelledBy="bulk-form">
        <h2 id="bulk-form" className="sr-only">Bulk enquiry form</h2>
        <div className="max-w-3xl"><EnquiryForm sourcePage="bulk-export" heading="Bulk enquiry" /></div>
      </Section>
    </>
  );
}
