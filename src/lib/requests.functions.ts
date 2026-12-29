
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
    const calendarTiming =
      data.preferredDate && data.preferredTime
        ? `Preferred date: ${data.preferredDate}\nPreferred time: ${data.preferredTime} EAT (Africa/Nairobi)`
        : "No preferred calendar date or time selected.";

    const combinedTiming = [
      data.timing,
      calendarTiming,
    ].filter(Boolean).join("\n\n");

    const payload = {
      full_name: data.fullName,
      country: data.country,
      email: data.email,
      whatsapp: data.whatsapp || null,
      reply_by: data.replyBy,
      who_to_visit: data.whoToVisit,
      location_in_kenya: data.location,
      service: data.service,
      preferred_timing: combinedTiming || null,
      budget: data.budget || null,
      details: data.details || null,
      consent: data.consent,
    };

    let reference: string | null = null;

    if (
      process.env["SUPABASE_URL"] &&
      process.env["SUPABASE_SERVICE_ROLE_KEY"]
    ) {
      const { supabaseAdmin } = await import(
        "@/integrations/supabase/client.server"
      );

      const { data: saved, error } = await supabaseAdmin
        .from("support_requests")
        .insert(payload)
        .select("reference")
        .single();

      if (error || !saved) {
        console.error("Support request save failed:", error?.message);
        return { ok: false as const };
      }

      reference = saved.reference ?? makeReference();
    } else {
      const url =
        process.env["SUPABASE_URL"] ??
        process.env["VITE_SUPABASE_URL"];

      const anonKey =
        process.env["SUPABASE_ANON_KEY"] ??
        process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

      if (!url || !anonKey) {
        console.error("Supabase environment variables are missing.");
        return { ok: false as const };
      }

      const generatedRef = makeReference();

      const client = createClient<Database>(url, anonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      });

      const { error } = await client
        .from("support_requests")
        .insert({
          ...payload,
          reference: generatedRef,
        });

      if (error) {
        console.error("Support request save failed:", error.message);
        return { ok: false as const };
      }

      reference = generatedRef;
    }

    if (!reference) {
      return { ok: false as const };
    }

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
          text: `
NEW SERVICE REQUEST

Reference: ${reference}

CLIENT DETAILS
Name: ${data.fullName}
Email: ${data.email}
Country: ${data.country}
WhatsApp: ${data.whatsapp || "Not provided"}
Preferred reply: ${data.replyBy}

REQUEST DETAILS
Person to visit: ${data.whoToVisit}
Location in Kenya: ${data.location}
Service: ${data.service}

Additional timing notes:
${data.timing || "Not provided"}

Preferred date:
${data.preferredDate || "Not selected"}

Preferred time:
${data.preferredTime ? `${data.preferredTime} EAT (Africa/Nairobi)` : "Not selected"}

Budget: ${data.budget || "Not specified"}

Additional information:
${data.details || "No additional details provided."}
          `,
        });

        if (emailError) {
          console.error("Resend email failed:", emailError);
        }
      } catch (emailError) {
        console.error("Email notification failed:", emailError);
      }
    }

    return {
      ok: true as const,
      reference,
    };
  });
