import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { breadcrumbJsonLd, seo, SITE } from "@/lib/site";
import { Section } from "@/components/site/Common";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Button } from "@/components/ui/button";

import { PageIntro } from "@/components/site/PageIntro";
import { SHOWCASE } from "@/lib/showcase";
import { MapPin, Phone, MessageCircle, ArrowUpRight, Mail } from "lucide-react";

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
    <>
    <PageIntro title="Let’s talk about your next order" eyebrow="Contact Craft Brio" description="Share the pieces, finishes and quantities you have in mind. Your next collection starts with a conversation." image={SHOWCASE.mirrorTray.img} imageAlt={SHOWCASE.mirrorTray.name} items={[{ name: "Home", to: "/" }, { name: "Contact" }]} />
    <Section>
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <address className="not-italic leading-relaxed">
            <p className="section-eyebrow text-brand">Get in touch</p>
            <h2 className="mt-3 text-3xl">Craft Brio, Moradabad</h2>
            <p className="mt-6 flex gap-3 text-muted-foreground"><MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />{SITE.addressLine}</p>
            <p className="mt-5"><a href={`tel:${SITE.phoneE164}`} className="inline-flex items-center gap-3 text-brand"><Phone className="h-5 w-5 text-gold" />{SITE.phoneDisplay}</a></p>
            <p className="mt-4"><a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-3 text-brand"><Mail className="h-5 w-5 text-gold" />{SITE.email}</a></p>
          </address>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="quote">
              <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden /> WhatsApp us</a>
            </Button>
            <Button asChild variant="outline">
              <a href={`mailto:${SITE.email}`}><Mail aria-hidden /> Email us</a>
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
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.addressLine)}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm text-brand">Open in Google Maps <ArrowUpRight className="h-4 w-4" /></a>
        </div>
        <div id="enquiry" className="scroll-mt-24">
          <EnquiryForm sourcePage="contact" defaultProduct={product} />
        </div>
      </div>
    </Section>
    </>
  );
}
