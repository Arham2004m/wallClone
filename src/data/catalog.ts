export type ItemStatus = "Published" | "Unpublished" | "Error" | "Draft";
export type TrafficLevel = "Very high" | "High" | "Medium" | "Low";

export interface CatalogItem {
  sku: string;
  itemId: string;
  gtin: string;
  name: string;
  productType: string;
  status: ItemStatus;
  price: number;
  businessPrice?: number;
  competitorPrice: number;
  buyBoxPrice: number;
  suggestedPrice: number;
  inventory: number;
  traffic: TrafficLevel;
  favorite: boolean;
  thumbIndex: number;
  listingQuality: number;
  impressionsRank: number;
  clicksRank: number;
  addedToCartRank: number;
  salesRank: number;
  views30d: number;
  conversionRate: number;
  pricingViolation?: boolean;
  losingExternal?: boolean;
  losingBuyBox?: boolean;
}

export const catalogItems: CatalogItem[] = [
  {
    sku: "mum130974235",
    itemId: "5102938471",
    gtin: "00051141935218",
    name: "Scotch Gift Wrap Tape Dispensers, Satin Finish, 3/4 in. x 32.9 yd., Clear (6 Pack)",
    productType: "Adhesive Tapes",
    status: "Unpublished",
    price: 6.7,
    competitorPrice: 6.1,
    buyBoxPrice: 6.25,
    suggestedPrice: 6.15,
    inventory: 18,
    traffic: "Very high",
    favorite: true,
    thumbIndex: 0,
    listingQuality: 62,
    impressionsRank: 1,
    clicksRank: 2,
    addedToCartRank: 1,
    salesRank: 2,
    views30d: 1420,
    conversionRate: 4.8,
    pricingViolation: true,
    losingExternal: true,
    losingBuyBox: true,
  },
  {
    sku: "Habiyan-22",
    itemId: "5102938472",
    gtin: "00072310008421",
    name: "Bigelow Herbal Tea, Mint Medley, Tea Bags, 20 Ct",
    productType: "Herbal Tea",
    status: "Published",
    price: 9.98,
    competitorPrice: 8.49,
    buyBoxPrice: 8.95,
    suggestedPrice: 8.75,
    inventory: 42,
    traffic: "Very high",
    favorite: true,
    thumbIndex: 1,
    listingQuality: 84,
    impressionsRank: 2,
    clicksRank: 1,
    addedToCartRank: 2,
    salesRank: 1,
    views30d: 2180,
    conversionRate: 6.1,
    losingExternal: true,
    losingBuyBox: true,
  },
  {
    sku: "15716473",
    itemId: "5102938473",
    gtin: "00021000615261",
    name: "Kraft Parmesan Grated Cheese, 8 oz Shaker, Shelf-Stable",
    productType: "Grated Cheese",
    status: "Published",
    price: 4.48,
    competitorPrice: 4.12,
    buyBoxPrice: 4.28,
    suggestedPrice: 4.2,
    inventory: 64,
    traffic: "High",
    favorite: false,
    thumbIndex: 2,
    listingQuality: 78,
    impressionsRank: 3,
    clicksRank: 4,
    addedToCartRank: 3,
    salesRank: 3,
    views30d: 1640,
    conversionRate: 5.2,
    losingBuyBox: true,
  },
  {
    sku: "Habiyan-25",
    itemId: "5102938474",
    gtin: "00850012349012",
    name: "Magic-Spoons Protein Treats Minis (24 Count,) Double Chocolate",
    productType: "Protein Snacks",
    status: "Published",
    price: 24.95,
    competitorPrice: 22.99,
    buyBoxPrice: 23.49,
    suggestedPrice: 23.1,
    inventory: 12,
    traffic: "Very high",
    favorite: true,
    thumbIndex: 3,
    listingQuality: 91,
    impressionsRank: 4,
    clicksRank: 3,
    addedToCartRank: 4,
    salesRank: 4,
    views30d: 1890,
    conversionRate: 4.4,
    losingExternal: true,
    losingBuyBox: true,
  },
  {
    sku: "Habiyan-27",
    itemId: "5102938475",
    gtin: "00850004120084",
    name: "Lesser Evil Himalayan Gold Popcorn, 14 Ounce",
    productType: "Popcorn",
    status: "Published",
    price: 7.99,
    competitorPrice: 6.98,
    buyBoxPrice: 7.45,
    suggestedPrice: 7.1,
    inventory: 0,
    traffic: "High",
    favorite: true,
    thumbIndex: 2,
    listingQuality: 54,
    impressionsRank: 5,
    clicksRank: 5,
    addedToCartRank: 6,
    salesRank: 5,
    views30d: 980,
    conversionRate: 3.9,
    losingExternal: true,
    losingBuyBox: true,
  },
  {
    sku: "Habiyan-28",
    itemId: "5102938476",
    gtin: "00747599301122",
    name: "Ghirardelli 100% Unsweetened Dutch-Process Cocoa Powder, 8 oz Pouch",
    productType: "Baking Cocoa",
    status: "Published",
    price: 8.95,
    competitorPrice: 8.2,
    buyBoxPrice: 8.5,
    suggestedPrice: 8.35,
    inventory: 25,
    traffic: "High",
    favorite: false,
    thumbIndex: 4,
    listingQuality: 48,
    impressionsRank: 6,
    clicksRank: 7,
    addedToCartRank: 5,
    salesRank: 6,
    views30d: 820,
    conversionRate: 3.1,
    losingBuyBox: true,
  },
  {
    sku: "Habiyan-30",
    itemId: "5102938477",
    gtin: "00042238300192",
    name: "Haribo Goldbears Gummi Candy, Original, 5 oz Peg Bag (Pack of 6)",
    productType: "Gummy Candy",
    status: "Published",
    price: 11.49,
    competitorPrice: 10.99,
    buyBoxPrice: 11.2,
    suggestedPrice: 11.05,
    inventory: 34,
    traffic: "Medium",
    favorite: false,
    thumbIndex: 2,
    listingQuality: 42,
    impressionsRank: 7,
    clicksRank: 6,
    addedToCartRank: 7,
    salesRank: 7,
    views30d: 710,
    conversionRate: 2.8,
    losingBuyBox: true,
  },
  {
    sku: "Habiyan-31",
    itemId: "5102938478",
    gtin: "00035585111015",
    name: "KONG Classic Dog Toy, Large, Red Natural Rubber",
    productType: "Dog Toys",
    status: "Published",
    price: 13.99,
    competitorPrice: 13.49,
    buyBoxPrice: 13.99,
    suggestedPrice: 13.5,
    inventory: 19,
    traffic: "High",
    favorite: true,
    thumbIndex: 4,
    listingQuality: 88,
    impressionsRank: 8,
    clicksRank: 8,
    addedToCartRank: 8,
    salesRank: 8,
    views30d: 1120,
    conversionRate: 5.5,
  },
  {
    sku: "Habiyan-32",
    itemId: "5102938479",
    gtin: "00048001211044",
    name: "Knorr Granulated Chicken Flavor Bouillon, 15.9 oz Jar",
    productType: "Bouillon",
    status: "Published",
    price: 5.94,
    competitorPrice: 5.28,
    buyBoxPrice: 5.5,
    suggestedPrice: 5.35,
    inventory: 50,
    traffic: "Medium",
    favorite: false,
    thumbIndex: 1,
    listingQuality: 44,
    impressionsRank: 9,
    clicksRank: 9,
    addedToCartRank: 9,
    salesRank: 9,
    views30d: 640,
    conversionRate: 4.1,
    losingExternal: true,
    losingBuyBox: true,
  },
  {
    sku: "Habiyan-33",
    itemId: "5102938480",
    gtin: "00036000291452",
    name: "Kleenex Ultra Soft Facial Tissues, 4 Flat Boxes, 120 Tissues per Box",
    productType: "Facial Tissues",
    status: "Published",
    price: 7.48,
    competitorPrice: 6.97,
    buyBoxPrice: 7.12,
    suggestedPrice: 6.99,
    inventory: 28,
    traffic: "High",
    favorite: false,
    thumbIndex: 0,
    listingQuality: 45,
    impressionsRank: 10,
    clicksRank: 10,
    addedToCartRank: 10,
    salesRank: 10,
    views30d: 940,
    conversionRate: 3.7,
    losingExternal: true,
    losingBuyBox: true,
  },
  ...Array.from({ length: 12 }).map((_, i): CatalogItem => {
    const names = [
      "Quaker Old Fashioned Rolled Oats, 42 oz Canister",
      "Lavazza Super Crema Whole Bean Coffee, 2.2 lb Bag",
      "Blue Diamond Almonds, Smokehouse, 16 oz Resealable Bag",
      "Bonne Maman Strawberry Preserves, 13 oz Glass Jar",
      "Annie's Organic Cheddar Bunnies Baked Crackers, 7.5 oz",
      "Maldon Sea Salt Flakes, 8.5 oz Box",
      "Rao's Homemade Marinara Sauce, 24 oz Jar",
      "Tide PODS Laundry Detergent Pacs, Spring Meadow, 42 Ct",
      "Bounty Select-A-Size Paper Towels, 6 Double Rolls",
      "Chobani Oatmilk Extra Creamy, 52 fl oz Carton",
      "Siete Grain Free Tortilla Chips, Sea Salt, 5 oz",
      "Celestial Seasonings Sleepytime Herbal Tea, 40 Ct",
    ];
    const types = [
      "Oatmeal",
      "Coffee Beans",
      "Snack Nuts",
      "Jams & Preserves",
      "Crackers",
      "Seasonings",
      "Pasta Sauce",
      "Laundry Detergent",
      "Paper Towels",
      "Plant Milk",
      "Tortilla Chips",
      "Herbal Tea",
    ];
    const idx = i + 10;
    return {
      sku: `Habiyan-${34 + i}`,
      itemId: `51029384${81 + i}`,
      gtin: `00071234000${100 + i}`,
      name: names[i],
      productType: types[i],
      status: "Published",
      price: Number((6.5 + i * 1.15).toFixed(2)),
      competitorPrice: Number((5.9 + i * 1.1).toFixed(2)),
      buyBoxPrice: Number((6.2 + i * 1.12).toFixed(2)),
      suggestedPrice: Number((6.0 + i * 1.1).toFixed(2)),
      inventory: i % 3 === 0 ? 0 : 14 + i * 2,
      traffic: i % 2 === 0 ? "Medium" : "Low",
      favorite: i % 4 === 0,
      thumbIndex: idx % 5,
      listingQuality: i % 5 === 0 ? 76 : 38,
      impressionsRank: 11 + i,
      clicksRank: 11 + i,
      addedToCartRank: 11 + i,
      salesRank: 11 + i,
      views30d: 420 - i * 20,
      conversionRate: 2.5,
      losingBuyBox: i < 11,
    };
  }),
];

