# Prompt: Build a pixel-faithful desktop clone of a marketplace "Seller Center" dashboard

> Paste everything below this line into your AI coding tool (Claude Code, Cursor, etc.).
> Before you start, put the 40 reference screenshots from `walmart-seller-center-screens.zip`
> into a `/reference` folder at the root of the project. Also copy the zip's `README.md` there.

---

## 0. Your role and the goal

You are a senior front-end engineer who builds pixel-accurate UI clones. Build the complete **front end**
of a marketplace seller dashboard ("Seller Center") for **desktop only**. Its look must be indistinguishable from the
reference screenshots in `/reference`. This is a front-end-only learning project. It has no real backend or
authentication, and all data is mock data from local files.

**Fidelity is the #1 requirement.** Match every spacing value, font size, font weight, colour, border radius, border
colour, shadow, icon size, icon position, text string, table column, tab label, count badge, empty-state illustration
position, and scroll behaviour you can see in the screenshots. If a screenshot and this prompt disagree, the
screenshot wins. Where a page or state is not in the screenshots, design it **only** from the patterns that do appear
in them (same shell, same components, same tokens). Never introduce a new visual style.

Before writing any page, open the matching screenshot(s) in `/reference` and study them. After building each page,
compare your render against the screenshot side by side (see §9) and fix every difference before moving on.

### Things to ignore in the screenshots
- The presenter's webcam box in the bottom-right corner of every image. Render whatever would normally sit behind it,
  continuing the visible pattern. For example, finish the table, card or button that is cut off.
- The Chrome browser frame, tabs, address bar, and Windows taskbar. Build only the web page itself.
- The mouse cursor and any hover tooltip that is clearly mid-interaction.

---

## 1. Tech stack (use exactly this)

- **Next.js (latest, App Router) + TypeScript + React**
- **Tailwind CSS**, with every design token from §3 defined in the Tailwind theme and as CSS variables.
  Don't scatter hard-coded hex values through components.
- **lucide-react** for icons. Pick the closest match to each icon in the screenshots, with stroke width 1.5–1.75
  and size 18–20px in the sidebar and 16px in buttons. Hand-draw an inline SVG only when no Lucide icon is close.
- **Recharts** for charts (Analytics, Payments, Performance, Advertising). Use the same tokens.
- Mock data in `/src/data/*.ts`, typed with TypeScript interfaces. Pages read data through small functions in
  `/src/lib/api.ts` (e.g. `getOrders()`), which return Promises, so a real API can replace them later.
- Client state: React state + URL search params for tabs, filters and pagination. No Redux.
- No component libraries (no MUI, no shadcn styling). Build every component yourself so it matches the screenshots.
- `next/font` for fonts (see §3.2).

Desktop only: set `min-width: 1280px` on `<body>` and design at a **1366×768** and **1440×900** viewport. Write no
mobile breakpoints and no hamburger menus. Wider screens let the content area grow, and the sidebar stays fixed.

---

## 2. Branding rule (important)

Read every brand-specific word or logo from **one file**, `/src/config/brand.ts`. Never hard-code it.

```ts
export const brand = {
  marketplaceName: "Marketly",          // appears wherever the marketplace name appears in the reference
  productName: "Seller Center",         // top-bar wordmark text
  fulfillmentShort: "MFS",              // reference shows a 3-letter fulfillment program acronym
  fulfillmentLong: "Marketly Fulfillment Services",
  adsBrand: "Marketly Connect",
  assistantName: "Marty",               // AI helper in the Help panel
  logo: "/brand/logo.svg",              // an ORIGINAL simple mark in the brand yellow (do not copy any real logo)
};
```

Make an original, simple logo mark (for example, a rounded yellow sunburst made of 4 dots) and a plain-text wordmark.
Everything else matches the reference exactly: colours, layout, typography and components. Where the reference shows
the marketplace's illustrated trucks, boxes or banners, draw simple original SVG illustrations in the same colours and
positions.

The login screen is a **demo screen**. Its fields accept any input, nothing is validated, stored or sent anywhere, and
"LOG IN" simply routes to `/home`. Add a small grey "Demo environment" caption under the card.

---

## 3. Design tokens

These were measured from the reference frames. Treat them as the source of truth, and refine them by eye against the
screenshots.

### 3.1 Colours

