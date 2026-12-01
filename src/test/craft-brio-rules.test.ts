import { describe, expect, it } from "vitest";
import { checkEnquiry } from "@/lib/enquiry";
import { mapSheetRow, matchImages } from "@/lib/import-match";
import { filterDisplayableProductImages, filterProductsWithDisplayableImages } from "@/lib/product-quality";
import { productEnquiryLinks } from "@/lib/site";

const base = { name: "A", email: "a@b.com" };

describe("enquiry checks", () => {
  it("silently drops submissions with the honeypot filled", () => {
    const r = checkEnquiry({ ...base, website: "spam", started_at: 0 }, 10_000);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.silent).toBe(true);
  });
  it("rejects submissions faster than 3 seconds", () => {
    expect(checkEnquiry({ ...base, started_at: 9_000 }, 10_000).ok).toBe(false);
  });
  it("accepts a normal submission", () => {
    expect(checkEnquiry({ ...base, started_at: 1_000 }, 10_000).ok).toBe(true);
  });
  it("rejects a name over 100 characters", () => {
    expect(checkEnquiry({ ...base, name: "x".repeat(101), started_at: 1 }, 10_000).ok).toBe(false);
  });
});

describe("catalogue import", () => {
  it("requires only name and category", () => {
    expect(mapSheetRow({ Name: "Wire Basket", Category: "Baskets" }).error).toBeUndefined();
    expect(mapSheetRow({ Name: "Wire Basket" }).error).toBe("Missing category");
  });
  it("leaves MOQ empty when not given", () => {
    expect(mapSheetRow({ name: "X", category: "Y" }).moq).toBeNull();
  });
  it("matches images by slug filename", () => {
    const row = mapSheetRow({ name: "Wire Basket", category: "Baskets" });
    expect(matchImages(row, ["wire-basket.jpg", "wire-basket-2.png", "other.jpg"])).toEqual([
      "wire-basket-2.png",
      "wire-basket.jpg",
    ]);
  });
});

describe("product buyer contacts", () => {
  it("prefills WhatsApp and email with the chosen product", () => {
    const links = productEnquiryLinks("Fluted Aluminium Vase");
    const whatsapp = new URL(links.whatsapp);
    expect(whatsapp.hostname).toBe("wa.me");
    expect(whatsapp.pathname).toBe("/917017889947");
    expect(whatsapp.searchParams.get("text")).toContain("Fluted Aluminium Vase");
    expect(links.email.startsWith("mailto:crftbrio@gmail.com?")).toBe(true);
    expect(decodeURIComponent(links.email)).toContain("Fluted Aluminium Vase");
  });
});

describe("public product images", () => {
  it("hides weak originals and keeps the sharp product photo", () => {
    const weak = "/__l5e/assets-v1/39303746-b94d-40f2-9001-d288a1054e8a/compact-metal-wire-kitchen-basket-43-0.jpg";
    const sharp = "/__l5e/assets-v1/f7efd7d3-2ab7-4fed-9189-4dcfa6269e5a/2-tier-wire-fruit-basket-with-wooden-lid-30-0.jpg";
    expect(filterDisplayableProductImages([weak])).toEqual([]);
    expect(filterDisplayableProductImages([sharp])).toEqual([sharp]);
  });

  it("keeps products with weak-only photos out of public route lists", () => {
    const weak = "/__l5e/assets-v1/39303746-b94d-40f2-9001-d288a1054e8a/compact-metal-wire-kitchen-basket-43-0.jpg";
    const sharp = "/__l5e/assets-v1/f7efd7d3-2ab7-4fed-9189-4dcfa6269e5a/2-tier-wire-fruit-basket-with-wooden-lid-30-0.jpg";
    const rows = [
      { slug: "weak-photo", image_urls: [weak] },
      { slug: "sharp-photo", image_urls: [sharp] },
    ];
    expect(filterProductsWithDisplayableImages(rows).map((product) => product.slug)).toEqual(["sharp-photo"]);
  });
});
