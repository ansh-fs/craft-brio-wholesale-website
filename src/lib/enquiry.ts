import { z } from "zod";

export const MIN_SUBMIT_MS = 3000;
export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MIN = 60;

const opt = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : null));

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  company: opt(150),
  country: opt(80),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: opt(30),
  product_name: opt(200),
  quantity: opt(100),
  message: opt(2000),
  source_page: opt(200),
  website: z.string().optional(),
  started_at: z.coerce.number().optional(),
});

export type EnquiryCheck =
  | { ok: true; data: z.infer<typeof enquirySchema> }
  | { ok: false; status: number; error: string; silent?: boolean };

export function checkEnquiry(body: unknown, now = Date.now()): EnquiryCheck {
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, status: 400, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const d = parsed.data;
  // Honeypot filled → pretend success, store nothing.
  if (d.website && d.website.trim() !== "") return { ok: false, status: 200, error: "", silent: true };
  if (!d.started_at || now - d.started_at < MIN_SUBMIT_MS) {
    return { ok: false, status: 400, error: "Please take a moment to complete the form and try again." };
  }
  return { ok: true, data: d };
}
