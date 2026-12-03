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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Serve the explicitly requested Vercel-portable store photos from `public/images`; normalize historical image URLs through `imagePath` so saved baskets, receipts and database rows remain compatible.
- Public catalogue reads live in `catalog.functions.ts`; detail pages and public lists use bounded reads through the publishable client so private access is not expanded.
- Favourites persist product IDs on the current device and fetch current products; reorder merges current prices and stock rather than trusting historical receipts.
- Item instructions are combined with the delivery note at checkout within its existing length limit, preserving the current order schema and payment flow.
- Only render factual catalogue/store data; do not invent deal expiry dates, freshness times, storage instructions or exact map coordinates.
- Use shared middleware created with `createMiddleware({ type: "function" })` in `functionMiddleware` to sanitize unexpected errors before serialization; preserve auth, private diagnostics and router control flow because request middleware is not type-compatible here.
- Keep product photograph source/licence records beside portable photos in `public/images/products/sources.json`; product types share photos only across pack variants because packaging/model accuracy requires owner-supplied photos.
- Select bounded related-product candidates from the current and complementary departments, deduplicated by product title so pack variants do not dominate recommendations.
- Keep home promotions in HomeCarousel using the existing Embla-based carousel and portable image paths; pause rotation on interaction and respect reduced motion for accessible, deployment-portable browsing.
- Derive checkout neighbourhood fees from existing delivery tiers; combine neighbourhood, street and landmark within the existing address limit, retaining a manual tier fallback for other areas without changing order storage or payments.
- Share receipts through a user-initiated prefilled WhatsApp link built from saved order values; opening the link does not send a message or prove receipt by staff.
