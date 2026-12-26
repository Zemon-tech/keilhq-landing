export type FncRow = {
  id: string;
  client: string;
  sub: string;
  due: string;
  amount: string;
  status: "paid" | "overdue" | "sent";
};

export const FNC_ROWS: FncRow[] = [
  { id: "INV-0041", client: "Northwind Studio", sub: "Retainer, April", due: "Paid 18 Apr", amount: "\u20b945,000", status: "paid" },
  { id: "INV-0040", client: "Kite Foods", sub: "Milestone 2", due: "Due 22 Apr", amount: "\u20b995,000", status: "overdue" },
  { id: "INV-0039", client: "Bluepine Labs", sub: "Website revamp", due: "Due 28 Apr", amount: "\u20b960,000", status: "sent" },
];

export const FNC_NEW = {
  id: "INV-0042",
  client: "Acme Labs",
  sub: "Brand site, milestone 1",
  due: "Due 15 May",
  amount: "\u20b91,20,000",
  email: "accounts@acmelabs.in",
  paid: "\u20b940,000",
  balance: "\u20b980,000",
};

export const FNC_OUTSTANDING = ["\u20b91,55,000", "\u20b92,75,000", "\u20b92,35,000"] as const;
