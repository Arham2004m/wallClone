export type OrderStatus = "Unshipped" | "Shipped" | "Canceled";

export interface OrderRecord {
  poNumber: string;
  orderNumber: string;
  shipBy: string;
  orderDate: string;
  total: number;
  customer: string;
  fulfillment: "Seller" | "MFS";
  status: OrderStatus;
  badgeText?: string;
  itemSku: string;
  itemName: string;
  qty: number;
  carrier: string;
  trackingNumber?: string;
  shippingAddress: string;
}

const firstNames = [
  "Joseph",
  "Maria",
  "David",
  "Sarah",
  "Michael",
  "Emily",
  "Daniel",
  "Jessica",
  "Robert",
  "Ashley",
];
const lastNames = [
  "Roderiguez",
  "Johnson",
  "Williams",
  "Brown",
  "Garcia",
  "Miller",
  "Davis",
  "Martinez",
  "Lopez",
  "Wilson",
];
const sampleItems = [
  { sku: "Habiyan-22", name: "Bigelow Herbal Tea, Mint Medley, Tea Bags, 20 Ct", price: 9.98 },
  { sku: "15716473", name: "Kraft Parmesan Grated Cheese, 8 oz Shaker, Shelf-Stable", price: 4.48 },
  { sku: "Habiyan-25", name: "Magic-Spoons Protein Treats Minis (24 Count,) Double Chocolate", price: 24.95 },
  { sku: "Habiyan-31", name: "KONG Classic Dog Toy, Large, Red Natural Rubber", price: 13.99 },
  { sku: "Habiyan-32", name: "Knorr Granulated Chicken Flavor Bouillon, 15.9 oz Jar", price: 5.94 },
];

function generateOrders(): OrderRecord[] {
  const list: OrderRecord[] = [
    {
      poNumber: "129036437946291",
      orderNumber: "200014275395053",
      shipBy: "12/29/2025",
      orderDate: "12/29/2025",
      total: 13.53,
      customer: "Joseph Roderiguez",
      fulfillment: "Seller",
      status: "Unshipped",
      badgeText: "New",
      itemSku: "Habiyan-22",
      itemName: "Bigelow Herbal Tea, Mint Medley, Tea Bags, 20 Ct",
      qty: 1,
      carrier: "USPS Priority",
      shippingAddress: "412 Oak Ridge Ave, Austin, TX 78704",
    },
  ];

  // 1006 Shipped + 61 Canceled = 1067 more => 1068 total
  for (let i = 0; i < 1067; i++) {
    const isCanceled = i >= 1006;
    const fn = firstNames[(i * 7 + 3) % firstNames.length];
    const ln = lastNames[(i * 11 + 5) % lastNames.length];
    const item = sampleItems[i % sampleItems.length];
    const day = 28 - (i % 27);
    const month = i > 700 ? 11 : 12;
    const dateStr = `${String(month).padStart(2, "0")}/${String(day).padStart(2, "0")}/2025`;
    const po = String(129036437946290 - i);
    const ord = String(200014275395052 - i);
    const total = Number((item.price + (i % 3 === 0 ? 3.55 : 0)).toFixed(2));

    list.push({
      poNumber: po,
      orderNumber: ord,
      shipBy: dateStr,
      orderDate: dateStr,
      total,
      customer: `${fn} ${ln}`,
      fulfillment: i % 4 === 0 ? "MFS" : "Seller",
      status: isCanceled ? "Canceled" : "Shipped",
      itemSku: item.sku,
      itemName: item.name,
      qty: (i % 2) + 1,
      carrier: i % 2 === 0 ? "UPS Ground" : "FedEx Home",
      trackingNumber: isCanceled ? undefined : `1Z999AA101${String(100000 + i)}`,
      shippingAddress: `${100 + (i % 899)} Maple St, Dallas, TX 75201`,
    });
  }

  return list;
}

export const allOrders: OrderRecord[] = generateOrders();

export interface DisputeRecord {
  id: string;
  orderNumber: string;
  poNumber: string;
  openedDate: string;
  reason: string;
  amount: number;
  status: "New" | "In review" | "Action needed" | "Closed";
}

export const disputesData: DisputeRecord[] = [
  {
    id: "DSP-8821",
    orderNumber: "200014275394112",
    poNumber: "129036437945801",
    openedDate: "12/14/2025",
    reason: "Item not received",
    amount: 24.95,
    status: "Closed",
  },
  {
    id: "DSP-8790",
    orderNumber: "200014275393980",
    poNumber: "129036437945210",
    openedDate: "12/02/2025",
    reason: "Damaged in transit",
    amount: 13.99,
    status: "Closed",
  },
];

export interface ClaimRecord {
  claimNumber: string;
  date: string;
  poNumber: string;
  trackingNumber: string;
  reason: string;
  customerName: string;
  amount: number;
  status: "Open" | "Action needed" | "Closed";
}

export const claimsData: ClaimRecord[] = [
  {
    claimNumber: "CLM-40912",
    date: "12/10/2025",
    poNumber: "129036437945400",
    trackingNumber: "1Z999AA101100421",
    reason: "Carrier loss in transit",
    customerName: "Sarah Williams",
    amount: 18.45,
    status: "Closed",
  },
];
