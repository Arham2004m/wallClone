# Walmart Seller Center – frontend reference (from the YouTube video)

All 40 images here are frames from the video "Walmart Seller Center Complete Overview | Full Tutorial for Beginners 2025"
(https://youtu.be/7-vAzpt7JoQ). The only changes are trimmed black side bars. The presenter's webcam sits in the
bottom-right corner of every frame because it is part of the video.

## Global layout (same on every page)

- **Top bar (white, about 52px):** a 3x3 "app grid" icon, then "Seller Center" in blue. On the right: mail, notifications bell
  with a red count badge, help (?), settings (gear), and an avatar with a dropdown caret.
- **Left sidebar (about 230px, white, scrolls on its own):** an icon and label for each main section. The active section is
  blue with a filled icon. Its sub-pages open as an indented list with small circle bullets, and the active sub-page gets
  a filled blue bullet and blue text. "Unlock" (collapse sidebar) is pinned at the bottom.
  - Home
  - Catalog: Unpublished Items, Pending Review, Media Library, Activity Feed, GTIN Exemptions
  - Pricing: Automate pricing, Incentives, Promotions
  - Orders: Returns, Adjustments, Disputes, Claims
  - WFS: Inventory, Shipping Plans, Delivery Appointments, Removal Orders, Reports, Sales, Multichannel Orders
  - Payments: Transactions, Capital, Marketplace Wallet
  - Performance: Ratings and Reviews
  - Analytics: Search Insights, Reports
  - Growth: Assortment Growth, Exclusive Programs, Listing Quality, Pro Seller, Review Accelerator, Brand Manager
  - Advertising: Sponsored Search, Display and Brand Shop, Search Engine Marketing, Sales Rewards and Attribution
  - Apps: Connected Apps
- **Right edge:** two dark vertical tabs, "Quick Learn" and "Feedback", plus a small yellow circular badge.
- **Content area:** light grey background with white rounded cards. Each page starts with a large bold H1 and a grey
  subtitle, and the main action is a blue pill button at the top right (e.g. "Create plan", "Upload Orders file").

## Recurring components

- **KPI strip:** a white card split into 4–5 columns, each with a small label and (i) icon above a big bold number,
  sometimes with a green ↑ change (Home, Pricing, WFS Inventory, Removal Orders, Review Accelerator).
- **Tabs with counts:** e.g. "Unshipped (1) | Shipped (1006) | Canceled (61) | All (1068)". The active tab is bold with a
  blue underline.
- **Table toolbar:** a field dropdown (SKU / Order # / GTIN), a search input with a magnifier, and outline buttons for
  "Filters", "Sort", "Columns (n)", "Configure (n)" and "Download".
- **Data table:** checkbox column, thumbnail plus truncated item name, and status pills (green "Published",
  orange "Unpublished", blue "New", red "Out of stock", grey "Processed"). A "…" actions menu sits at the end of each row,
  and the table scrolls horizontally.
- **Empty state:** a centred circular illustration, a bold title, a grey hint line, and sometimes a blue CTA.
- **Info banners:** light-blue banner with an (i) icon (tips), beige or yellow banner with a ⚠ icon (warnings). Both
  can be dismissed with an X.
- **Right slide-over panel:** used for the profile menu (Markets selector) and the Help panel.
- **Toast:** dark-grey pill at the bottom centre with an X (e.g. "Cannot connect to our server…").

## Page-by-page notes

| # | Page | What to build |
|---|------|---------------|
| 01 | Login | Navy left panel (logo, phone mockup, app promo, QR code, store badges); centred "Welcome!" card with email, password (eye toggle), blue LOG IN, Forgot password; language dropdown at the top right |
| 02 | Home | Price-match tip bar; KPI strip (Today's Orders, Unshipped Orders, Account Rating, Current Balance); "Grow your business" promo cards |
| 03 | Catalog | Tip banner; tabs All / Unpublished / Errors / Drafts / Published; toolbar; item table |
| 04 | Unpublished Items | Feedback banner, restriction notice, KPI strip, "Listing Issues" table |
| 05 | Pending Review | Tabs WFS Compliance / Trust and Safety / Potential duplicates; sub-tabs; GTIN search with Download and Upload |
| 06 | Media Library | Single empty-state card with an "Add Media ▾" button |
| 07 | Activity Feed | Uploads / Downloads tabs; feed table with copyable Feed ID and status pills |
| 08 | GTIN Exemptions | Empty state, "Apply for GTIN exemptions" |
| 09 | Pricing Insights | Reports and Bulk update buttons; 5-metric KPI strip; tabbed item table |
| 10 | Orders | Download/Upload order file buttons; status tabs; order table |
| 11–14 | Returns / Adjustments / Disputes / Claims | Tabbed lists with search and filter dropdowns, plus empty states |
| 15 | WFS overview | Hero banner "Send your items to WFS today!"; "Add your details" cards with Success chips |
| 16–21 | WFS sub-pages | Inventory KPIs and table, Shipping Plans cards, Delivery Appointments, Removal Orders, Reports cards, Multichannel Orders |
| 22–23 | Payments → Statements | Statement selector, Payout Details card, Sales/Refunds breakdown |
| 24 | Ratings & Reviews | Positive and Negative topic cards with stars; recent reviews table |
| 25–26 | Analytics | Overview tabs (Account sales / Item sales / By department); Search Insights table |
| 27–35 | Growth | Success Hub hero, item-optimisation carousel, Assortment Growth, Exclusive Programs, Listing Quality donut gauge, Pro Seller tiers, Review Accelerator, Brand Manager |
| 36 | Advertising | Hero "ad credit offers" card; carousel of ad products |
| 37–38 | Apps | App Listings grid (logo, rating, Connect / Learn more); Connected Apps; Markets dropdown panel |
| 39 | Account settings | Full-screen blue "Account" header; sectioned left nav; profile card; editable rows |
| 40 | Help panel | Right slide-over listing Marty (AI), Contact support, Your cases, Seller Guides |

Pages the video did not show clearly or at all: Pricing sub-pages, Payments → Transactions/Capital/Wallet,
Analytics → Reports, and the Advertising sub-pages (only intro pop-ups were visible).

