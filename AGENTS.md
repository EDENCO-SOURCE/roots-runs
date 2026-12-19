<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All site wording lives in `src/content/` (site.ts, blog.ts); routes and components only lay it out. Why: the owner's copy is edited in one place.
- Use only source-verified photography, with origins recorded in `src/assets/PHOTO_SOURCES.md`; all media are plain files in `src/assets/`, never Lovable asset pointers. Why: no AI-generated images; the owner deploys on Vercel.
- Reserve each photograph for one placement across the site; service previews and blog indexes use text, not duplicated detail-page photos. Why: the owner prohibits repeated images.
- Brand colours, fonts, button and motion classes are tokens/classes in `src/styles.css`; flat colours only and `--radius` stays 0. Why: no gradients, sharp edges.
- Shared page furniture is in `src/components/site/`; header and footer are mounted once in `src/routes/__root.tsx`, and secondary page introductions use bright backgrounds with forest-coloured text. The homepage header is transparent over the video with cream lettering; its mobile menu stays opaque for readability.
- The homepage uses one edge-to-edge family video with a pause control, unboxed cream text and a flat translucent overlay for contrast and plain service cards; do not reintroduce rotating slides or multi-panel navigation. Why: the owner wants the simple, photo-led pattern of the reference sites.
- The request form validates with `src/lib/request-schema.ts` and saves through `src/lib/requests.functions.ts` into `support_requests`, which has no public read access.
