import { createServerFn } from "@tanstack/react-start";
import { requestSchema } from "./request-schema";

// Public form: anyone may send a request, nobody may read them back.
export const submitRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => requestSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: saved, error } = await supabaseAdmin.from("support_requests").insert({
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
    }).select("reference").single();
    if (error) {
      console.error("support_requests insert failed", error.message);
      return { ok: false as const };
    }
    if (!saved) return { ok: false as const };
    return { ok: true as const, reference: saved.reference };
  });
