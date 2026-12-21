import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

import type { Database } from "@/integrations/supabase/types";
import { SERVICES, type Service } from "@/content/site";
import { POSTS } from "@/content/blog";

export const readContent = createServerFn({ method: "GET" })
  .inputValidator((data) =>
    z
      .object({
        kind: z.enum(["service", "blog"]),
        slug: z.string().optional(),
      })
      .parse(data)
  )
  .handler(async ({ data }) => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;

    const client = createClient<Database>(
      process.env["SUPABASE_URL"]!,
      key,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
        global: {
          fetch: (input, init) => {
            const headers = new Headers(init?.headers);

            if (
              headers.get("Authorization") === `Bearer ${key}` &&
              key.startsWith("sb_")
            ) {
              headers.delete("Authorization");
            }

            headers.set("apikey", key);

            return fetch(input, {
              ...init,
              headers,
            });
          },
        },
      }
    );

    let query = client
      .from("site_content")
      .select(
        "slug,title,summary,body,image,image_alt,photo_source,created_at"
      )
      .eq("kind", data.kind)
      .eq("published", true)
      .order("created_at", { ascending: false })
      .order("id")
      .limit(50);

    if (data.slug) {
      query = query.eq("slug", data.slug);
    }

    const { data: rows, error } = await query;

    if (error) {
      throw new Error(
        "Website content could not be loaded. Please try again."
      );
    }

    return rows ?? [];
  });

export const servicesOptions = () => ({
  queryKey: ["services"],
  queryFn: async (): Promise<Service[]> => {
    const rows = await readContent({ data: { kind: "service" } }).catch(
      () => []
    );

    /*
     * The service copy in src/content/site.ts is the approved source of truth.
     * In particular, keep the service descriptions, included items and FAQs
     * exactly as supplied in the approved website content document.
     *
     * Supabase rows with matching slugs must not overwrite that approved copy.
     * Additional published services that are not already in SERVICES can still
     * be appended from Supabase.
     */
    const additionalServices: Service[] = rows
      .filter((row) => !SERVICES.some((service) => service.slug === row.slug))
      .map((row) => ({
        slug: row.slug,
        title: row.title,
        summary: row.summary,
        intro: row.body.split("\n\n").filter(Boolean),
        image: row.image,
        imageAlt: row.image_alt,
      }));

    return [...SERVICES, ...additionalServices];
  },
});

export const postsOptions = () => ({
  queryKey: ["posts"],
  queryFn: async () => {
    const rows = await readContent({ data: { kind: "blog" } }).catch(() => []);

    return [
      ...POSTS.map((post) => {
        const row = rows.find((item) => item.slug === post.slug);

        return row
          ? {
              ...post,
              title: row.title,
              excerpt: row.summary,
              image: row.image || post.image,
              imageAlt: row.image_alt || post.imageAlt,
              blocks: row.body
                .split("\n\n")
                .filter(Boolean)
                .map((text) => ({ t: "p" as const, text })),
            }
          : post;
      }),
      ...rows
        .filter((row) => !POSTS.some((post) => post.slug === row.slug))
        .map((row) => ({
          slug: row.slug,
          title: row.title,
          excerpt: row.summary,
          image: row.image,
          imageAlt: row.image_alt,
          category: "From our team",
          minutes: Math.max(
            1,
            Math.ceil(row.body.split(/\s+/).length / 200)
          ),
          date: row.created_at.slice(0, 10),
          blocks: row.body
            .split("\n\n")
            .filter(Boolean)
            .map((text) => ({ t: "p" as const, text })),
          cta: {
            text: "Let us be your hands back home.",
            label: "Request a Service",
          },
        })),
    ];
  },
});
