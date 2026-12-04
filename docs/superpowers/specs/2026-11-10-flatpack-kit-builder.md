# Flat pack kit builder: assessment and MVP

**Date:** 2026-11-10
**Page:** `/build-your-kit`


> **Update (Dec 2026): renamed to DIY drawer systems.** Keyword research showed nobody searches for "flat pack" kits; they search for drawers and drawer systems (e.g. "4wd drawers" 1,300/mo, "4wd drawer system" 590/mo). The page is now **/diy-drawer-systems** (old /build-your-kit redirects), branded **DIY Kits / DIY Drawer Systems**, linked from the main menu and a **DIY Kits** button in the home hero. Builder changes: fridges are Bushman only (with a "Why only Bushman?" explainer), the drawer fridge is "Drawer fridge 30L", the folding table always comes with the table cubby, step 3 asks how they want it (they build it, or we build it, both shipped) and **how they'll power the fridge** (12V not included / 12V parts shipped / 12V built into the kit, at extra cost), shows build time and delivery, takes one Google-filled delivery address (street + suburb fallback until the key is set) and "How did you hear about us?"; timeline, budget and notes are gone.

## The opportunity

Wagons (80, 100, 200, 300 Series, Prados, Patrols, Everest, MU-X) are most of our fit-out work. A flat pack DIY kit opens that up to people who can't get to the Gold Coast or don't want to pay for workshop labour. Our build and install service and our 12V work become add-ons.

Why people pay for a kit instead of doing it from scratch:

- **Design.** Weeks of measuring and sketching, and they still get it wrong. We design it in 3D.
- **Cutting.** A panel saw or circular saw gives rough edges and joins that don't line up. Ours are CNC cut, numbered and pre-drilled.
- **Materials.** Picking ply, slides and hardware is guesswork for them. Ours are already dialled in.
- **Floor mounting.** Drilling the floor blind risks fuel tanks, brake lines and wiring. Our vehicle-specific floor template takes the risk out. This is the strongest point and should be front and centre in marketing.

## Design IP: what we never expose

**Decision:** nothing customer-facing exposes our Fusion files or lets someone reverse engineer a Bush Bound design.

- The 3D preview is a **stylised look-alike** built from simple boxes in the browser: green fronts, birch edges, finger-pull notches, paddle latches, carpet tops, a fridge tower, side panels with fittings. It's generated from rounded, approximate proportions (`src/lib/kit-builder/engine.ts`), **not** from Fusion. No CAD, STEP, GLTF or STL file is loaded or served, and there's no export button.
- Customer-facing copy never states panel, drawer or cut dimensions. It describes what's in the layout and why.
- Nothing Fusion-related goes in the order flow. The staff email is a plain summary of the customer's answers and add-ons. Luke designs from that in Fusion as normal.
- `engine.ts` ships to the browser, so it must never contain real CAD dimensions, joinery or cut lists. There's a warning at the top of the file.

## What this PR ships (MVP)

An options-first builder: customers pick what they want, watch it build in 3D and get a price **range** before asking for an official quote.