export interface ListingIssue {
  id: string;
  issue: string;
  type: "Vetting" | "Compliance" | "Content" | "Pricing";
  unpublishedValue: number;
  customerFavorites: number;
  items: number;
}

export const listingIssues: ListingIssue[] = [
  {
    id: "iss-1",
    issue: "Restricted product type — Enhanced vetting required",
    type: "Vetting",
    unpublishedValue: 0,
    customerFavorites: 4,
    items: 15,
  },
  {
    id: "iss-2",
    issue: "End date issue or missing offer end date",
    type: "Content",
    unpublishedValue: 0,
    customerFavorites: 1,
    items: 7,
  },
  {
    id: "iss-3",
    issue: "Pricing rule violation — Price exceeds competitive threshold",
    type: "Pricing",
    unpublishedValue: 0,
    customerFavorites: 1,
    items: 4,
  },
];

export interface ActivityFeedRow {
  id: string;
  dateCreated: string;
  fileName: string;
  feedId: string;
  errors: number;
  status: "Processed" | "In progress";
  feedType: string;
}

export const activityFeeds: ActivityFeedRow[] = [
  {
    id: "af-1",
    dateCreated: "Dec 29, 2025, 2:14 PM",
    fileName: "bulk_price_update_dec29.xlsx",
    feedId: "1803794102348811",
    errors: 0,
    status: "Processed",
    feedType: "Price Update",
  },
  {
    id: "af-2",
    dateCreated: "Dec 27, 2025, 11:05 AM",
    fileName: "Habiyan-22",
    feedId: "1803794102348790",
    errors: 0,
    status: "Processed",
    feedType: "Item Setup",
  },
  {
    id: "af-3",
    dateCreated: "Dec 24, 2025, 4:42 PM",
    fileName: "inventory_sync_wfs.csv",
    feedId: "1803794102348612",
    errors: 0,
    status: "Processed",
    feedType: "Inventory Update",
  },
  {
    id: "af-4",
    dateCreated: "Dec 19, 2025, 9:18 AM",
    fileName: "holiday_catalog_refresh.xlsx",
    feedId: "1803794102348104",
    errors: 0,
    status: "Processed",
    feedType: "Bulk Item Setup",
  },
];
