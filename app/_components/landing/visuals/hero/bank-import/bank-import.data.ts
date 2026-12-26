export const BSI_FILE = "bank-statement-mar-2026.csv";

export type BsiRow = {
  date: string;
  desc: string;
  ref: string;
  amount: string;
  credit: boolean;
};

export const BSI_ROWS: BsiRow[] = [
  { date: "03 Mar", desc: "Cloud hosting", ref: "UPI / 4821", amount: "\u20b94,200.00", credit: false },
  { date: "05 Mar", desc: "Acme Retail Ltd", ref: "NEFT / 7730", amount: "\u20b985,000.00", credit: true },
  { date: "07 Mar", desc: "Office Mart", ref: "POS / 1190", amount: "\u20b91,250.00", credit: false },
  { date: "11 Mar", desc: "Rohan Mehta", ref: "IMPS / 5521", amount: "\u20b918,000.00", credit: false },
  { date: "14 Mar", desc: "Northwind Traders", ref: "NEFT / 9084", amount: "\u20b942,300.00", credit: true },
];

export const BSI_MAP = [
  { field: "Date", col: "Txn Date" },
  { field: "Description", col: "Narration" },
  { field: "Amount", col: "Amount" },
];