1. **Steps.** A second lead-gen flow alongside Get a Quote (it may replace it, depending on how it performs):
   - **Step 1, build your fit-out:** the wagon base kit in 3D with Open/Close, and every option on one page. Fridge: upright 65L (preselected, cabinet on the right), upright 85L or "Drawer fridge cavity*" (built to suit a 30L drawer fridge, on the left; the footnote says we'll confirm it fits their fridge). Foldable table storage isn't offered with the drawer fridge cavity: that cabinet is taller, which would leave dead space above the table (Luke). The option shows as unavailable, and the server drops it too. Options: sliding bed, pull-out table (built into the bottom of the left drawer, or the next drawer along with the drawer fridge), foldable table storage. Nothing extra is pre-ticked. Finish: black honeycomb (standard), green laminate or timber grain laminate (horizontal grain), on every seen face: drawer fronts, cubby door, front and outer faces of the side panels, and both fridge cabinet gables. Marine carpet (grey or navy) isn't offered in this flat pack form, since it's only done on workshop installs; the 3D, pricing and engine still support it for later. For the fridge, the bed and the table cubby the customer also picks **included** (we supply the fridge, the folding mattress, the Bush Bound folding table) or **cabinetry only** (they've already got one or will buy it). "Bed only" takes the mattress out of the 3D model. Then Next.
   - **Step 2, your details:** name, email, mobile (same AU mobile rule as the quote form) and vehicle (or make and model). The lead is saved here (`/api/kit-lead`, status `kit-started`, Notion lead), so we keep it even if they drop off.
   - **Step 3, almost done:** how they want it (this form is flat pack only: "Flat pack, delivered to me" or "Build it, then ship it to me"; workshop installs go through Get a Quote), an ordering box (full payment up front once the design and exact price are confirmed, made in 2 to 4 weeks, delivered in 3 to 5 days, with a "rough estimates" note), delivery address (street address plus suburb/postcode, both required; the street field gives Google address suggestions once `PUBLIC_GOOGLE_MAPS_API_KEY` is set, and picking one fills the suburb, state and postcode; the suburb lookup is the same list as the quote form. There's no D1 column for the street yet, so it goes in the summary/wishlist and the Notion Location), timeline, budget, how they heard about us and notes. This sends the request (`/api/kit-builder`) and updates the step 2 lead to `kit-request`.
   - **Sent:** their kit, the price range, the ordering steps and what we'll quote on (with what's included and what isn't). **Start another build** starts a new one (Back still returns to the last step).
   - **Not asked yet:** 12V and 240V. The code is still there (`HIDDEN_QUESTIONS` in `src/data/kit-builder.ts`), and the notes prompt covers them for now.
   - On phones the steps take the whole screen. A slim bar fixed to the bottom shows the price range and **View in 3D**, which opens the model full-screen (Open, Reset, Done). The 3D model only loads the first time they open it. Desktop keeps the model pinned beside the steps.
2. **3D preview** in the Bush Bound look: black honeycomb birch ply with birch edges, full-overlay fronts that fill each column (no carcass frame showing), laminate on every seen face (board edges always stay birch ply, whatever the finish), and marine carpet tops for installed builds. **Open** slides the drawers out as open trays, swings the upright fridge door and the table cubby door, sets up the Bush Bound table beside the car, slides the pull-out bed out and unfolds the mattress. **Close** reverses it all.
3. **No public pricing.** Prices live only in `src/lib/kit-builder/pricing.server.ts`, which runs on the server. The page asks `/api/kit-estimate` for a bracket: under $5k, $5k to $10k, $10k to $15k, $15k to $30k, $30k to $50k, or $50k+. The builder shows nothing more precise than that. The full itemised internal price goes only to the staff email. A production build check confirms no prices are in the client JavaScript.
4. **Quote request:** D1 (`quotes`, including suburb, state, postcode, timeline, budget and referral), Notion lead, staff email (picks, included or not, internal pricing, and the bracket the customer saw), and a customer confirmation with the bracket and how ordering works.

Browser-side option names and copy live in `src/data/kit-builder.ts` (no prices in there).

## Before launch: must do

- [ ] **Set real prices** in `src/lib/kit-builder/pricing.server.ts`. They're placeholders, including the new folding mattress and Bush Bound table lines. Never move them into a file a page imports.
- [ ] **Google address suggestions:** create a browser key with the Places API (New) enabled, restricted to bushbound.au and the workers.dev preview, and set it as `PUBLIC_GOOGLE_MAPS_API_KEY` in the Cloudflare build variables. Without it the street field is a plain typed field.
- [ ] **Confirm ordering terms** (`ORDERING` in `src/data/kit-builder.ts`): full payment up front, made in 2 to 4 weeks, delivered in 3 to 5 days.
- [ ] **Exact fridge models** to replace the guessed sizes in `FRIDGES`.
- [ ] **Vehicle measurements** in `VEHICLES`. These now drive the layout directly, since customers no longer enter them.
- [ ] **Where the air compressor goes.** It's been taken out of the builder until we know its real spot.
- [ ] **12V/240V sizing questions** (what they want to run) for the next phase.
- [ ] **Add a "Flatpack Kit" option** to the Notion Type select if the integration can't create it.

## Next phases

**Phase 2: real checkout**
- Stripe Checkout for full payment once the design and exact price are confirmed (a payment link sent with the official quote to start). Stripe Checkout and webhooks work fine on Cloudflare Workers using `fetch`, no Node SDK needed.
- A dedicated `kit_orders` table (answers JSON, recommendation JSON, Stripe session or payment IDs, status: `requested → deposit_paid → design_sent → approved → cutting → shipped`). **This needs a numbered migration and `db:migrate:remote` before push**, per CLAUDE.md.
- Freight quote by postcode (flat rate by zone to start).

**Phase 3: AI advisor**
- A "talk it through" chat on the page using Claude through a Worker endpoint. It would use the same engine as a tool (it can set answers and the model updates live) and our FAQ and product data as context. Customers ask things like "will a 75L fridge fit beside drawers in my GU?" in plain English.
- Photo upload of the cargo area (R2 storage) so the AI and Luke can spot aftermarket gear, cargo barriers or a dual battery already fitted.

**Phase 4: more kits and upsells**
- Recommended product links (AeroPress, Bushman fridges, Victron) with affiliate tracking or sold as add-ons.
- Utes and canopies, Troopy, vans.

## Known gaps

- The local D1 has drifted from production (no `status`, `wishlist` or `budget` columns locally), so quote and kit submissions log a D1 error in `npm run dev`. That's not new. Production has those columns. A baseline migration to bring the migration history in line with prod would fix local dev.
- The preview is deliberately indicative: simple boxes, no joinery, not to scale. The copy says so.
