export interface DepartmentSale {
  department: string;
  gmvRank: number;
  gmv: number;
  gmvPercent: number;
}

export const departmentSales: DepartmentSale[] = [
  { department: "Food & Beverages", gmvRank: 1, gmv: 2840.55, gmvPercent: 48.2 },
  { department: "Household Essentials", gmvRank: 2, gmv: 1520.1, gmvPercent: 25.8 },
  { department: "Pets", gmvRank: 3, gmv: 890.4, gmvPercent: 15.1 },
  { department: "Office & Stationery", gmvRank: 4, gmv: 642.15, gmvPercent: 10.9 },
];

export interface ItemReview {
  id: string;
  itemName: string;
  sku: string;
  reviewText: string;
  rating: number;
  sentiment: "Positive" | "Negative";
  date: string;
  bookmarked: boolean;
  favorite: boolean;
  topic: string;
}

export const itemReviewsData: ItemReview[] = [
  {
    id: "rev-1",
    itemName: "Bigelow Herbal Tea, Mint Medley, Tea Bags, 20 Ct",
    sku: "Habiyan-22",
    reviewText: "Fresh peppermint aroma and arrives well packaged.",
    rating: 5,
    sentiment: "Positive",
    date: "Dec 27, 2025",
    bookmarked: true,
    favorite: true,
    topic: "Taste & freshness",
  },
  {
    id: "rev-2",
    itemName: "Magic-Spoons Protein Treats Minis (24 Count,) Double Chocolate",
    sku: "Habiyan-25",
    reviewText: "Great protein snack, kids love the chocolate flavor.",
    rating: 5,
    sentiment: "Positive",
    date: "Dec 24, 2025",
    bookmarked: false,
    favorite: true,
    topic: "Flavor",
  },
  {
    id: "rev-3",
    itemName: "Scotch Gift Wrap Tape Dispensers, Satin Finish",
    sku: "mum130974235",
    reviewText: "One dispenser arrived cracked in the outer box.",
    rating: 2,
    sentiment: "Negative",
    date: "Dec 21, 2025",
    bookmarked: false,
    favorite: true,
    topic: "Packaging",
  },
  {
    id: "rev-4",
    itemName: "Lesser Evil Himalayan Gold Popcorn, 14 Ounce",
    sku: "Habiyan-27",
    reviewText: "Best-by date was closer than expected.",
    rating: 2,
    sentiment: "Negative",
    date: "Dec 18, 2025",
    bookmarked: false,
    favorite: true,
    topic: "Expiration",
  },
  {
    id: "rev-5",
    itemName: "KONG Classic Dog Toy, Large, Red Natural Rubber",
    sku: "Habiyan-31",
    reviewText: "Super durable for heavy chewers, fast delivery.",
    rating: 5,
    sentiment: "Positive",
    date: "Dec 15, 2025",
    bookmarked: true,
    favorite: true,
    topic: "Durability",
  },
];

export interface AppListing {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  description: string;
  color: string;
  initials: string;
}

export const appListingsData: AppListing[] = [
  {
    id: "app-1",
    name: "ShipFlow Pro",
    category: "Shipping & Fulfillment",
    rating: 4.8,
    reviewCount: 412,
    description:
      "Automate multi-carrier label printing, batch picking, and real-time tracking sync across warehouses.",
    color: "#0053E2",
    initials: "SF",
  },
  {
    id: "app-2",
    name: "PricePulse AI",
    category: "Pricing & Repricing",
    rating: 4.6,
    reviewCount: 289,
    description:
      "Dynamic algorithmic repricing to win the Buy Box while protecting your minimum profit margin.",
    color: "#2A8703",
    initials: "PP",
  },
  {
    id: "app-3",
    name: "InventorySync 360",
    category: "Inventory Management",
    rating: 4.7,
    reviewCount: 356,
    description:
      "Keep stock levels synchronized in real time across your warehouse, ERP, and marketplace channels.",
    color: "#995213",
    initials: "IS",
  },
  {
    id: "app-4",
    name: "TaxVault Ledger",
    category: "Accounting & Tax",
    rating: 4.9,
    reviewCount: 194,
    description:
      "Automated payout reconciliation, COGS tracking, and sales tax filing exports for marketplace sellers.",
    color: "#5E35B1",
    initials: "TV",
  },
];
