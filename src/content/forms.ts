import type { BudgetBand, ClientType, SouthAfricanProvince } from "@/types/content";

export const clientTypes: { value: ClientType; label: string }[] = [
  { value: "residential", label: "Residential (home owner)" },
  { value: "commercial", label: "Commercial (business or developer)" },
];

/** Budget bands in rand, shown in the enquiry form as ZAR ranges. */
export const budgetBands: BudgetBand[] = [
  { value: "under-500k", max: 500_000 },
  { value: "500k-2m", min: 500_000, max: 2_000_000 },
  { value: "2m-10m", min: 2_000_000, max: 10_000_000 },
  { value: "10m-50m", min: 10_000_000, max: 50_000_000 },
  { value: "over-50m", min: 50_000_000 },
  { value: "not-sure" },
];

export const timelines = [
  { value: "asap", label: "As soon as possible" },
  { value: "3-6-months", label: "Within 3 to 6 months" },
  { value: "6-12-months", label: "Within 6 to 12 months" },
  { value: "planning", label: "Still planning" },
] as const;

export const provinces: SouthAfricanProvince[] = [
  "Eastern Cape",
  "Free State",
  "Gauteng",
  "KwaZulu-Natal",
  "Limpopo",
  "Mpumalanga",
  "North West",
  "Northern Cape",
  "Western Cape",
];
