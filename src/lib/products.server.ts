import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";
import { filterDisplayableProductImages } from "@/lib/product-quality";
import type { PublicProduct } from "@/lib/products.functions";

type Row = Database["public"]["Tables"]["products"]["Row"];

// Only called with active, displayable product rows from the public handlers.
export async function resolveProductImages(rows: Row[]): Promise<PublicProduct[]> {
  const paths = Array.from(
    new Set(rows.flatMap((row) => row.image_urls ?? []).filter((url) => !/^(https?:\/\/|\/)/.test(url))),
  );
  const signedByPath = new Map<string, string>();

  if (paths.length) {
    const { data, error } = await supabaseAdmin.storage
      .from("product-images")
      .createSignedUrls(paths, 60 * 60 * 24 * 7);
    if (error) throw error;
    data?.forEach((item) => item.path && item.signedUrl && signedByPath.set(item.path, item.signedUrl));
  }

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    slug: row.slug,
    material: row.material,
    finish: row.finish,
    size: row.size,
    moq: row.moq,
    description: row.description,
    seo_title: row.seo_title,
    seo_description: row.seo_description,
    is_featured: row.is_featured,
    images: filterDisplayableProductImages(row.image_urls ?? [])
      .map((url) => (/^(https?:\/\/|\/)/.test(url) ? url : signedByPath.get(url)))
      .filter((url): url is string => !!url),
  }));
}