
import { z } from "zod";

// Shared by the request form and server function.
export const requestSchema = z.object({
  fullName: z.string().trim().min(2, "Please tell us your name.").max(120),
  country: z.string().trim().min(2, "Please tell us where you live.").max(80),
  email: z.email("Please enter a valid email address.").max(200),
  whatsapp: z.string().trim().max(40),
  website: z.string().max(0, "Please leave this field empty.").default(""),
  replyBy: z.enum(["email", "whatsapp"]),
  whoToVisit: z.string().trim().min(2, "Please tell us who or what this is for.").max(200),
  location: z.string().trim().min(2, "Please tell us where in Kenya.").max(200),
  service: z.string().trim().min(2, "Please choose a service.").max(80),
  timing: z.string().trim().max(200),
  preferredDate: z.string().optional().default(""),
  preferredTime: z.string().optional().default(""),
  budget: z.string().trim().max(120),
  details: z.string().trim().max(2000),
  consent: z.literal(true, "Please confirm before sending."),
}).superRefine((v, ctx) => {
  if (
    v.replyBy === "whatsapp" &&
    !/^\+[1-9]\d{7,14}$/.test(v.whatsapp.replace(/[\s()-]/g, ""))
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["whatsapp"],
      message: "Enter a valid WhatsApp number with country code, for example +14165550123.",
    });
  }

  if (Boolean(v.preferredDate) !== Boolean(v.preferredTime)) {
    ctx.addIssue({
      code: "custom",
      path: ["preferredDate"],
      message: "Please select both a preferred date and time, or leave both empty.",
    });
  }

  if (
    v.preferredDate &&
    !/^\d{4}-\d{2}-\d{2}$/.test(v.preferredDate)
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["preferredDate"],
      message: "Please select a valid date.",
    });
  }

  if (
    v.preferredTime &&
    !/^([01]\d|2[0-3]):[0-5]\d$/.test(v.preferredTime)
  ) {
    ctx.addIssue({
      code: "custom",
      path: ["preferredTime"],
      message: "Please select a valid time.",
    });
  }
});

export type RequestInput = z.infer<typeof requestSchema>;
