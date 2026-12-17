import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type Block } from "@/content/blog";
import { DISCLAIMER, EMAIL } from "@/content/site";

import { postsOptions } from "@/lib/content.functions";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params, context }) => {
    const posts = await context.queryClient.ensureQueryData(postsOptions());
    const post = posts.find(p => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} — Roots & Runs` },
            { name: "description", content: loaderData.excerpt },
            { property: "og:title", content: loaderData.title },
            { property: "og:description", content: loaderData.excerpt },
            { property: "og:type", content: "article" },
            { name: "twitter:card", content: "summary_large_image" },
          ],
        }
      : {
          meta: [
            { title: "Post not found — Roots & Runs" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: PostPage,
  notFoundComponent: PostMissing,
  errorComponent: PostError,
});

function Shell({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-forest-deep text-cream">
      <div className="mx-auto max-w-3xl px-5 pb-28 pt-44 md:px-12">
        <h1 className="font-display text-5xl font-medium">{title}</h1>
        <p className="mt-4 text-cream/80">{text}</p>
        <Link to="/blog" className="btn btn-gold mt-8">
          Back to the blog
        </Link>
      </div>
    </section>
  );
}

function PostMissing() {
  return <Shell title="We could not find that post." text="It may have been moved or renamed." />;
}

function PostError({ error }: ErrorComponentProps) {
  console.error(error);
  return <Shell title="This post didn’t load." text="Please try again in a moment." />;
}

function BlockView({ block }: { block: Block }) {
  switch (block.t) {
    case "p":
      return <p>{block.text}</p>;
    case "h":
      return (
        <h2 className="!mt-12 font-display text-3xl font-medium text-forest md:text-4xl">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul>
          {block.items.map((it) => (
            <li
              key={it}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4 border-t border-forest/15 py-3"
            >
              <span aria-hidden className="block h-px w-5 -translate-y-1 bg-gold-deep" />
              {it}
            </li>
          ))}
        </ul>
      );
    case "story":
      return (
        <div className="!my-12 space-y-5 border-l-2 border-gold bg-card p-7 font-display text-2xl leading-snug text-forest md:p-10 md:text-[1.7rem]">
          {block.paras.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      );
    case "sign":
      return (
        <p className="font-display text-3xl italic text-forest">
          {block.lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
      );
    case "panel":
      return (
        <div className="!my-12 bg-forest p-7 text-cream md:p-10">
          <p className="font-display text-2xl leading-snug">{block.title}</p>
          <ul className="mt-5">
            {block.items.map((it) => (
              <li key={it} className="border-t border-cream/20 py-3 text-base">
                {it}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base italic text-cream/80">{block.after}</p>
        </div>
      );
  }
}

function PostPage() {
  const post = Route.useLoaderData();
  return (
    <article>
      <header className="bg-forest-deep text-cream">
        <div className="hero-rise mx-auto max-w-4xl px-5 pb-16 pt-36 md:px-12 md:pb-20 md:pt-48">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cream/70 hover:text-gold"
          >
            <ArrowLeft className="size-3.5" /> Blog
          </Link>
          <p className="eyebrow mt-8 text-gold">{post.category}</p>
          <h1 className="mt-5 font-display text-5xl font-medium leading-[1.04] md:text-7xl">
            {post.title}
          </h1>
          <p className="mt-6 text-cream/75">
            By Ethel Andere, Founder · {post.date} · {post.minutes} min read
          </p>
        </div>
      </header>

      <div className="mx-auto -mt-0 max-w-5xl px-5 md:px-12">
        <div className="aspect-[16/9] overflow-hidden bg-forest-deep">
          <img
            src={post.image}
            alt={post.imageAlt}
            width={1920}
            height={1080}
            fetchPriority="high"
            className="size-full object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-6 px-5 py-16 text-lg leading-relaxed text-foreground/85 md:px-12 md:py-24">
        {post.blocks.map((b, i) => (
          <BlockView key={i} block={b} />
        ))}

        <div className="!mt-16 border border-forest/25 p-8 md:p-10">
          <p className="font-display text-3xl leading-snug text-forest">{post.cta.text}</p>
          <Link to="/contact" className="btn btn-gold mt-6">
            {post.cta.label} <ArrowRight />
          </Link>
        </div>

        <div className="!mt-12 border-t border-forest/20 pt-8 text-base">
          <p className="font-display text-2xl text-forest">Written by Ethel Andere</p>
          <p className="text-muted-foreground">
            Founder, Roots &amp; Runs. Questions? Write to{" "}
            <a href={`mailto:${EMAIL}`} className="text-forest underline underline-offset-4">
              {EMAIL}
            </a>
            .
          </p>
          <p className="mt-6 text-sm italic text-muted-foreground">{DISCLAIMER}</p>
        </div>
      </div>
    </article>
  );
}
