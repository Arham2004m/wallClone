export interface StatementSummary {
  id: string;
  period: string;
  payoutDate: string;
  status: "Paid" | "Pending";
  netPayable: number;
  beginningBalance: number;
  reserve: number;
  sales: {
    productPrice: number;
    shipping: number;
    netTaxCollected: number;
    netCommission: number;
    netTaxWithheld: number;
    fundedSavings: number;
    total: number;
  };
  refunds: {
    productPrice: number;
    shipping: number;
    netTaxCollected: number;
    commission: number;
    netTaxWithheld: number;
    fundedSavings: number;
    total: number;
  };
}

export const statementsData: StatementSummary[] = [
  {
    id: "stmt-dec25",
    period: "Dec 14, 2025 - Dec 28, 2025",
    payoutDate: "Dec 29, 2025",
    status: "Paid",
    netPayable: 458.25,
    beginningBalance: 0.0,
    reserve: -99.26,
    sales: {
      productPrice: 282.46,
      shipping: 340.86,
      netTaxCollected: 16.55,
      netCommission: -47.67,
      netTaxWithheld: -16.55,
      fundedSavings: 4.32,
      total: 579.97,
    },
    refunds: {
      productPrice: -12.93,
      shipping: -11.48,
      netTaxCollected: -0.35,
      commission: 1.95,
      netTaxWithheld: 0.35,
      fundedSavings: 0.0,
      total: -22.46,
    },
  },
  {
    id: "stmt-nov25",
    period: "Nov 30, 2025 - Dec 13, 2025",
    payoutDate: "Dec 15, 2025",
    status: "Paid",
    netPayable: 612.4,
    beginningBalance: 0.0,
    reserve: -45.0,
    sales: {
      productPrice: 410.2,
      shipping: 295.0,
      netTaxCollected: 22.1,
      netCommission: -61.53,
      netTaxWithheld: -22.1,
      fundedSavings: 13.73,
      total: 657.4,
    },
    refunds: {
      productPrice: 0,
      shipping: 0,
      netTaxCollected: 0,
      commission: 0,
      netTaxWithheld: 0,
      fundedSavings: 0,
      total: 0,
    },
  },
];

export interface TransactionRow {
  id: string;
  date: string;
  type: "Sale" | "Refund" | "Adjustment" | "Fee";
  poNumber: string;
  description: string;
  amount: number;
  runningBalance: number;
}

export const transactionsData: TransactionRow[] = [
  {
    id: "TX-1001",
    date: "Dec 29, 2025",
    type: "Sale",
    poNumber: "129036437946291",
    description: "Bigelow Herbal Tea, Mint Medley (1 unit)",
    amount: 11.49,
    runningBalance: 458.25,
  },
  {
    id: "TX-1002",
    date: "Dec 27, 2025",
    type: "Refund",
    poNumber: "129036437946102",
    description: "Partial refund — Kraft Parmesan Grated Cheese",
    amount: -12.93,
    runningBalance: 446.76,
  },
  {
    id: "TX-1003",
    date: "Dec 26, 2025",
    type: "Sale",
    poNumber: "129036437946018",
    description: "Magic-Spoons Protein Treats Minis (24 Ct)",
    amount: 21.21,
    runningBalance: 459.69,
  },
  {
    id: "TX-1004",
    date: "Dec 24, 2025",
    type: "Fee",
    poNumber: "129036437945900",
    description: "Monthly fulfillment storage fee",
    amount: -8.5,
    runningBalance: 438.48,
  },
  {
    id: "TX-1005",
    date: "Dec 22, 2025",
    type: "Adjustment",
    poNumber: "129036437945844",
    description: "Shipping label weight adjustment credit",
    amount: 4.32,
    runningBalance: 446.98,
  },
];
