import { slugify } from "./site";

export type ImportRow = {
  name: string;
  category: string;
  slug: string;
  material: string | null;
  finish: string | null;
  size: string | null;
  moq: number | null;
  description: string | null;
  seo_title: string | null;
  seo_description: string | null;
  is_featured: boolean;
  imageNames: string[];
  error?: string;
};

const norm = (k: string) => k.toLowerCase().replace(/[^a-z0-9]/g, "");
const str = (v: unknown) => {
  const s = v == null ? "" : String(v).trim();
  return s ? s : null;
};

// Maps a spreadsheet row (any header casing) to a product row. Only name + category are required.
export function mapSheetRow(raw: Record<string, unknown>): ImportRow {
  const r: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw)) r[norm(k)] = v;
  const name = str(r.name) ?? "";
  const category = str(r.category) ?? "";
  const moqRaw = str(r.moq);
  const moq = moqRaw && /^\d+$/.test(moqRaw) ? parseInt(moqRaw, 10) : null;
  const images = str(r.image ?? r.images ?? r.imageurls ?? r.imagefilenames) ?? "";
  const row: ImportRow = {
    name,
    category,
    slug: str(r.slug) ? slugify(String(r.slug)) : slugify(name),
    material: str(r.material),
    finish: str(r.finish),
    size: str(r.size),
    moq,
    description: str(r.description),
    seo_title: str(r.seotitle),
    seo_description: str(r.seodescription),
    is_featured: ["yes", "true", "1", "y"].includes(String(r.featured ?? r.isfeatured ?? "").toLowerCase()),
    imageNames: images.split(/[,;|]/).map((s) => s.trim()).filter(Boolean),
  };
  if (!name) row.error = "Missing name";
  else if (!category) row.error = "Missing category";
  else if (moqRaw && moq === null) row.error = "MOQ must be a whole number";
  return row;
}

const stem = (f: string) => slugify(f.replace(/\.[^.]+$/, ""));

// Matches uploaded image files to a row: explicit filenames from the sheet first,
// otherwise files named after the slug (e.g. "brass-bowl.jpg", "brass-bowl-2.jpg").
export function matchImages(row: ImportRow, files: string[]): string[] {
  if (row.imageNames.length) {
    const wanted = new Set(row.imageNames.map((n) => n.toLowerCase()));
    return files.filter((f) => wanted.has(f.toLowerCase()));
  }
  return files
    .filter((f) => {
      const s = stem(f);
      return s === row.slug || new RegExp(`^${row.slug}-\\d+$`).test(s);
    })
    .sort();
}
