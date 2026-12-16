export interface WfsInventoryRow {
  sku: string;
  itemName: string;
  stockStatus: "Out of stock" | "At risk" | "In stock";
  dailySales: number;
  dailyUnits: number;
  available: number;
  inbound: number;
  daysOfSupply: number;
  thumbIndex: number;
}

export const wfsInventoryRows: WfsInventoryRow[] = [
  {
    sku: "Habiyan-27",
    itemName: "Lesser Evil Himalayan Gold Popcorn, 14 Ounce",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 0,
    daysOfSupply: 0,
    thumbIndex: 2,
  },
  {
    sku: "Habiyan-22",
    itemName: "Bigelow Herbal Tea, Mint Medley, Tea Bags, 20 Ct",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 24,
    daysOfSupply: 0,
    thumbIndex: 1,
  },
  {
    sku: "15716473",
    itemName: "Kraft Parmesan Grated Cheese, 8 oz Shaker, Shelf-Stable",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 0,
    daysOfSupply: 0,
    thumbIndex: 2,
  },
  {
    sku: "Habiyan-25",
    itemName: "Magic-Spoons Protein Treats Minis (24 Count,) Double Chocolate",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 0,
    daysOfSupply: 0,
    thumbIndex: 3,
  },
  {
    sku: "Habiyan-28",
    itemName: "Ghirardelli 100% Unsweetened Dutch-Process Cocoa Powder, 8 oz Pouch",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 0,
    daysOfSupply: 0,
    thumbIndex: 4,
  },
  {
    sku: "Habiyan-30",
    itemName: "Haribo Goldbears Gummi Candy, Original, 5 oz Peg Bag (Pack of 6)",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 0,
    daysOfSupply: 0,
    thumbIndex: 2,
  },
  {
    sku: "Habiyan-31",
    itemName: "KONG Classic Dog Toy, Large, Red Natural Rubber",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 0,
    daysOfSupply: 0,
    thumbIndex: 4,
  },
  {
    sku: "Habiyan-32",
    itemName: "Knorr Granulated Chicken Flavor Bouillon, 15.9 oz Jar",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 0,
    daysOfSupply: 0,
    thumbIndex: 1,
  },
  {
    sku: "Habiyan-33",
    itemName: "Kleenex Ultra Soft Facial Tissues, 4 Flat Boxes",
    stockStatus: "Out of stock",
    dailySales: 0,
    dailyUnits: 0,
    available: 0,
    inbound: 0,
    daysOfSupply: 0,
    thumbIndex: 0,
  },
];

export interface ShippingPlan {
  planId: string;
  status: "In transit" | "Draft" | "Received";
  createdDate: string;
  shipFrom: string;
  shipments: {
    shipmentId: string;
    shipTo: string;
    carrier: string;
    estimatedDelivery: string;
    shippedUnits: number;
    receivedUnits: number;
    status: "In transit" | "Receiving" | "Closed";
  }[];
}

export const shippingPlans: ShippingPlan[] = [
  {
    planId: "EVE-1765920755079",
    status: "In transit",
    createdDate: "Dec 16, 2025",
    shipFrom: "1450 Logistics Pkwy, Dallas, TX 75241",
    shipments: [
      {
        shipmentId: "SHP-99412018",
        shipTo: "IND2 — Plainfield, IN",
        carrier: "UPS Small Parcel",
        estimatedDelivery: "Dec 30, 2025",
        shippedUnits: 48,
        receivedUnits: 0,
        status: "In transit",
      },
      {
        shipmentId: "SHP-99412019",
        shipTo: "DAL1 — Lancaster, TX",
        carrier: "FedEx Ground",
        estimatedDelivery: "Dec 29, 2025",
        shippedUnits: 36,
        receivedUnits: 12,
        status: "Receiving",
      },
    ],
  },
];
