import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SHOWCASE } from "@/lib/showcase";
import { productEnquiryLinks } from "@/lib/site";

export function HomeHero() {
  const whatsappHref = productEnquiryLinks("the Craft Brio wholesale range").whatsapp;
  return (
    <section className="home-hero relative isolate overflow-hidden bg-hero-base text-brand-foreground" aria-labelledby="hero-title">
      <img
        src={SHOWCASE.organizer.img}
        alt="Craft Brio gold-toned two-tier organiser with wooden trays"
        fetchPriority="high"
        className="home-hero-photo absolute inset-y-0 right-0 h-full object-cover"
      />
      <div className="home-hero-shade absolute inset-0" aria-hidden />
      <div className="home-hero-inner relative mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8 lg:px-12">
        <div className="home-hero-copy max-w-xl">
          <p className="flex items-center gap-3 text-xs font-medium uppercase text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden />
            Moradabad, India · Wholesale enquiries
          </p>
          <h1 id="hero-title" className="mt-6 text-5xl leading-[1.12] sm:text-6xl lg:text-7xl">
            Craft Brio<br />
            <em className="mt-1 block text-4xl font-normal text-gold sm:text-5xl lg:text-6xl">Metal &amp; wire décor.</em>
          </h1>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-brand-foreground/85 sm:text-lg">
            A considered collection of home décor and kitchen essentials. For retailers, importers and bulk buyers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="quote" size="lg" className="h-12 px-6">
              <Link to="/contact" hash="enquiry">Request a Quote <ArrowRight aria-hidden /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 border-brand-foreground/40 bg-transparent px-6 text-brand-foreground shadow-none hover:bg-brand-foreground/10 hover:text-brand-foreground">
              <Link to="/products">Explore collection</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 border-brand-foreground/40 bg-transparent px-6 text-brand-foreground shadow-none hover:bg-brand-foreground/10 hover:text-brand-foreground">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </Button>
          </div>
          <p className="mt-8 text-xs text-brand-foreground/65">Craft Brio is a brand of KB Handicraft</p>
        </div>
      </div>
    </section>
  );
}