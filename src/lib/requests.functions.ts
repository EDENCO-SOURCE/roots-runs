
import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { requestSchema } from "./request-schema";

export const submitRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => requestSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );

    // Save the request in Supabase first.
    const { data: saved, error } = await supabaseAdmin
      .from("support_requests")
      .insert({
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
      })
      .select("reference")
      .single();

    if (error || !saved) {
      console.error("Support request save failed:", error?.message);
      return { ok: false as const };
    }

    // Send the notification email.
    try {
      const apiKey = process.env['RESEND_API_KEY'];
      const fromEmail = process.env['RESEND_FROM_EMAIL'];

      if (!apiKey || !fromEmail) {
        throw new Error("Email environment variables are missing.");
      }

      const resend = new Resend(apiKey);

      const { error: emailError } = await resend.emails.send({
        from: `Roots & Runs <${fromEmail}>`,
        to: ["hello@rootsnrunsconcierge.africa"],
        replyTo: data.email,
        subject: `New Service Request: ${data.service}`,
        text: `
New service request received.

Reference: ${saved.reference}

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
Preferred timing: ${data.timing || "Not specified"}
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

    return {
      ok: true as const,
      reference: saved.reference,
    };
  });
