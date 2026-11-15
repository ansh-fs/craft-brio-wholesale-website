import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/site/Common";

export function PageIntro({ title, eyebrow, description, image, imageAlt, items, children }: {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  items: Array<{ name: string; to?: string }>;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro relative isolate overflow-hidden bg-hero-base text-brand-foreground">
      <img src={image} alt={imageAlt} fetchPriority="high" className="page-intro-photo absolute inset-0 h-full w-full object-cover" />
      <div className="page-intro-shade absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <Breadcrumbs items={items} />
        <div className="max-w-xl pb-8 pt-12 sm:pb-12">
          <p className="section-eyebrow text-gold">{eyebrow}</p>
          <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-brand-foreground/85 sm:text-lg">{description}</p>
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
    </section>
  );
}