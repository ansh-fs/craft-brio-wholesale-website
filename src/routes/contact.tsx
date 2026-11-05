import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { breadcrumbJsonLd, seo, SITE } from "@/lib/site";
import { Breadcrumbs, Section } from "@/components/site/Common";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ product: z.string().max(200).optional() }),
  head: () => ({
    ...seo({
      title: "Craft Brio Contact | Wholesale Enquiries, Moradabad",
      description: "Craft Brio contact: Linepar, Surya Nagar, Moradabad. Call or WhatsApp +91 7017889947 or send a wholesale quote enquiry.",
      path: "/contact",
    }),
    scripts: [breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])],
  }),
  component: Contact,
});

function Contact() {
  const { product } = Route.useSearch();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`Craft Brio, ${SITE.addressLine}`)}&output=embed`;
  return (
    <Section>
      <Breadcrumbs items={[{ name: "Home", to: "/" }, { name: "Contact" }]} />
      <h1 className="mt-4 text-4xl">Contact Craft Brio</h1>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div>
          <address className="not-italic leading-relaxed">
            <p className="font-semibold">Craft Brio</p>
            <p>{SITE.addressLine}</p>
            <p className="mt-2"><a href={`tel:${SITE.phoneE164}`} className="text-brand underline">{SITE.phoneDisplay}</a></p>
          </address>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="default">
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </Button>
            {SITE.googleReviewUrl && (
              <Button asChild variant="outline">
                <a href={SITE.googleReviewUrl} target="_blank" rel="noopener noreferrer">Review us on Google</a>
              </Button>
            )}
          </div>
          <div className="mt-8 aspect-[4/3] overflow-hidden rounded-md border border-border">
            <iframe title="Craft Brio location map" src={mapSrc} loading="lazy" className="h-full w-full" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
        <div id="enquiry" className="scroll-mt-24">
          <EnquiryForm sourcePage="contact" defaultProduct={product} />
        </div>
      </div>
    </Section>
  );
}