| Token | Hex | Where it's used |
|---|---|---|
| `--blue-600` primary | `#0053E2` | Primary pill buttons ("Upload Orders file", "Create plan", "Manage inventory", "Create a campaign", "Enroll items"), active tab underline, active sidebar text/icon, links on hover |
| `--blue-500` link | `#0071DC` | Text links, "Learn more", underlined actions, login "LOG IN" button (`#007CC8`), Seller Center wordmark |
| `--blue-50` | `#E9F1FD` | Info/tip banners, KPI icon circles, Home top band, "New" status pill bg |
| `--navy-900` | `#041E42` | Login left panel, dark promo heroes (Growth "Your business at its best") |
| `--yellow-400` | `#FFC220` | Brand accent, small badge on right edge, star ratings, sunburst logo |
| `--text-900` | `#2E2F32` | Headings, primary text |
| `--text-700` | `#46474A` | Body text, table cell text |
| `--text-500` | `#74767C` | Secondary text, subtitles, labels, placeholder text |
| `--text-400` | `#909196` | Disabled text, inactive tab text |
| `--border-200` | `#E3E4E5` | Card borders, table row dividers, input borders (inputs `#909196` on hover) |
| `--border-300` | `#BABBBE` | Outline-button borders |
| `--bg-page` | `#F8F8F8` | Content area background behind cards |
| `--bg-card` | `#FFFFFF` | Cards, top bar, sidebar, tables |
| `--green-600` | `#2A8703` | Positive numbers (`↑ 83.28%`, GMV values), "Success"/"Enrolled" check icons |
| `--green-50` | `#EAF3E6` | "Published"/"Success"/"Processed" pill background (text `#2A8703`) |
| `--yellow-50` | `#FFF5D9` | "Unpublished" pill bg (text `#995213`), warning banner bg (border-left `#FFC220`) |
| `--red-600` | `#DE1C24` | Negative totals (`-$22.46`), error text ("No disputes found…"), gauge "Poor", bell badge |
| `--red-50` | `#FCE8E8` | "Out of stock" pill bg (text `#DE1C24`) |
| `--grey-chip` | `#6D6E71` | Dark right-edge "Quick Learn" / "Feedback" vertical tabs (white text) |
| `--toast` | `#74767C` | Toast background (white text) |

### 3.2 Typography

The reference uses the marketplace's proprietary geometric sans. Use **"Figtree"** (Google Font via `next/font`) as
the closest free look-alike, with `system-ui` fallback. Antialiased. Weights: 400 / 600 / 700.

| Style | Size / line-height | Weight | Examples |
|---|---|---|---|
| Page H1 | 32 / 40 | 700 | "Orders", "Pricing insights", "WFS Inventory" |
| Hero H1 (marketing cards) | 34–36 / 44 | 700 | "Send your items to … today!", "Hooray! You have ad credit offers to claim" |
| Section H2 | 20 / 28 | 700 | "Grow your business", "Listing Issues", "Recent item reviews" |
| Card title | 16 / 24 | 700 | "Your current tier", "Payout Details" |
| KPI value | 22–28 / 32 | 700 | `$458.25`, `93.86%`, `0%` |
| Body | 14 / 20 | 400 | Table cells, descriptions |
| Small / label | 12 / 16 | 400 | KPI labels, timestamps, helper text |
| Sidebar item | 14 / 20 | 400 (active 600) | "Home", "Catalog" |
| Sidebar sub-item | 13 / 18 | 400 | "Unpublished Items" |
| Tab | 14 / 20 | 400 (active 700) | "Unshipped (1)" |
| Button | 14 / 20 | 700 | "Upload Orders file" |
| Table header | 13 / 18 | 700 | "Purchase order#" |

### 3.3 Spacing, radius, shadow

- 4px base grid. Card padding 24px, table cell padding 16px horizontal and 14px vertical, gap between cards 16–24px.
- Content area padding: 24px top, 32px left/right. Max content width: none (fills to the right edge minus 32px).
- Radius: cards 8px, inputs 4px, buttons fully rounded pill (9999px), status pills 4px, KPI icon circles 9999px.
- Card: 1px `--border-200` border **or** `0 1px 2px rgba(0,0,0,.08)` shadow. Check each screenshot, since most
  cards have a very soft shadow and no visible border.
- Button heights: primary/outline 36px (40px on page headers), small 32px. Horizontal padding 16–20px.
- Inputs: 40px tall, 1px `#909196` border, 4px radius, a search icon 16px inside on the left, placeholder `--text-500`.

---

## 4. Global shell (every page except Login and Account settings)

Build `/src/components/shell/*` once, and use it everywhere.

### 4.1 Top bar
- Fixed, height **56px**, white, a 1px bottom border `--border-200`, full width, z-index above the sidebar.
- Left: a 3×3 dot "app grid" icon (20px, grey) at 24px from the left, then the wordmark `brand.productName` in
  `--blue-500`, 18px/700, 16px gap.
- Right side, 16px apart, in this order: mail icon, bell icon with a red count badge ("35", 10px/700 white on
  `--red-600`, 16px circle, offset top-right), help (?) icon, settings gear, then an avatar (32px grey circle with a
  user glyph) with a ▼ caret. Icons are 20px and `--text-700`.
- Clicking the avatar opens the **Profile panel** (§4.4). Clicking ? opens the **Help panel** (§4.4). Clicking the bell
  opens a Notifications dropdown (design it from the same card/list patterns). Clicking the gear goes to `/settings`.

