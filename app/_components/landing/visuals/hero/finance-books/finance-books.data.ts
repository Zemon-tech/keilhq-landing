/** Sample April book. Income 2,45,000 - expenses 1,04,900 = profit 1,40,100 (57% kept). */
export type FbkTxn = { name: string; sub: string; cat: string; amount: string; kind: "in" | "out" };

export const FBK_TXNS: FbkTxn[] = [
  { name: "Northwind Studio", sub: "Apr 3, Client invoice", cat: "Sales", amount: "1,85,000", kind: "in" },
  { name: "Studio rent", sub: "Apr 5, Monthly rent", cat: "Rent", amount: "30,000", kind: "out" },
  { name: "Bluepeak Retail", sub: "Apr 8, Retainer", cat: "Sales", amount: "60,000", kind: "in" },
  { name: "Search ads", sub: "Apr 10, Ad spend", cat: "Marketing", amount: "26,000", kind: "out" },
  { name: "Social ads", sub: "Apr 12, Ad spend", cat: "Marketing", amount: "12,000", kind: "out" },
  { name: "Freelance developer", sub: "Apr 15, Contract work", cat: "Contractors", amount: "24,500", kind: "out" },
  { name: "Design tools", sub: "Apr 18, Subscription", cat: "Software", amount: "12,400", kind: "out" },
];

/** Expense categories. `w` is the bar width in percent, relative to the largest. */
export const FBK_CATS = [
  { name: "Marketing", amount: "38,000", share: "36%", w: 100 },
  { name: "Rent", amount: "30,000", share: "29%", w: 79 },
  { name: "Contractors", amount: "24,500", share: "23%", w: 64 },
  { name: "Software", amount: "12,400", share: "12%", w: 33 },
] as const;

export const FBK_TOTALS = {
  income: "2,45,000",
  expenses: "1,04,900",
  profit: "1,40,100",
  kept: "57%",
  period: "April 2026",
  book: "Main Ledger",
} as const;
