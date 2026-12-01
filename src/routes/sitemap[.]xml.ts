import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { SITE, slugify } from "@/lib/site";
import { filterProductsWithDisplayableImages } from "@/lib/product-quality";

const STATIC = ["/", "/bulk-export", "/about", "/contact"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = [...STATIC];
        try {
          const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
          const sb = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
            auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
            global: {
              fetch: (input, init) => {
                const h = new Headers(init?.headers);
                if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
                h.set("apikey", key);
                return fetch(input, { ...init, headers: h });
              },
            },
          });
          const { data, error } = await sb
            .from("products")
            .select("slug, category, image_urls")
            .eq("is_active", true)
            .limit(1000);
          if (error) throw error;
          const visibleProducts = filterProductsWithDisplayableImages(data ?? []);
          // Product routes are only listed once the catalogue has items (they are noindex while empty).
          if (visibleProducts.length) {
            urls.push("/products");
            const cats = new Set(visibleProducts.map((p) => slugify(p.category)));
            cats.forEach((c) => urls.push(`/products/category/${c}`));
            visibleProducts.forEach((p) => urls.push(`/products/${p.slug}`));
          }
        } catch (e) {
          console.error("sitemap products failed", e);
          return new Response("Sitemap temporarily unavailable", { status: 503 });
        }
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${SITE.url}${u}</loc></url>`)
          .join("\n")}\n</urlset>\n`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
