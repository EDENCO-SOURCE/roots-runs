import { z } from "zod";

// Shared by the request form and the server function that stores it.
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
  budget: z.string().trim().max(120),
  details: z.string().trim().max(2000),
  consent: z.literal(true, "Please confirm before sending."),
}).superRefine((v, ctx) => {
  if (v.replyBy === "whatsapp" && !/^\+[1-9]\d{7,14}$/.test(v.whatsapp.replace(/[\s()-]/g, ""))) {
    ctx.addIssue({ code: "custom", path: ["whatsapp"], message: "Enter a valid WhatsApp number with country code, for example +14165550123." });
  }
});

export type RequestInput = z.infer<typeof requestSchema>;
