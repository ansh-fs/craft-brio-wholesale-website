import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { mapSheetRow, matchImages, type ImportRow } from "@/lib/import-match";
import { Section } from "@/components/site/Common";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/_authenticated/admin/catalogue-import")({
  head: () => ({
    meta: [
      { title: "Craft Brio Admin | Catalogue Import" },
      { name: "description", content: "Craft Brio admin catalogue import." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ImportPage,
});

function ImportPage() {
  const navigate = useNavigate();
  const { user } = Route.useRouteContext();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [rows, setRows] = useState<ImportRow[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");

  useEffect(() => {
    supabase.rpc("has_role", { _user_id: user.id, _role: "admin" }).then(({ data }) => setIsAdmin(!!data));
  }, [user.id]);

  const fileNames = useMemo(() => files.map((f) => f.name), [files]);
  const matched = useMemo(() => rows.map((r) => matchImages(r, fileNames)), [rows, fileNames]);
  const valid = rows.filter((r) => !r.error);
  const usedFiles = new Set(matched.flat());
  const unmatchedFiles = fileNames.filter((f) => !usedFiles.has(f));

  async function onSheet(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const wb = XLSX.read(await f.arrayBuffer());
    const sheet = wb.Sheets[wb.SheetNames[0] ?? ""]!;
    const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
    const mapped = json.map(mapSheetRow);
    const seen = new Set<string>();
    mapped.forEach((r) => {
      if (!r.error && seen.has(r.slug)) r.error = "Duplicate slug in sheet";
      seen.add(r.slug);
    });
    setRows(mapped);
  }

  async function commit() {
    setBusy(true);
    try {
      const needed = new Set(valid.flatMap((r) => matched[rows.indexOf(r)] ?? []));
      const uploaded = new Map<string, string>();
      let i = 0;
      for (const f of files) {
        if (!needed.has(f.name)) continue;
        i++;
        setProgress(`Uploading image ${i} of ${needed.size}`);
        const path = `products/${f.name.toLowerCase().replace(/[^a-z0-9._-]/g, "-")}`;
        const { error } = await supabase.storage.from("product-images").upload(path, f, { upsert: true, contentType: f.type });
        if (error) throw new Error(`${f.name}: ${error.message}`);
        uploaded.set(f.name, path);
      }
      setProgress("Saving products");
      const payload = valid.map((r) => ({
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
        is_active: true,
        image_urls: (matched[rows.indexOf(r)] ?? []).map((n) => uploaded.get(n)!).filter(Boolean),
      }));
      for (let s = 0; s < payload.length; s += 200) {
        const { error } = await supabase.from("products").upsert(payload.slice(s, s + 200), { onConflict: "slug" });
        if (error) throw error;
      }
      toast.success(`Imported ${payload.length} products`);
      setRows([]);
      setFiles([]);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Import failed");
    } finally {
      setBusy(false);
      setProgress("");
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  if (isAdmin === null) return <Section><p>Checking access…</p></Section>;
  if (!isAdmin)
    return (
      <Section>
        <h1 className="text-3xl">Not authorised</h1>
        <p className="mt-2 text-muted-foreground">This area is for the Craft Brio administrator only.</p>
        <Button className="mt-6" variant="outline" onClick={signOut}>Sign out</Button>
      </Section>
    );

  return (
    <Section>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Catalogue import</h1>
        <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
      </div>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
        Columns: <b>name</b> and <b>category</b> are required. Optional: slug, material, finish, size, moq, description,
        image (filenames, comma separated), seo_title, seo_description, featured (yes/no). Images without an "image"
        column are matched by filename to the slug, e.g. <code>brass-bowl.jpg</code>, <code>brass-bowl-2.jpg</code>.
        Existing products with the same slug are updated.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="space-y-2 rounded-md border border-border p-5">
          <Label htmlFor="sheet">1. Spreadsheet (Excel or CSV)</Label>
          <input id="sheet" type="file" accept=".xlsx,.xls,.csv" onChange={onSheet} className="block text-sm" />
        </div>
        <div className="space-y-2 rounded-md border border-border p-5">
          <Label htmlFor="imgs">2. Product images</Label>
          <input
            id="imgs"
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
            className="block text-sm"
          />
          <p className="text-xs text-muted-foreground">{files.length} selected</p>
        </div>
      </div>

      {rows.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl">3. Preview</h2>
          <p className="text-sm text-muted-foreground">
            {valid.length} ready · {rows.length - valid.length} with errors (skipped) · {unmatchedFiles.length} unmatched images
          </p>
          <div className="mt-4 overflow-x-auto rounded-md border border-border">
            <table className="w-full text-sm">
              <thead className="bg-surface-warm text-left">
                <tr>
                  <th className="p-2">#</th><th className="p-2">Name</th><th className="p-2">Category</th>
                  <th className="p-2">Slug</th><th className="p-2">MOQ</th><th className="p-2">Images matched</th><th className="p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-border align-top">
                    <td className="p-2">{i + 1}</td>
                    <td className="p-2">{r.name}</td>
                    <td className="p-2">{r.category}</td>
                    <td className="p-2 font-mono text-xs">{r.slug}</td>
                    <td className="p-2">{r.moq ?? ""}</td>
                    <td className="p-2 text-xs">{matched[i]?.length ? matched[i]!.join(", ") : <span className="text-muted-foreground">none</span>}</td>
                    <td className={`p-2 ${r.error ? "text-destructive" : ""}`}>{r.error ?? "Ready"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {unmatchedFiles.length > 0 && (
            <p className="mt-3 text-xs text-muted-foreground">Unmatched images (not uploaded): {unmatchedFiles.join(", ")}</p>
          )}
          <div className="mt-6 flex items-center gap-4">
            <Button variant="quote" onClick={commit} disabled={busy || !valid.length}>
              {busy ? "Importing…" : `Import ${valid.length} products`}
            </Button>
            {progress && <span className="text-sm text-muted-foreground">{progress}</span>}
          </div>
        </>
      )}
    </Section>
  );
}
