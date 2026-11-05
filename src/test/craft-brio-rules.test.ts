import { describe, expect, it } from "vitest";
import { checkEnquiry } from "@/lib/enquiry";
import { mapSheetRow, matchImages } from "@/lib/import-match";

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
