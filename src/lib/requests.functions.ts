
import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { requestSchema } from "./request-schema";
import type { Database } from "@/integrations/supabase/types";

function makeReference() {
  return `RR-${crypto.randomUUID().replace(/-/g, "").toUpperCase()}`;
}

export const submitRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => requestSchema.parse(d))
  .handler(async ({ data }) => {
    const payload = {
      full_name: data.fullName,
      country: data.country,
      email: data.email,
      whatsapp: data.whatsapp || null,
      reply_by: data.replyBy,
      who_to_visit: data.whoToVisit,
      location_in_kenya: data.location,
      service: data.service,
      preferred_timing: data.timing || null,
      budget: data.budget || null,
      details: data.details || null,
      consent: data.consent,
    };

    let reference: string | null = null;

    if (process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data: saved, error } = await supabaseAdmin
        .from("support_requests")
        .insert(payload)
        .select("reference")
        .single();

      if (error || !saved) {
        console.error("Support request save failed (admin):", error?.message);
        return { ok: false as const };
      }
      reference = saved.reference ?? makeReference();
    } else {
      const url = process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
      const anonKey =
        process.env["SUPABASE_ANON_KEY"] ?? process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
      if (!url || !anonKey) {
        console.error("Support request save failed: Supabase environment variables are missing.");
        return { ok: false as const };
      }
      const generatedRef = makeReference();
      const client = createClient<Database>(url, anonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { error } = await client
        .from("support_requests")
        .insert({ ...payload, reference: generatedRef });
      if (error) {
        console.error("Support request save failed (public):", error.message);
        return { ok: false as const };
      }
      reference = generatedRef;
    }

    if (!reference) {
      return { ok: false as const };
    }

    // Send the notification email only when Resend is configured.
    const apiKey = process.env["RESEND_API_KEY"];
    const fromEmail = process.env["RESEND_FROM_EMAIL"];
    if (apiKey && fromEmail) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(apiKey);
        const { error: emailError } = await resend.emails.send({
          from: `Roots & Runs <${fromEmail}>`,
          to: ["hello@rootsnrunsconcierge.africa"],
          replyTo: data.email,
          subject: `New Service Request: ${data.service}`,
          text: `New service request received.\n\nReference: ${reference}\n\nCLIENT DETAILS\nName: ${data.fullName}\nEmail: ${data.email}\nCountry: ${data.country}\nWhatsApp: ${data.whatsapp || "Not provided"}\nPreferred reply: ${data.replyBy}\n\nREQUEST DETAILS\nPerson to visit: ${data.whoToVisit}\nLocation in Kenya: ${data.location}\nService: ${data.service}\nPreferred timing: ${data.timing || "Not specified"}\nBudget: ${data.budget || "Not specified"}\n\nAdditional information:\n${data.details || "No additional details provided."}`,
        });
        if (emailError) console.error("Resend email failed:", emailError);
      } catch (emailError) {
        console.error("Email notification failed:", emailError);
      }
    }

    return {
      ok: true as const,
      reference,
    };
  });