### 4.2 Left sidebar
- Fixed below the top bar, width **248px**, white, a 1px right border, and its own thin scrollbar.
- Item: 40px row, 24px left padding, 20px icon then 14px label, 12px gap. Hover bg `#F2F2F2`.
- Active main item: label and icon in `--blue-600`, label weight 600, icon filled/solid.
- When a section is active, its sub-items expand below it. Each sub-item is a 34px row indented to 52px, with a 6px
  hollow circle bullet (`--text-500`) and 13px text. The active sub-item has a filled `--blue-600` bullet and blue text.
- Pinned at the bottom: "Unlock" with a ⇤ icon. It toggles a collapsed 64px icon-only sidebar.
- The menu is exactly this (labels are verbatim; `{F}` = `brand.fulfillmentShort`):

```
Home
Catalog ─ Unpublished Items · Pending Review · Media Library · Activity Feed · GTIN Exemptions
Pricing ─ Automate pricing · Incentives · Promotions
Orders ─ Returns · Adjustments · Disputes · Claims
{F} ─ Inventory · Shipping Plans · Delivery Appointments · Removal Orders · Reports · Sales · Multichannel Orders
Payments ─ Transactions · Capital · Marketplace Wallet
Performance ─ Ratings and Reviews
Analytics ─ Search Insights · Reports
Growth ─ Assortment Growth · Exclusive Programs · Listing Quality · Pro Seller · Review Accelerator · Brand Manager
Advertising ─ Sponsored Search · Display and Brand Shop · Search Engine Marketing · Sales Rewards and Attribution
Apps ─ Connected Apps
```

### 4.3 Right-edge widgets (on every shell page)
- Two dark vertical tabs fixed to the right edge, vertically centred near the top third: **"Quick Learn"** (text
  rotated 90°, `--grey-chip` bg, white 12px/700, 32px wide × 88px tall, radius 4px on the left corners) and
  **"Feedback"** directly below. Between them sits a yellow 20px circle badge with "10". Clicking "Quick Learn" opens a
  slide-over with short tutorial cards. "Feedback" opens a small modal with a textarea.

### 4.4 Slide-over panels
- 380px wide, white, full height under the top bar, left border shadow, header row with a title and an ✕ button, and
  sections separated by 1px dividers.
- **Profile panel**: "Hi, {SellerName}", a "Markets" label, and a select showing a flag and "United States". It opens
  a list of "United States" (bold) and greyed "Add Canada / Add Mexico / Add Chile" with flags. Then links: "Account
  settings", "Switch account", "Log out". See `38_apps_connected_apps_markets_menu.jpg`.
- **Help panel**: rows with an icon, a bold title and a grey description. "{assistantName}" with a blue "New" chip
  ("Smart Assistant is now Marty, your instant AI-powered guide when you need it."), "Contact support", "Your cases",
  "Seller Guides". See `40_help_panel.jpg`.

---

## 5. Shared components (build these first, in `/src/components/ui`)

Match the screenshots that each component appears in.

1. `PageHeader`: H1, optional (i) icon, optional subtitle (14px `--text-500`), optional right-aligned link + outline
   button + primary button group. (`10_orders`, `09_pricing_insights`, `17_wfs_shipping_plans`)
2. `Button`: variants `primary` (blue filled pill), `outline` (white, 1px `--border-300`, dark text), `link`
   (underlined text), `icon`. Optional ▼ for dropdown buttons ("Bulk update ▼", "Add Media ▼").
3. `Tabs`: underline tabs with optional counts "Label (n)". Active is bold with a 3px `--blue-600` underline. A 1px
   divider runs under the whole tab row. Overflowing tabs scroll horizontally with ◂ ▸ arrows (`11_orders_returns`).
4. `KpiStrip`: one white card split by 1px vertical dividers into 4–5 cells. Each cell has an optional 36px
   `--blue-50` icon circle, a label with (i), a big value, and an optional green/red delta or helper text.
   Overflow scrolls horizontally with a thin scrollbar (`04_catalog_unpublished_items`).
5. `KpiCard`: separate rounded cards in a row (`16_wfs_inventory`).
6. `TableToolbar`: a field-select dropdown joined to a search input (shared border), then outline buttons
   "Filters" (sliders icon), "Sort", "Columns (n)" / "Configure (n)" (columns icon), "Download" (cloud icon),
   "Refresh". Applied filter chips sit below ("Active ✕").
7. `DataTable`: a checkbox column; sortable headers (↕ / ↓); a thumbnail cell (40px image + truncated two-line name);
   a copy-to-clipboard cell (Feed ID ⧉); a status-pill cell; a "…" actions menu; sticky header; horizontal scroll with
   a visible scrollbar; footer with "Items per page 25 ▼" and "1-1 of 1 ‹ ›".
