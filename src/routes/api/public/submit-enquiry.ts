import { createFileRoute } from "@tanstack/react-router";
import { checkEnquiry, RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MIN } from "@/lib/enquiry";

export const Route = createFileRoute("/api/public/submit-enquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request" }, { status: 400 });
        }
        const check = checkEnquiry(body);
        if (!check.ok) {
          if (check.silent) return Response.json({ ok: true });
          return Response.json({ error: check.error }, { status: check.status });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const ip =
          request.headers.get("cf-connecting-ip") ||
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          "unknown";
        const key = `ip:${ip}`;
        const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MIN * 60_000).toISOString();
        const { count } = await supabaseAdmin
          .from("enquiry_rate_limits")
          .select("id", { count: "exact", head: true })
          .eq("key", key)
          .gte("created_at", since);
        if ((count ?? 0) >= RATE_LIMIT_MAX) {
          return Response.json(
            { error: "Too many enquiries from your connection. Please try again later or WhatsApp us." },
            { status: 429 },
          );
        }
        await supabaseAdmin.from("enquiry_rate_limits").insert({ key });

        const d = check.data;
        const { data: row, error } = await supabaseAdmin
          .from("enquiries")
          .insert({
            name: d.name,
            company: d.company,
            country: d.country,
            email: d.email,
            phone: d.phone,
            product_name: d.product_name,
            quantity: d.quantity,
            message: d.message,
            source_page: d.source_page,
            status: "new",
          })
          .select("id")
          .single();
        if (error || !row) {
          console.error("enquiry insert failed", error);
          return Response.json({ error: "Could not save your enquiry. Please try again." }, { status: 500 });
        }

        // Owner email notification to brassoraindustries@gmail.com is wired here once a
        // sender email domain is set up (Lovable managed email). Until then, enquiries are stored only.

        return Response.json({ ok: true });
      },
    },
  },
});
