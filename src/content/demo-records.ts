/**
 * FICTIONAL SAMPLE DATA for the read-only Business Records demo
 * (/demo/business-records). Every name, date and amount below is invented to
 * show what a configured records workbook looks like. None of it is a real
 * business, customer, supplier or record of Makondo Nexus or anyone else.
 *
 * This file is deliberately kept apart from the verified facts
 * (src/content/facts.ts) and from the content tests that check them. Never
 * import it into a real page, and never replace it with real records.
 */

export const demoLabel = "Fictional sample data";

export const demoBusiness = {
  name: "Sample Hardware & Build Supplies",
  descriptor: "Fictional sample business",
  period: "November 2026 (sample month)",
  maintainedBy: "Owner (sample)",
};

export interface DemoRow {
  date: string;
  reference: string;
  party: string;
  description: string;
  amountZAR: number;
  status: "Paid" | "Due" | "Overdue" | "Received" | "Open" | "Done";
}

export interface DemoTracker {
  slug: string;
  title: string;
  purpose: string;
  rows: DemoRow[];
}

export const demoTrackers: DemoTracker[] = [
  {
    slug: "customer-invoices",
    title: "Customer invoices",
    purpose: "What customers owe, and what has been paid.",
    rows: [
      {
        date: "03 Nov",
        reference: "INV-S-0141",
        party: "Customer A (sample)",
        description: "Cement and sand delivery",
        amountZAR: 8640,
        status: "Paid",
      },
      {
        date: "10 Nov",
        reference: "INV-S-0142",
        party: "Customer B (sample)",
        description: "Roofing sheets, 24 units",
        amountZAR: 15320,
        status: "Due",
      },
      {
        date: "14 Nov",
        reference: "INV-S-0143",
        party: "Customer C (sample)",
        description: "Plumbing fittings",
        amountZAR: 2275,
        status: "Overdue",
      },
      {
        date: "21 Nov",
        reference: "INV-S-0144",
        party: "Customer A (sample)",
        description: "Brick order, phase 2",
        amountZAR: 11900,
        status: "Due",
      },
    ],
  },
  {
    slug: "supplier-bills",
    title: "Supplier bills",
    purpose: "What the business owes suppliers, and when.",
    rows: [
      {
        date: "02 Nov",
        reference: "BILL-S-077",
        party: "Supplier X (sample)",
        description: "Cement, 80 bags",
        amountZAR: 6480,
        status: "Paid",
      },
      {
        date: "12 Nov",
        reference: "BILL-S-078",
        party: "Supplier Y (sample)",
        description: "Roofing sheets",
        amountZAR: 10950,
        status: "Due",
      },
      {
        date: "18 Nov",
        reference: "BILL-S-079",
        party: "Supplier Z (sample)",
        description: "Transport, two loads",
        amountZAR: 1800,
        status: "Due",
      },
    ],
  },
  {
    slug: "purchases",
    title: "Purchases",
    purpose: "Stock and materials bought, linked to supplier bills.",
    rows: [
      {
        date: "02 Nov",
        reference: "PUR-S-210",
        party: "Supplier X (sample)",
        description: "Cement, 80 bags",
        amountZAR: 6480,
        status: "Received",
      },
      {
        date: "12 Nov",
        reference: "PUR-S-211",
        party: "Supplier Y (sample)",
        description: "Roofing sheets, 30 units",
        amountZAR: 10950,
        status: "Received",
      },
    ],
  },
  {
    slug: "direct-expenses",
    title: "Direct expenses",
    purpose: "Costs paid directly, with the source document noted.",
    rows: [
      {
        date: "05 Nov",
        reference: "EXP-S-031",
        party: "Fuel (sample)",
        description: "Delivery vehicle",
        amountZAR: 1250,
        status: "Paid",
      },
      {
        date: "19 Nov",
        reference: "EXP-S-032",
        party: "Hardware (sample)",
        description: "Tools and consumables",
        amountZAR: 640,
        status: "Paid",
      },
    ],
  },
  {
    slug: "stock-records",
    title: "Existing stock records",
    purpose: "Opening stock counted once, then kept current.",
    rows: [
      {
        date: "01 Nov",
        reference: "STK-S-001",
        party: "Store (sample)",
        description: "Cement, 42 bags on hand",
        amountZAR: 3402,
        status: "Open",
      },
      {
        date: "01 Nov",
        reference: "STK-S-002",
        party: "Store (sample)",
        description: "PVC pipe, 18 lengths",
        amountZAR: 1530,
        status: "Open",
      },
    ],
  },
  {
    slug: "weekly-actions",
    title: "Weekly actions",
    purpose: "The short list that keeps the records current.",
    rows: [
      {
        date: "17 Nov",
        reference: "ACT-S-12",
        party: "Owner (sample)",
        description: "Follow up overdue invoice INV-S-0143",
        amountZAR: 0,
        status: "Open",
      },
      {
        date: "17 Nov",
        reference: "ACT-S-13",
        party: "Owner (sample)",
        description: "File supplier bills for week 46",
        amountZAR: 0,
        status: "Done",
      },
    ],
  },
];