8. `StatusPill`: variants published, unpublished, new, processed, outOfStock, inTransit (outline grey border),
   enrolled, success. Use the colours from §3.1.
9. `EmptyState`: a 168px circle illustration (`--blue-50` or brand-yellow circle with a simple SVG object), a bold
   18–20px title, a 14px grey hint, and an optional CTA. (`06_catalog_media_library`, `18_wfs_delivery_appointments`,
   `14_orders_claims`)
10. `Banner`: `info` (light-blue bg, (i) icon), `tip` (light-blue bg with a bulb icon, bold title, small text and a
    link, ✕ on the right), `warning` (cream bg, ⚠ icon, 4px left border), `notice` (white with a thick black left
    border, `04_catalog_unpublished_items`), and `feedback` (illustration + text + "Not right now" link + "Give
    feedback" outline button).
11. `PromoCard` / `HeroBanner`: the large marketing cards (`02_home_dashboard`, `15_wfs_overview`,
    `36_advertising_home`, `27_growth_success_hub`).
12. `ProductCarousel`: cards with title, item ID + copy icon, label/value rows, a "Customer Favorites" chip, an
    "Optimize" outline button, and round ‹ › arrows outside the track (`28_growth_top_items_to_optimize`).
13. `DonutGauge`: a semicircle-style ring, red filled portion, large % in the centre (`32_growth_listing_quality`).
14. `StarRating`, `Toast`, `Modal`, `Dropdown`, `DateRangeButton` (calendar icon + "Nov 30, 2025 - Dec 29, 2025"),
    `Skeleton` (grey loading bars like `22_payments_statements_top`), `Tooltip` (dark card with "Close" link,
    `16_wfs_inventory`).

Every component needs hover, focus-visible (2px blue outline offset), active and disabled states that fit the look.

---

## 6. Pages and routes

For every page: match the reference image(s) listed exactly. For pages marked **[design]**, there is no screenshot, so
build them strictly from the shared components and patterns above, with realistic mock data. They must look as if they
came from the same product.

| Route | Reference image(s) | Contents |
|---|---|---|
| `/login` | 01 | Split screen. Left 34% navy panel: logo + marketplace name in white, a phone mockup illustration, the title "Manage your business with {marketplaceName} Seller App.", a subtitle, a QR code placeholder and App Store / Google Play badges (generic). Right: a "English ▼" flag dropdown at the top right; a centred 375px card "Welcome!" with "Email or User ID", "Password" (eye toggle), a full-width "LOG IN" button, a "Forgot your Password?" link; footer links "Privacy Center \| Privacy Policy \| Contact Support". Demo only (see §2). |
| `/home` | 02 | Light-blue top band containing a tip bar ("Keep your price competitive for several items." + "Match prices" outline button), a KPI strip (Today's Orders, Unshipped Orders, Account Rating, Current Balance with icons). Above it **[design]** a greeting "Welcome back, {Name}!" + date. Below: "Grow your business", a 2-column grid of promo cards (big light-blue card "List customer favorites & get up to 100% off referral fees*!" + CTA; side cards "Accelerate your growth", "Sellers who accept … suggestions see an …"). **[design]** below: "Your tasks" list, "Sales overview" line chart (7/30 days), "Recent orders" mini-table, "Account health" card. |
| `/catalog` | 03 | Tip banner, tabs All / Unpublished (n) / Errors (0) / Drafts (0) / Published (21), toolbar (SKU select, search, Filters, Sort, Columns (8), Download view), table: checkbox, thumbnail + star badge, Item Name, SKU, Status, Price (USD), Business price, Actions "…". **[design]** "Add items ▼" primary button in the header (Single item / Bulk upload / Match existing). |
| `/catalog/items/new` **[design]** | — | Add-single-item form: stepper (Product type → Details → Images → Price & shipping), sectioned cards, inputs from §3.3, sticky footer with "Save as draft" and "Submit". |
| `/catalog/items/[sku]` **[design]** | — | Item detail/edit: header with image, title, SKU, status pill; tabs Overview / Content / Pricing / Inventory / Shipping; KPI strip (Views, Conversion, Price competitiveness, Listing quality). |
| `/catalog/unpublished` | 04 | Feedback banner, black-left-border notice, KPI strip (Unpublished Items 26, Unpublished Inventory 0, Unpublished Value $0, Appealed items → "View your cases"), "View unpublished items by issue" + Filters, "Listing Issues" table (Issue, Type, Unpublished value ↕, Customer F…, Items, Action). |
| `/catalog/pending-review` | 05 | H1 + subtitle, tabs WFS Compliance / Trust And Safety / Potential duplicates, explanatory paragraph, sub-tabs All (0) / Prohibited (0) / Action Needed (0) / In Review (0), GTIN select + long search + Download + Upload, an empty-state box illustration. |
| `/catalog/media-library` | 06 | H1, description, a big card with the 360° illustration, "Increase customer engagement with your products", hint, "Add Media ▼", "Learn more about adding rich media". |
| `/catalog/activity-feed` | 07 | Tabs Uploads / Downloads, search "Search by feed id", Filters, Configure, Refresh; table Date created ↓, SKU or file name, Feed ID (copy), Errors, Status pill "Processed", Feed type, Error report. |
| `/catalog/gtin-exemptions` | 08 | H1, description + "Set up an item with exemptions." link, a large card with a yellow-circle illustration, "Apply for GTIN exemptions", hint, **[design]** "Request exemption" button + "Your requests" table below. |
| `/pricing` | 09 | H1 "Pricing insights", subtitle, Reports outline + "Bulk update ▼". Tabs Item Insights / Historical Price Performance. KPI strip (Price competitiveness 93.86% ↑83.28%, Buy Box win rate 2.63% ↑1.6%, Repricer opportunities 0, Incentives eligible 0, Pricing rules violations 1). Tabs All (21) / Losing to External Competition (6) / Losing Buy Box (20) / Repricer opportunities (0) / Incentives eligible (0) / Pricing rules violations (1). Toolbar with "Customer Favorites ☆" toggle. Table: Item name ↕, Inventory ↕, Traffic ↕ ("Very high"), Current price, Competitor price, Buy Box price, Suggested price, Action "Edit price". |
| `/pricing/automate` **[design]** | — | "Automate pricing", tabs Strategies / Assigned items / Activity, a "Create strategy" primary button, strategy cards (Competitive price, Win Buy Box, Custom) each with a status pill, item count and "Edit". |
| `/pricing/incentives` **[design]** | — | KPI strip (Eligible items, Active incentives, Savings earned), info banner, table of incentive programs with "Opt in" outline buttons. |
| `/pricing/promotions` **[design]** | — | Tabs Active / Scheduled / Expired / Drafts; "Create promotion" button; table Promotion name, Type (Reduced price / Clearance / Rollback), Items, Start, End, Status pill. |
| `/orders` | 10 | Header with "Downloaded files" link, "Download Orders files ▼" outline, "Upload Orders file" primary. Tabs Unshipped (1) / Shipped (1006) / Canceled (61) / All (1068). Order # select + search "ex. 200013123915272", Filters, Columns (12). Table: Purchase order# (i) (underlined link), Ship by, Order#, Order date, Order total, Customer, Fulfillment, Status pill "New"; pagination footer. |
| `/orders/[po]` **[design]** | — | Order detail: breadcrumb "Orders › PO #…", header with status pill and actions "Ship order", "Cancel", "Print label"; 3 cards (Customer & shipping address, Order summary with totals, Shipping method/carrier); line-items table; activity timeline. |
| `/orders/returns` | 11 | H1, "View return insights" link, "Download" outline. Scrollable tabs Initiated (0) / Received (0) / Completed (106) / All (*). Rounded search pill "Search by Purchase order # ▼ Search here…", dropdown chips Date ▼, Initiated channel ▼, Return reason ▼, "More filters", a disabled download icon. Empty state with a green dinosaur-on-yellow-sun illustration (draw your own similar SVG). |
| `/orders/adjustments` | 12 | Small H1 "Adjustments (i)", full-width search "Enter PO or Customer Order Number", centred envelope illustration, "Search for an adjustment", hint. |
| `/orders/disputes` | 13 | H1 "Disputes (i)", "⤓ Download" link top right, tabs New (0) / In review (0) / Action needed (0) / Closed (2) / All (2), "Order # ▼" + search + Filters, red centred text "No disputes found in Action Needed status". |
| `/orders/claims` | 14 | H1 + subtitle "Here you can follow and manage all your Ship with … claims.", "Export Claims ▼" primary. Tabs Open (0) / Action needed (0) / Closed (1). Select "Claim number" (tall outlined) + search + pill dropdowns Reason ▼, Status ▼. Table header: Claim, Date, Purchase order, Tracking number, Reason, Customer name, Amount, Status, Actions. Mailbox illustration + "No claims yet". |
| `/fulfillment` | 15 | "Welcome to {F}, {Name}", hero card with title "{fulfillmentLong}", "Send your items to {F} today!", subtitle, "Send your inventory" primary + "How to send inventory to {F}" link, truck + delivery-person illustrations. "Add your details" row of cards (Contact, Returns, Billing) each with a green "✓ Success" chip and an outline button. **[design]** below: "Your {F} performance" KPI strip and "Recent shipments" mini-table. |
| `/fulfillment/inventory` | 16 | H1 "{F} Inventory", "Manage inventory ▼". 4 KPI cards (In-stock sales 0%, Sell-through rate 0.00, Aged units 0%, Unpublished units 0%) each with "No change compared to …". Tabs All items (21) / Out of stock and at risk (21) / Surplus and aged (0) / Unpublished items (0). Toolbar with Configure (9) and the dark tooltip "Configure which columns to display in your inventory table — Close". "13 results" + "Active ✕" chip. Table: Item name, SKU, Stock status ("Out of stock" pill), Daily sales (i) ↓, Daily units, Available, Inbound, Days of supply. |
| `/fulfillment/shipping-plans` | 17 | "Create plan" primary; tabs US domestic / US domestic drafts; filters Shipment ID ▼ + input, "Last 90 days ▼", "Status ▼", Download. A list of plan cards: "Plan ID: EVE-1765920755079" + "View plan" link, "In transit" outlined status top right, meta row "📅 Created: Dec 16, 2025 \| 📍 Ship from: …", an inner table (Shipment ID, Ship to, Carrier, Estimated delivery (i), Shipped units, Received units, Status). |
| `/fulfillment/appointments` | 18 | Tabs Scheduled / Unscheduled, open-box illustration, "No deliveries scheduled", hint. |
| `/fulfillment/removal-orders` | 19 | "Remove inventory" primary, KPI strip (In-stock sales, In-stock sales rate, Total potential sales, Lost sales, At-risk sales), date-range button + Download, table header (Removal order ID, Date created, Removal type, Units requested, Units removed), "No records found". |
| `/fulfillment/reports` | 20 | Sections "Sales" and "Growth", each a 2-column grid of report cards (document-with-check icon, bold title, description, "Download" outline button): Orders, Customer returns, Multi-box items; Growth: Item conversion, GMV penetration, **[design]** Inventory health, Storage fees. |
| `/fulfillment/sales` **[design]** | — | "{F} Sales", date-range button, KPI strip (GMV, Units sold, Orders, Avg. order value), a line chart (GMV by day), a table of top items. |
| `/fulfillment/multichannel` | 21 | Disabled-looking "Manage fulfillment" button + "Submission status" link, blue banner with an orange truck "Fulfill to multiple sales channels … Add sales channel", toolbar (Customer order # ▼, search, Filter, Configure (10), Download), header columns (Customer order #, Customer, Sales channel, Order date, Delivered by, Ship to, SKU, Qty, Tracking #, Status, Action), open-box empty state. |
| `/payments` | 22, 23 | "Statements". Card with "Select a statement ▼" + period, a "Payout Details" side card (label/value rows), a "Report an issue ↗" link, then breakdown sections "Sales" (Product price, Shipping, Net tax collected, Net commission, Net tax withheld, Total … funded savings (i), **Total**) and "Refunds" (same rows, a red negative total). Show the skeleton state for 600ms on first load, like image 22. |
| `/payments/transactions` **[design]** | — | Tabs All / Sales / Refunds / Adjustments / Fees; date range; search by PO; table Date, Transaction type, PO #, Description, Amount (green +/red −), Running balance; "Download report". |
| `/payments/capital` **[design]** | — | Hero card "Get funding to grow your business" (navy bg, white text, yellow accent), "Check offers" primary; 3 benefit cards; FAQ accordion. |
| `/payments/wallet` **[design]** | — | "Marketplace Wallet": balance KPI cards (Available, Pending, Reserved), "Transfer to bank" primary, linked bank account card (masked as ••••1234), activity table. |
| `/performance` **[design]** | — | "Performance" dashboard: an "Account rating" big score card (3.67 ★), a grid of metric cards (On-time delivery, Valid tracking rate, Cancellation rate, Return rate, Seller response rate), each with value, target, status pill (Meets / At risk) and a sparkline; a table of policy violations. |
| `/performance/ratings-reviews` | 24 | H1 "Ratings and Reviews", subtitle; tabs Item reviews (21) / {Brand} reviews (5); 2 cards "Positive topics" / "Negative topics" each with a "Last 12 months ▼" link-dropdown, star + count + topic label items, and an AI disclaimer line; "Recent item reviews" with tabs All / Positive (4) / Negative (7), search, Bookmarked, Topics, Customer Favorites, Filters, and a table (bookmark icon, Item, Item review as an underlined link, Rating, Date). |
| `/analytics` | 25 | H1 "Overview", uppercase tabs ACCOUNT SALES REPORT / ITEM SALES REPORT / SALES BY DEPARTMENT. Card with round icon buttons (gear, cloud download) + date-range pill; table Department, GMV Sales rank (i) ↕, GMV (i), GMV% (i) (green). **[design]** ACCOUNT SALES REPORT tab: KPI strip + area chart of GMV; ITEM SALES REPORT tab: item table. |
| `/analytics/search-insights` | 26 | H1, "Last updated … (Refreshes every 7 days)" top right, description + two links, "Catalog Performance" label + "Download Report" primary, toolbar (Item name ▼, search, Columns (6), Customer Favorites, Filters), table Image, Item name (underlined), Product Type, Impressions Rank, Clicks Rank, Added to Cart Rank, Sales Rank. Highlight the first row with a light-blue bg. |
| `/analytics/reports` **[design]** | — | Same pattern as image 20: report cards grouped by "Sales", "Inventory", "Advertising", "Payments", each with Download plus a "Recently requested" table (Report name, Requested on, Status pill, Download link). |
| `/growth` | 27, 28 | H1 "Growth with Success Hub", "Give us feedback" link; navy hero "Your business at its best" + links "How it works", "Dismiss" + illustration; "Top items to optimize" carousel (card format in image 28) with "Last updated at …"; "Optimize your catalog with bulk actions" list (**[design]** rows with icon, title, count chips, "Start" button). |
| `/growth/assortment` | 29, 30 | Banner with trophy icon "Get rewarded for listing new and/or optimizing existing Customer Favorite items" + "Review incentive eligibility" link; "Optimization recommendations…" 2 cards with product thumbnails and "See recommendations (2)" / "Optimize items (15)" buttons; "Curated Customer Favorites" card with tabs Similar to your items (1000) / Saved by you (0), table (Item name, Product category, Search keywords, No. of offers, Buy box price, Actions bookmark + wrench), "View recommendations"; "Expansion opportunities based on what's trending" 3 cards. |
| `/growth/exclusive-programs` | 31 | H1 + subtitle; 2 cards with logo tile, "Enrolled ✓" outline chip top right, title, description, link. **[design]** add 2 more not-enrolled programs with "Learn more" buttons. |
| `/growth/listing-quality` | 32 | Info banner + warning banner; "Listing quality" card with DonutGauge 46% + "Your listing quality is [Poor]" + learn-more text, and a "Listing score breakdown" table (Category, Score, Performance); "Items performance" card (Total items 20 \| Poor 15 \| Good 2 \| Excellent 3 with coloured left rules red/yellow/green and green "$69.44 Last 30-day GMV"); "Make bulk content improvements…" row with "Upload spreadsheet". **[design]** items table below. |
| `/growth/pro-seller` | 33 | Tip banner; tabs Overview / Pro Listings; "Your current tier" card (grey badge "Seller", Badged on, Orders in 90 days 504, Next badge cycle, Active for 136 days, trending icon "4/6 criteria met towards the next tier", "View metrics" outline); "Next tiers" card with Rising Seller (bronze), Advanced Seller (silver), Pro Seller (gold) badges. **[design]** "Your Rewards" and a criteria checklist table below. |
| `/growth/review-accelerator` | 34 | "Enroll items" primary, KPI strip (Catalog items 22, Average reviews per item 2493.083, Items with <15 reviews 1), a card with tab "Post-Purchase Reviews (0)" and a magnifier-question illustration. |
| `/growth/brand-manager` | 35 | H1 + "Become a registered brand owner on Brand Portal (i)" top right; 3 info cards with round icons; blue info strip "Please note: It may take up to 24 hours…"; search; table (Brand, Brand privileges, Scope of ownership, Registration status pill "Approved", Expiration date). |
| `/advertising` | 36 | "Create a campaign" primary; light-blue hero "Hooray! You have ad credit offers to claim" with "See offers" outline + illustration; product carousel with segmented progress tabs (Sponsored Search / Onsite Display / Brand Shop / Search Engine Marketing) and ← arrow; "{adsBrand}" card. **[design]** "Campaign performance" KPI strip + chart. |
| `/advertising/sponsored-search` **[design]** | — | First visit shows a welcome modal (illustration on a gradient, title, text, 3 dots, "Next" button), like the SEM pop-up seen in the video. Then: KPI strip (Ad spend, Impressions, Clicks, ROAS), tabs Campaigns / Ad groups / Keywords, campaign table (Name, Status toggle, Budget, Spend, Impressions, Clicks, CTR, ROAS). |
| `/advertising/display` **[design]** | — | Same layout with tabs Display campaigns / Brand Shop; Brand Shop tab shows a store-page builder preview card. |
| `/advertising/sem` **[design]** | — | Welcome modal "Welcome to Search Engine Marketing" (a person on a couch with products). Then a page with a hero "Reach shoppers on search engines", budget card, and a campaign table. |
| `/advertising/sales-rewards` **[design]** | — | Welcome modal "Welcome to {marketplaceName} Sales Rewards and Attribution" ("Create links to share your products and get up to 10% cash back…"). Then: "Rewards earned" KPIs, "Create link" primary, a table of links (Product, Link, Clicks, Sales, Reward). |
| `/apps` | 37 | H1 "App Listings", subtitle, a grey info strip "Currently available only for the US market…", search "Search apps" + "Select an app category ▼", "Popular with {marketplaceName} sellers" 2-column grid of app cards (logo tile, name, rating ★ (count), 2-line description, "Connect" outline + "Learn more" link). Use invented app names and simple generated logos. |
| `/apps/connected` | 38 | "Connected apps", subtitle with "Developer Portal." link, "No Apps connected." |
| `/settings/*` | 39 | Separate full-screen layout. A blue 56px header bar with centred white "Account" and an ✕ on the right (back to `/home`). Left settings nav (248px): "Hi {Name}", partner ID + copy icon, green "Active" chip; groups: **Account** (My Profile, Notification Settings, Health and Compliance), **Partner Profile** (Company Info, Manage Contacts, Taxes, Business Information), **Shipping Profile** (Seller Fulfillment, Shipping Info, Simplified Shipping Settings, Shipping Templates, Ship with {marketplaceName}, Multichannel Setup, Returns, {marketplaceName} Imports), **Administrator Options** (People and Permissions, Approvals), **Financial Settings** (Billing Details, Payment Info, Marketplace Wallet). Active item: blue left bar + light bg. My Profile page: profile card (avatar, name, Email, Phone "Not added yet", Edit link), "Account" card with label/value/Edit rows, a right "About my profile" card with ✓ bullets. Build every other settings sub-page **[design]** in the same card + label/value/Edit-row pattern. "People and permissions" shows a search + Filters and a padlock illustration. |
| `*` 404 **[design]** | — | Empty state inside the shell: "We can't find that page" + "Go to Home". |

**Loading and error states [design]:** every data page shows grey skeleton bars (image 22 style) while its mock
Promise resolves (300–600ms artificial delay). Add one helper to simulate an error that shows the dark-grey bottom
toast "Cannot connect to our server. Please try again later. ✕" (image 23).

---

## 7. Mock data

Create realistic, consistent mock data and reuse it across pages, so numbers match everywhere:

- 21–25 catalog items with grocery and household names like in the screenshots (gift wrap tape, herbal tea, grated
  cheese, protein treats, popcorn, cocoa powder, candy, dog toy, bouillon, tissues…). Each has a SKU (e.g. "Habiyan-22"),
  price, status, inventory, traffic level, images (use simple coloured placeholder product SVGs, not real product photos).
- ~1068 orders, generated with a deterministic seeded generator: 1 unshipped, 1006 shipped, 61 canceled.
- Seller: name "Hamxa", partner ID, account rating 3.67, balance $458.25.
- Shipping plans, reviews (21 item reviews), departments with GMV, statements with the Sales/Refunds rows shown.
- Dates are in Dec 2025 like the reference.

---

## 8. Interactions

- Sidebar navigation uses Next.js `<Link>`, and the active state comes from the current pathname.
- Tabs, search, filters, sort and pagination really filter the mock data, and are kept in the URL.
- Checkbox select-all and row select show a bulk-action bar above the table ("n selected", action buttons).
- "…" row menu: dropdown with 3–4 actions (View, Edit, Duplicate, Retire).
- Copy icons copy to the clipboard and show a toast "Copied".
- Dismiss ✕ on banners hides them and remembers that in `localStorage`.
- Carousels scroll by one card. Modals trap focus and close on Esc or a backdrop click.
- Transitions: 150ms ease for hovers; slide-overs slide in from the right in 200ms.

---

## 9. Fidelity workflow (do this for every page)

1. Before coding a page, describe in a short checklist what you see in its reference image: layout regions, every text
   string, each component, and approximate pixel sizes.
2. Build the page.
3. Install Playwright as a dev dependency and write `scripts/snap.ts`. It opens each route at a **1366×768**
   viewport and saves `snapshots/<route>.png`.
4. Compare each snapshot against its `/reference` image: header height, sidebar width, H1 position, card positions,
   font sizes, colours, table column order and widths, and spacing. List the differences, fix them, and re-snap until
   they match. Ignore only the webcam box and the browser chrome.
5. Only then move to the next page.

---

## 10. Build order

1. Project setup, tokens (Tailwind theme + CSS variables), fonts, `brand.ts`.
2. Shell: top bar, sidebar (with all routes), right-edge widgets, slide-over panels.
3. UI components from §5, plus a `/dev/components` page that shows every component and state.
4. Pages in the order of the screenshots (01 → 40), then all **[design]** pages.
5. Loading, empty and error states; final snapshot pass over every route.

## 11. Definition of done

- Every route in §6 exists, is reachable from the sidebar or panels, and renders without console errors.
- Side by side at 1366×768, each page matches its reference screenshot in layout, spacing, type and colour.
- **[design]** pages are indistinguishable in style from the referenced pages.
- No brand-specific text or logo is hard-coded outside `brand.ts`.
- `npm run build` passes, with no TypeScript errors and no ESLint errors.

Start with step 1. Report briefly after each step, and continue without waiting unless something is truly ambiguous.
