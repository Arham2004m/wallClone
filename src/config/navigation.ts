import { brand } from "./brand";

export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavSection {
  id: string;
  label: string;
  href: string;
  subItems?: NavSubItem[];
}

export const navSections: NavSection[] = [
  {
    id: "home",
    label: "Home",
    href: "/home",
  },
  {
    id: "catalog",
    label: "Catalog",
    href: "/catalog",
    subItems: [
      { label: "Unpublished Items", href: "/catalog/unpublished" },
      { label: "Pending Review", href: "/catalog/pending-review" },
      { label: "Media Library", href: "/catalog/media-library" },
      { label: "Activity Feed", href: "/catalog/activity-feed" },
      { label: "GTIN Exemptions", href: "/catalog/gtin-exemptions" },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    href: "/pricing",
    subItems: [
      { label: "Automate pricing", href: "/pricing/automate" },
      { label: "Incentives", href: "/pricing/incentives" },
      { label: "Promotions", href: "/pricing/promotions" },
    ],
  },
  {
    id: "orders",
    label: "Orders",
    href: "/orders",
    subItems: [
      { label: "Returns", href: "/orders/returns" },
      { label: "Adjustments", href: "/orders/adjustments" },
      { label: "Disputes", href: "/orders/disputes" },
      { label: "Claims", href: "/orders/claims" },
    ],
  },
  {
    id: "fulfillment",
    label: brand.fulfillmentShort,
    href: "/fulfillment",
    subItems: [
      { label: "Inventory", href: "/fulfillment/inventory" },
      { label: "Shipping Plans", href: "/fulfillment/shipping-plans" },
      { label: "Delivery Appointments", href: "/fulfillment/appointments" },
      { label: "Removal Orders", href: "/fulfillment/removal-orders" },
      { label: "Reports", href: "/fulfillment/reports" },
      { label: "Sales", href: "/fulfillment/sales" },
      { label: "Multichannel Orders", href: "/fulfillment/multichannel" },
    ],
  },
  {
    id: "payments",
    label: "Payments",
    href: "/payments",
    subItems: [
      { label: "Transactions", href: "/payments/transactions" },
      { label: "Capital", href: "/payments/capital" },
      { label: "Marketplace Wallet", href: "/payments/wallet" },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    href: "/performance",
    subItems: [
      { label: "Ratings and Reviews", href: "/performance/ratings-reviews" },
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    href: "/analytics",
    subItems: [
      { label: "Search Insights", href: "/analytics/search-insights" },
      { label: "Reports", href: "/analytics/reports" },
    ],
  },
  {
    id: "growth",
    label: "Growth",
    href: "/growth",
    subItems: [
      { label: "Assortment Growth", href: "/growth/assortment" },
      { label: "Exclusive Programs", href: "/growth/exclusive-programs" },
      { label: "Listing Quality", href: "/growth/listing-quality" },
      { label: "Pro Seller", href: "/growth/pro-seller" },
      { label: "Review Accelerator", href: "/growth/review-accelerator" },
      { label: "Brand Manager", href: "/growth/brand-manager" },
    ],
  },
  {
    id: "advertising",
    label: "Advertising",
    href: "/advertising",
    subItems: [
      { label: "Sponsored Search", href: "/advertising/sponsored-search" },
      { label: "Display and Brand Shop", href: "/advertising/display" },
      { label: "Search Engine Marketing", href: "/advertising/sem" },
      {
        label: "Sales Rewards and Attribution",
        href: "/advertising/sales-rewards",
      },
    ],
  },
  {
    id: "apps",
    label: "Apps",
    href: "/apps",
    subItems: [{ label: "Connected Apps", href: "/apps/connected" }],
  },
];
