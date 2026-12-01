import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import {
  filterDisplayableProductImages,
  filterProductsWithDisplayableImages,
  hasDisplayableProductImage,
} from "@/lib/product-quality";

export type PublicProduct = {
  id: string;
  name: string;
  category: string;
  slug: string;
  material: string | null;
  finish: string | null;
  size: string | null;
  moq: number | null;
  description: string | null;
  images: string[];
  seo_title: string | null;
  seo_description: string | null;
  is_featured: boolean;
};

function publicClient() {
  const url = process.env["SUPABASE_URL"]!;
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
          h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

type Row = Database["public"]["Tables"]["products"]["Row"];

// image_urls stores storage paths (bucket is private) or absolute URLs.
async function resolveImages(rows: Row[]): Promise<PublicProduct[]> {
  const sb = publicClient();
  const paths = Array.from(
    new Set(rows.flatMap((r) => r.image_urls ?? []).filter((u) => !/^(https?:\/\/|\/)/.test(u))),
  );
  const map = new Map<string, string>();
  if (paths.length) {
    const { data } = await sb.storage.from("product-images").createSignedUrls(paths, 60 * 60 * 24 * 7);
    data?.forEach((d) => d.path && d.signedUrl && map.set(d.path, d.signedUrl));
  }
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    slug: r.slug,
    material: r.material,
    finish: r.finish,
    size: r.size,
    moq: r.moq,
    description: r.description,
    seo_title: r.seo_title,
    seo_description: r.seo_description,
    is_featured: r.is_featured,
    images: filterDisplayableProductImages(r.image_urls ?? [])
      .map((u) => (/^(https?:\/\/|\/)/.test(u) ? u : map.get(u)))
      .filter((u): u is string => !!u),
  }));
}

export const listProducts = createServerFn({ method: "GET" })
  .inputValidator((d: { featuredOnly?: boolean } | undefined) => d ?? {})
  .handler(async ({ data }) => {
    try {
      let q = publicClient()
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("name")
        .limit(1000);
      if (data.featuredOnly) q = q.eq("is_featured", true);
      const { data: rows, error } = await q;
      if (error) throw error;
      const visibleRows = filterProductsWithDisplayableImages(rows ?? []);
      return { products: await resolveImages(visibleRows) };
    } catch (e) {
      console.error("listProducts failed", e);
      return { products: [] as PublicProduct[] };
    }
  });

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    try {
      const { data: row } = await publicClient()
        .from("products")
        .select("*")
        .eq("is_active", true)
        .eq("slug", data.slug)
        .maybeSingle();
      if (!row || !hasDisplayableProductImage(row.image_urls ?? [])) return { product: null };
      const [p] = await resolveImages([row]);
      return { product: p };
    } catch (e) {
      console.error("getProduct failed", e);
      return { product: null };
    }
  });
