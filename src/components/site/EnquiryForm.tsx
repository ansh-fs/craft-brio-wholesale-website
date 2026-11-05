import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = { sourcePage: string; defaultProduct?: string | undefined; heading?: string };

const FIELDS = [
  { name: "name", label: "Name", required: true, max: 100, type: "text", auto: "name" },
  { name: "company", label: "Company", max: 150, type: "text", auto: "organization" },
  { name: "country", label: "Country", max: 80, type: "text", auto: "country-name" },
  { name: "email", label: "Email", required: true, max: 255, type: "email", auto: "email" },
  { name: "phone", label: "Phone", max: 30, type: "tel", auto: "tel" },
  { name: "product_name", label: "Product", max: 200, type: "text", auto: "off" },
  { name: "quantity", label: "Quantity", max: 100, type: "text", auto: "off" },
] as const;

export function EnquiryForm({ sourcePage, defaultProduct, heading = "Request a Quote" }: Props) {
  const startedAt = useRef<number>(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/public/submit-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, source_page: sourcePage, started_at: startedAt.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-md border border-border bg-background p-8 text-center">
        <h3 className="text-2xl">Thank you</h3>
        <p className="mt-2 text-muted-foreground">Your enquiry has been received. We will reply by email or phone.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-md border border-border bg-background p-6 sm:p-8">
      <h3 className="mb-6 text-2xl">{heading}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.name} className="space-y-1.5">
            <Label htmlFor={`${sourcePage}-${f.name}`}>
              {f.label}
              {"required" in f && f.required && <span aria-hidden> *</span>}
            </Label>
            <Input
              id={`${sourcePage}-${f.name}`}
              name={f.name}
              type={f.type}
              autoComplete={f.auto}
              maxLength={f.max}
              required={"required" in f ? f.required : false}
              defaultValue={f.name === "product_name" ? defaultProduct : undefined}
            />
          </div>
        ))}
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor={`${sourcePage}-message`}>Message</Label>
          <Textarea id={`${sourcePage}-message`} name="message" rows={5} maxLength={2000} />
        </div>
        {/* Honeypot: hidden from people, bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor={`${sourcePage}-website`}>Website</label>
          <input id={`${sourcePage}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      {state === "error" && <p role="alert" className="mt-4 text-sm text-destructive">{error}</p>}
      <Button type="submit" variant="quote" size="lg" className="mt-6 w-full sm:w-auto" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Request a Quote"}
      </Button>
    </form>
  );
}
