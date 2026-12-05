/**
 * SAMPLE FIGURES FOR ILLUSTRATIONS ONLY.
 *
 * The interface mock-ups on the home, tender pricing and business records
 * pages show what a pricing workbook or a records overview looks like. Every
 * line item, quantity, rate, amount and label below is invented for that
 * picture. None of it is a real tender, client, project, supplier or record,
 * and none of it is a result Makondo Nexus has achieved.
 *
 * Each mock-up carries a visible "Illustration · sample figures" label and is
 * hidden from assistive technology as a decorative picture. This file is kept
 * apart from the verified facts (src/content/facts.ts) and from the content
 * tests that check published copy, so sample amounts can never leak into it.
 */

export const sampleLabel = "Illustration · sample figures";

export interface SampleBoqLine {
  item: string;
  description: string;
  unit: string;
  quantity: number;
  rate: number;
  entered: number;
}

/** A short sample bill: two lines carry deliberate arithmetic errors. */
export const sampleBoq: SampleBoqLine[] = [
  {
    item: "1.1",
    description: "Site clearance",
    unit: "m²",
    quantity: 640,
    rate: 12,
    entered: 7680,
  },
  {
    item: "2.3",
    description: "Excavation, soft material",
    unit: "m³",
    quantity: 186,
    rate: 145,
    entered: 26970,
  },
  {
    item: "3.2",
    description: "Concrete in footings",
    unit: "m³",
    quantity: 42,
    rate: 2150,
    entered: 86300,
  },
  {
    item: "4.1",
    description: "Brickwork, 230 mm walls",
    unit: "m²",
    quantity: 310,
    rate: 395,
    entered: 122450,
  },
  {
    item: "5.4",
    description: "Internal plaster",
    unit: "m²",
    quantity: 720,
    rate: 85,
    entered: 61200,
  },
  {
    item: "6.2",
    description: "Roof sheeting",
    unit: "m²",
    quantity: 260,
    rate: 310,
    entered: 78600,
  },
];

/** Sample monthly totals for the records overview chart. */
export const sampleMonths = [
  { month: "Jun", invoiced: 42, paid: 36 },
  { month: "Jul", invoiced: 51, paid: 44 },
  { month: "Aug", invoiced: 47, paid: 45 },
  { month: "Sep", invoiced: 58, paid: 49 },
  { month: "Oct", invoiced: 55, paid: 53 },
  { month: "Nov", invoiced: 63, paid: 51 },
];

/** Sample tracker tabs and counts for the records mock-up. */
export const sampleTrackers = [
  { name: "Overview", count: null },
  { name: "Customer invoices", count: 24 },
  { name: "Supplier bills", count: 17 },
  { name: "Purchases", count: 31 },
  { name: "Stock", count: 58 },
  { name: "Weekly actions", count: 6 },
];

export const sampleRecordRows = [
  { ref: "INV-S-0142", party: "Customer B (sample)", amount: 15320, status: "Due" },
  { ref: "INV-S-0143", party: "Customer C (sample)", amount: 2275, status: "Overdue" },
  { ref: "BILL-S-077", party: "Supplier A (sample)", amount: 9480, status: "Paid" },
  { ref: "BILL-S-078", party: "Supplier B (sample)", amount: 4150, status: "Due" },
] as const;

/** Sample folder tree for the "what you receive" visual. */
export const sampleFolders = [
  { depth: 0, name: "01 Received documents" },
  { depth: 1, name: "Supplier bills" },
  { depth: 1, name: "Customer orders" },
  { depth: 0, name: "02 Working files" },
  { depth: 1, name: "Records workbook.xlsx" },
  { depth: 0, name: "03 Final records" },
  { depth: 1, name: "Month-end packs" },
  { depth: 0, name: "Operating guide.pdf" },
];
